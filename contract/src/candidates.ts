import { initContract } from "@ts-rest/core";
import { z } from "zod";

const c = initContract();

const ExperienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  sector: z.string().nullable(),
  startDate: z.string(),
  endDate: z.string().nullable(),
  description: z.string(),
});

const CandidateSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  school: z.string().nullable(),
  diploma: z.string().nullable(),
  domain: z.string(),
  yearsOfExperience: z.number(),
  tools: z.array(z.string()),
  callNotes: z.string().nullable(),
  experiences: z.array(ExperienceSchema),
});

const SearchResultSchema = z.object({
  candidate: CandidateSchema,
  similarityScore: z.number(),
  filterReason: z.string(),
});

const EliminatedResultSchema = z.object({
  candidate: CandidateSchema,
  similarityScore: z.number(),
  eliminationReason: z.string(),
});

export const candidatesContract = c.router({
  seed: {
    method: "POST",
    path: "/candidates/seed",
    body: z.object({}),
    responses: {
      200: z.object({ seeded: z.number() }),
    },
  },
  ingest: {
    method: "POST",
    path: "/candidates/ingest",
    body: z.object({}),
    responses: {
      200: z.object({ ingested: z.number() }),
    },
  },
  search: {
    method: "POST",
    path: "/candidates/search",
    body: z.object({ query: z.string() }),
    responses: {
      200: z.object({
        results: z.array(SearchResultSchema),
        eliminated: z.array(EliminatedResultSchema),
        synthesis: z.string(),
      }),
    },
  },
});

export type CandidateDto = z.infer<typeof CandidateSchema>;
export type SearchResult = z.infer<typeof SearchResultSchema>;
export type EliminatedResult = z.infer<typeof EliminatedResultSchema>;
