import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { type InferSelectModel, InferInsertModel } from "drizzle-orm";
import { users } from "./user-schema";

export const googleTokens = pgTable("google_tokens", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type GoogleTokenRow = InferSelectModel<typeof googleTokens>;
export type NewGoogleTokenRow = InferInsertModel<typeof googleTokens>;