import { Provider } from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { users } from "@/infrastructure/db/schemas/user-schema";
import { googleTokens } from "@/infrastructure/db/schemas/google-tokens-schema";
import {
  candidates,
  candidateExperiences,
  candidateChunks,
} from "@/infrastructure/db/schemas/candidate-schema";

export const DRIZZLE_DB = Symbol("DRIZZLE_DB");

const schema = { users, googleTokens, candidates, candidateExperiences, candidateChunks };

export type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

export const DrizzleProvider: Provider = {
  provide: DRIZZLE_DB,
  useFactory: () => {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    return drizzle(pool, { schema });
  },
};
