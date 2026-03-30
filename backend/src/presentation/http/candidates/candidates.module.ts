import { Module } from "@nestjs/common";
import { CandidatesController } from "@/presentation/http/candidates/candidates.controller";
import { DrizzleProvider } from "@/infrastructure/db/drizzle.provider";
import { DrizzleCandidateRepository } from "@/infrastructure/db/drizzle-candidate.repository";
import { OpenAIEmbeddingService } from "@/infrastructure/embedding/openai-embedding.service";
import { CANDIDATE_REPOSITORY } from "@/features/candidates/ports/candidate.repository.port";
import { EMBEDDING_SERVICE } from "@/features/candidates/ports/embedding.service.port";
import { SeedCandidatesUseCase } from "@/features/candidates/use-cases/seed-candidates.use-case";
import { IngestCandidatesUseCase } from "@/features/candidates/use-cases/ingest-candidates.use-case";
import { SearchCandidatesUseCase } from "@/features/candidates/use-cases/search-candidates.use-case";

@Module({
  controllers: [CandidatesController],
  providers: [
    DrizzleProvider,
    { provide: CANDIDATE_REPOSITORY, useClass: DrizzleCandidateRepository },
    { provide: EMBEDDING_SERVICE, useClass: OpenAIEmbeddingService },
    SeedCandidatesUseCase,
    IngestCandidatesUseCase,
    SearchCandidatesUseCase,
  ],
})
export class CandidatesModule {}
