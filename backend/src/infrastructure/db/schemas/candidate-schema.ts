import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  date,
  vector,
} from "drizzle-orm/pg-core";
import { type InferSelectModel, type InferInsertModel } from "drizzle-orm";

export const candidates = pgTable("candidates", {
  id: uuid("id").primaryKey().defaultRandom(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  school: text("school"),
  diploma: text("diploma"),
  domain: text("domain").notNull(),
  yearsOfExperience: integer("years_of_experience").notNull(),
  tools: text("tools").array().notNull().default([]),
  callNotes: text("call_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const candidateExperiences = pgTable("candidate_experiences", {
  id: uuid("id").primaryKey().defaultRandom(),
  candidateId: uuid("candidate_id")
    .notNull()
    .references(() => candidates.id),
  title: text("title").notNull(),
  company: text("company").notNull(),
  sector: text("sector"),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  description: text("description").notNull(),
});

export const candidateChunks = pgTable("candidate_chunks", {
  id: uuid("id").primaryKey().defaultRandom(),
  candidateId: uuid("candidate_id")
    .notNull()
    .references(() => candidates.id),
  chunkType: text("chunk_type").notNull(),
  content: text("content").notNull(),
  embedding: vector("embedding", { dimensions: 1536 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CandidateRow = InferSelectModel<typeof candidates>;
export type NewCandidateRow = InferInsertModel<typeof candidates>;
export type CandidateExperienceRow = InferSelectModel<
  typeof candidateExperiences
>;
export type NewCandidateExperienceRow = InferInsertModel<
  typeof candidateExperiences
>;
