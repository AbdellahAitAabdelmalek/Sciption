import { Controller } from "@nestjs/common";
import { TsRestHandler, tsRestHandler } from "@ts-rest/nest";
import { contract } from "@scipion/contract";
import { SeedCandidatesUseCase } from "@/features/candidates/use-cases/seed-candidates.use-case";
import { IngestCandidatesUseCase } from "@/features/candidates/use-cases/ingest-candidates.use-case";
import { SearchCandidatesUseCase } from "@/features/candidates/use-cases/search-candidates.use-case";

@Controller()
export class CandidatesController {
  constructor(
    private readonly seedUseCase: SeedCandidatesUseCase,
    private readonly ingestUseCase: IngestCandidatesUseCase,
    private readonly searchUseCase: SearchCandidatesUseCase,
  ) {}

  @TsRestHandler(contract.candidates.seed)
  seed() {
    return tsRestHandler(contract.candidates.seed, async () => {
      const result = await this.seedUseCase.execute();
      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.candidates.ingest)
  ingest() {
    return tsRestHandler(contract.candidates.ingest, async () => {
      const result = await this.ingestUseCase.execute();
      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.candidates.search)
  search() {
    return tsRestHandler(contract.candidates.search, async ({ body }) => {
      const result = await this.searchUseCase.execute(body.query);
      return {
        status: 200 as const,
        body: {
          results: result.results.map(({ candidate, similarityScore, filterReason }) => ({
            candidate: {
              id: candidate.id,
              firstName: candidate.firstName,
              lastName: candidate.lastName,
              email: candidate.email,
              school: candidate.school,
              diploma: candidate.diploma,
              domain: candidate.domain,
              yearsOfExperience: candidate.yearsOfExperience,
              tools: candidate.tools,
              callNotes: candidate.callNotes,
              experiences: candidate.experiences.map((e) => ({
                id: e.id,
                title: e.title,
                company: e.company,
                sector: e.sector ?? null,
                startDate: e.startDate,
                endDate: e.endDate ?? null,
                description: e.description,
              })),
            },
            similarityScore,
            filterReason,
          })),
          eliminated: result.eliminated.map(({ candidate, similarityScore, eliminationReason }) => ({
            candidate: {
              id: candidate.id,
              firstName: candidate.firstName,
              lastName: candidate.lastName,
              email: candidate.email,
              school: candidate.school,
              diploma: candidate.diploma,
              domain: candidate.domain,
              yearsOfExperience: candidate.yearsOfExperience,
              tools: candidate.tools,
              callNotes: candidate.callNotes,
              experiences: candidate.experiences.map((e) => ({
                id: e.id,
                title: e.title,
                company: e.company,
                sector: e.sector ?? null,
                startDate: e.startDate,
                endDate: e.endDate ?? null,
                description: e.description,
              })),
            },
            similarityScore,
            eliminationReason,
          })),
          synthesis: result.synthesis,
        },
      };
    });
  }
}
