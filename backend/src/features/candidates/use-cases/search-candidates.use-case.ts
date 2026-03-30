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
  results: Array<{ candidate: Candidate; similarityScore: number; filterReason: string }>;
  eliminated: Array<{ candidate: Candidate; similarityScore: number; eliminationReason: string }>;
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
        eliminated: [],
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

    const filterResult = await this.filter(query, orderedCandidates);

    const keptCandidates = filterResult.kept.map((k) =>
      orderedCandidates.find((c) => c.id === k.candidateId),
    ).filter((c): c is Candidate => c !== undefined);

    const synthesis = await this.synthesize(query, keptCandidates, bestDistancePerCandidate);

    return {
      results: filterResult.kept.map(({ candidateId, filterReason }) => {
        const candidate = orderedCandidates.find((c) => c.id === candidateId)!;
        return {
          candidate,
          similarityScore: Number(
            (1 - (bestDistancePerCandidate.get(candidateId) ?? 1)).toFixed(3),
          ),
          filterReason,
        };
      }),
      eliminated: filterResult.eliminated.map(({ candidateId, eliminationReason }) => {
        const candidate = orderedCandidates.find((c) => c.id === candidateId)!;
        return {
          candidate,
          similarityScore: Number(
            (1 - (bestDistancePerCandidate.get(candidateId) ?? 1)).toFixed(3),
          ),
          eliminationReason,
        };
      }),
      synthesis,
    };
  }

  private async filter(
    query: string,
    candidates: Candidate[],
  ): Promise<{
    kept: Array<{ candidateId: string; rank: number; filterReason: string }>;
    eliminated: Array<{ candidateId: string; eliminationReason: string }>;
  }> {
    const profiles = candidates
      .map((c) => {
        const exps = c.experiences
          .map((e) => `    - ${e.title} chez ${e.company} (${e.startDate} → ${e.endDate ?? "présent"}): ${e.description}`)
          .join("\n");
        return [
          `ID: ${c.id}`,
          `Nom: ${c.firstName} ${c.lastName}`,
          `Domaine: ${c.domain} | ${c.yearsOfExperience} ans d'expérience`,
          `Compétences: ${c.tools.join(", ")}`,
          `Expériences:\n${exps}`,
          `Notes call: ${c.callNotes ?? "N/A"}`,
        ].join("\n");
      })
      .join("\n\n---\n\n");

    const completion = await this.openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Tu es un assistant de recrutement expert. Tu analyses des profils de candidats par rapport à un besoin et tu appliques strictement les critères éliminatoires. Réponds uniquement en JSON.",
        },
        {
          role: "user",
          content: `Besoin: ${query}

Candidats à évaluer:
${profiles}

Identifie les critères éliminatoires dans le besoin et applique-les strictement.
Pour chaque candidat, décide s'il est gardé ou éliminé.
Réordonne les candidats gardés du plus pertinent au moins pertinent.

Réponds avec ce JSON exact:
{
  "kept": [
    { "candidateId": "<id>", "rank": 1, "filterReason": "<pourquoi ce candidat correspond>" },
    ...
  ],
  "eliminated": [
    { "candidateId": "<id>", "eliminationReason": "<critère éliminatoire non respecté>" },
    ...
  ]
}`,
        },
      ],
      max_tokens: 600,
    });

    const raw = completion.choices[0].message.content ?? "{}";
    const parsed = JSON.parse(raw) as {
      kept: Array<{ candidateId: string; rank: number; filterReason: string }>;
      eliminated: Array<{ candidateId: string; eliminationReason: string }>;
    };

    const kept = (parsed.kept ?? []).sort((a, b) => a.rank - b.rank);
    const eliminated = parsed.eliminated ?? [];

    return { kept, eliminated };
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
