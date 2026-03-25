import { GoogleToken } from "@/features/google-calendar/entities/google-token.entity";

export const GOOGLE_TOKEN_REPOSITORY = Symbol("GOOGLE_TOKEN_REPOSITORY");

export interface GoogleTokenRepositoryPort {
  findByUserId(userId: string): Promise<GoogleToken | null>;
  save(token: GoogleToken): Promise<void>;
}