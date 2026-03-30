CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS "candidates" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "first_name" text NOT NULL,
  "last_name" text NOT NULL,
  "email" text NOT NULL,
  "school" text,
  "diploma" text,
  "domain" text NOT NULL,
  "years_of_experience" integer NOT NULL,
  "tools" text[] DEFAULT '{}' NOT NULL,
  "call_notes" text,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "candidate_experiences" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "candidate_id" uuid NOT NULL,
  "title" text NOT NULL,
  "company" text NOT NULL,
  "sector" text,
  "start_date" date NOT NULL,
  "end_date" date,
  "description" text NOT NULL,
  CONSTRAINT "candidate_experiences_candidate_id_fkey"
    FOREIGN KEY ("candidate_id") REFERENCES "candidates"("id")
);

CREATE TABLE IF NOT EXISTS "candidate_chunks" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "candidate_id" uuid NOT NULL,
  "chunk_type" text NOT NULL,
  "content" text NOT NULL,
  "embedding" vector(1536) NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "candidate_chunks_candidate_id_fkey"
    FOREIGN KEY ("candidate_id") REFERENCES "candidates"("id")
);

CREATE INDEX IF NOT EXISTS "candidate_chunks_embedding_idx"
  ON "candidate_chunks"
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 10);
