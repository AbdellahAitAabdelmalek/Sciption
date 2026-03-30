import { Candidate } from "@/features/candidates/entities/candidate.entity";

export const CANDIDATE_REPOSITORY = Symbol("CANDIDATE_REPOSITORY");

export interface ChunkToSave {
  candidateId: string;
  chunkType: string;
  content: string;
  embedding: number[];
}

export interface CandidateChunkResult {
  candidateId: string;
  chunkType: string;
  content: string;
  distance: number;
}

export interface CandidateRepositoryPort {
  findAll(): Promise<Candidate[]>;
  findByIds(ids: string[]): Promise<Candidate[]>;
  saveChunks(chunks: ChunkToSave[]): Promise<void>;
  deleteAllChunks(): Promise<void>;
  searchByEmbedding(
    embedding: number[],
    limit: number,
  ): Promise<CandidateChunkResult[]>;
}
