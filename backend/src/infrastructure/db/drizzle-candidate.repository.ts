import { Inject, Injectable } from "@nestjs/common";
import { inArray, sql } from "drizzle-orm";
import { DRIZZLE_DB, DrizzleDb } from "@/infrastructure/db/drizzle.provider";
import {
  candidates,
  candidateExperiences,
  candidateChunks,
} from "@/infrastructure/db/schemas/candidate-schema";
import { Candidate } from "@/features/candidates/entities/candidate.entity";
import {
  CandidateRepositoryPort,
  ChunkToSave,
  CandidateChunkResult,
} from "@/features/candidates/ports/candidate.repository.port";

@Injectable()
export class DrizzleCandidateRepository implements CandidateRepositoryPort {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async findAll(): Promise<Candidate[]> {
    const candidateRows = await this.db.select().from(candidates);
    if (candidateRows.length === 0) return [];

    const ids = candidateRows.map((r) => r.id);
    const experienceRows = await this.db
      .select()
      .from(candidateExperiences)
      .where(inArray(candidateExperiences.candidateId, ids));

    return candidateRows.map((row) =>
      this.mapToEntity(
        row,
        experienceRows.filter((e) => e.candidateId === row.id),
      ),
    );
  }

  async findByIds(ids: string[]): Promise<Candidate[]> {
    if (ids.length === 0) return [];

    const candidateRows = await this.db
      .select()
      .from(candidates)
      .where(inArray(candidates.id, ids));

    const experienceRows = await this.db
      .select()
      .from(candidateExperiences)
      .where(inArray(candidateExperiences.candidateId, ids));

    return candidateRows.map((row) =>
      this.mapToEntity(
        row,
        experienceRows.filter((e) => e.candidateId === row.id),
      ),
    );
  }

  async saveChunks(chunks: ChunkToSave[]): Promise<void> {
    for (const chunk of chunks) {
      const vectorLiteral = `[${chunk.embedding.join(",")}]`;
      await this.db.execute(
        sql`INSERT INTO candidate_chunks (candidate_id, chunk_type, content, embedding)
            VALUES (${chunk.candidateId}, ${chunk.chunkType}, ${chunk.content}, ${vectorLiteral}::vector)`,
      );
    }
  }

  async deleteAllChunks(): Promise<void> {
    await this.db.delete(candidateChunks);
  }

  async searchByEmbedding(
    embedding: number[],
    limit: number,
  ): Promise<CandidateChunkResult[]> {
    const vectorLiteral = `[${embedding.join(",")}]`;
    const result = await this.db.execute(
      sql`SELECT candidate_id, chunk_type, content, embedding <=> ${vectorLiteral}::vector AS distance
          FROM candidate_chunks
          ORDER BY distance
          LIMIT ${limit}`,
    );
    return result.rows.map((row) => ({
      candidateId: row.candidate_id as string,
      chunkType: row.chunk_type as string,
      content: row.content as string,
      distance: Number(row.distance),
    }));
  }

  private mapToEntity(
    row: typeof candidates.$inferSelect,
    experiences: (typeof candidateExperiences.$inferSelect)[],
  ): Candidate {
    return new Candidate({
      id: row.id,
      firstName: row.firstName,
      lastName: row.lastName,
      email: row.email,
      school: row.school,
      diploma: row.diploma,
      domain: row.domain,
      yearsOfExperience: row.yearsOfExperience,
      tools: row.tools ?? [],
      callNotes: row.callNotes,
      createdAt: row.createdAt,
      experiences: experiences.map((e) => ({
        id: e.id,
        title: e.title,
        company: e.company,
        sector: e.sector,
        startDate: e.startDate,
        endDate: e.endDate,
        description: e.description,
      })),
    });
  }
}
