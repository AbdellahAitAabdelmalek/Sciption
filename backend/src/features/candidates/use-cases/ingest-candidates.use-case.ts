import { Inject, Injectable } from "@nestjs/common";
import {
  CANDIDATE_REPOSITORY,
  CandidateRepositoryPort,
  ChunkToSave,
} from "@/features/candidates/ports/candidate.repository.port";
import {
  EMBEDDING_SERVICE,
  EmbeddingServicePort,
} from "@/features/candidates/ports/embedding.service.port";
import {
  Candidate,
  ExperienceProps,
} from "@/features/candidates/entities/candidate.entity";

@Injectable()
export class IngestCandidatesUseCase {
  constructor(
    @Inject(CANDIDATE_REPOSITORY)
    private readonly repo: CandidateRepositoryPort,
    @Inject(EMBEDDING_SERVICE)
    private readonly embeddingService: EmbeddingServicePort,
  ) {}

  async execute(): Promise<{ ingested: number }> {
    const allCandidates = await this.repo.findAll();
    await this.repo.deleteAllChunks();

    const chunks: ChunkToSave[] = [];

    for (const candidate of allCandidates) {
      const profileText = this.buildProfileChunk(candidate);
      const profileEmbedding = await this.embeddingService.embed(profileText);
      chunks.push({
        candidateId: candidate.id,
        chunkType: "profile",
        content: profileText,
        embedding: profileEmbedding,
      });

      for (const exp of candidate.experiences) {
        const expText = this.buildExperienceChunk(candidate, exp);
        const expEmbedding = await this.embeddingService.embed(expText);
        chunks.push({
          candidateId: candidate.id,
          chunkType: "experience",
          content: expText,
          embedding: expEmbedding,
        });
      }
    }

    await this.repo.saveChunks(chunks);
    return { ingested: chunks.length };
  }

  private buildProfileChunk(candidate: Candidate): string {
    return [
      `Candidat: ${candidate.firstName} ${candidate.lastName}`,
      `Domaine: ${candidate.domain}`,
      `Formation: ${candidate.school ?? "N/A"} — ${candidate.diploma ?? "N/A"}`,
      `Années d'expérience: ${candidate.yearsOfExperience}`,
      `Compétences techniques: ${candidate.tools.join(", ")}`,
      `Notes du call: ${candidate.callNotes ?? "Aucune note"}`,
    ].join("\n");
  }

  private buildExperienceChunk(
    candidate: Candidate,
    exp: ExperienceProps,
  ): string {
    return [
      `Candidat: ${candidate.firstName} ${candidate.lastName}`,
      `Poste: ${exp.title} chez ${exp.company}${exp.sector ? ` (secteur: ${exp.sector})` : ""}`,
      `Période: ${exp.startDate} — ${exp.endDate ?? "présent"}`,
      `Description: ${exp.description}`,
    ].join("\n");
  }
}
