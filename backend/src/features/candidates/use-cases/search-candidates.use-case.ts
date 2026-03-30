import { Inject, Injectable } from "@nestjs/common";
import OpenAI from "openai";
import {
  CANDIDATE_REPOSITORY,
  CandidateRepositoryPort,
} from "@/features/candidates/ports/candidate.repository.port";
import {
  EMBEDDING_SERVICE,
  EmbeddingServicePort,
} from "@/features/candidates/ports/embedding.service.port";
import { Candidate } from "@/features/candidates/entities/candidate.entity";

export interface SearchOutput {
  results: Array<{ candidate: Candidate; similarityScore: number }>;
  synthesis: string;
}

@Injectable()
export class SearchCandidatesUseCase {
  private readonly openai: OpenAI;

  constructor(
    @Inject(CANDIDATE_REPOSITORY)
    private readonly repo: CandidateRepositoryPort,
    @Inject(EMBEDDING_SERVICE)
    private readonly embeddingService: EmbeddingServicePort,
  ) {
    this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async execute(query: string): Promise<SearchOutput> {
    const queryEmbedding = await this.embeddingService.embed(query);
    const chunks = await this.repo.searchByEmbedding(queryEmbedding, 20);

    if (chunks.length === 0) {
      return {
        results: [],
        synthesis:
          "Aucun candidat trouvé. Lance d'abord POST /candidates/ingest pour générer les embeddings.",
      };
    }

    const bestDistancePerCandidate = new Map<string, number>();
    for (const chunk of chunks) {
      const current = bestDistancePerCandidate.get(chunk.candidateId);
      if (current === undefined || chunk.distance < current) {
        bestDistancePerCandidate.set(chunk.candidateId, chunk.distance);
      }
    }

    const topIds = [...bestDistancePerCandidate.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(0, 5)
      .map(([id]) => id);

    const topCandidates = await this.repo.findByIds(topIds);

    const orderedCandidates = topIds
      .map((id) => topCandidates.find((c) => c.id === id))
      .filter((c): c is Candidate => c !== undefined);

    const synthesis = await this.synthesize(query, orderedCandidates, bestDistancePerCandidate);

    return {
      results: orderedCandidates.map((candidate) => ({
        candidate,
        similarityScore: Number(
          (1 - (bestDistancePerCandidate.get(candidate.id) ?? 1)).toFixed(3),
        ),
      })),
      synthesis,
    };
  }

  private async synthesize(
    query: string,
    candidates: Candidate[],
    scores: Map<string, number>,
  ): Promise<string> {
    const profiles = candidates
      .map((c) => {
        const score = (1 - (scores.get(c.id) ?? 1)).toFixed(2);
        const exps = c.experiences
          .map((e) => `  - ${e.title} chez ${e.company} (${e.startDate} → ${e.endDate ?? "présent"})`)
          .join("\n");
        return [
          `### ${c.firstName} ${c.lastName} (score: ${score})`,
          `Domaine: ${c.domain} | ${c.yearsOfExperience} ans d'expérience`,
          `Compétences: ${c.tools.join(", ")}`,
          `Expériences:\n${exps}`,
          `Notes call: ${c.callNotes ?? "N/A"}`,
        ].join("\n");
      })
      .join("\n\n");

    const completion = await this.openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Tu es un assistant de recrutement expert. Analyse les profils et explique pourquoi ils correspondent au besoin. Sois concis, direct et en français.",
        },
        {
          role: "user",
          content: `Besoin: ${query}\n\nCandidats trouvés:\n${profiles}\n\nPour chaque candidat, explique en 2 phrases s'il correspond au besoin et pourquoi. Termine par une recommandation claire.`,
        },
      ],
      max_tokens: 900,
    });

    return completion.choices[0].message.content ?? "";
  }
}
