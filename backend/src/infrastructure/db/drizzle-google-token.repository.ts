import { Inject, Injectable } from "@nestjs/common";
import { eq } from "drizzle-orm";
import { GoogleTokenRepositoryPort } from "@/features/google-calendar/ports/google-token.repository.port";
import { GoogleToken } from "@/features/google-calendar/entities/google-token.entity";
import { DRIZZLE_DB, DrizzleDb } from "@/infrastructure/db/drizzle.provider";
import { googleTokens } from "@/infrastructure/db/schemas/google-tokens-schema";

@Injectable()
export class DrizzleGoogleTokenRepository implements GoogleTokenRepositoryPort {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async findByUserId(userId: string): Promise<GoogleToken | null> {
    const rows = await this.db
      .select()
      .from(googleTokens)
      .where(eq(googleTokens.userId, userId));
    if (rows.length === 0) return null;
    const row = rows[0];
    return new GoogleToken({
      userId: row.userId,
      accessToken: row.accessToken,
      refreshToken: row.refreshToken,
      expiresAt: row.expiresAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  async save(token: GoogleToken): Promise<void> {
    await this.db
      .insert(googleTokens)
      .values({
        userId: token.userId,
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
        expiresAt: token.expiresAt,
      })
      .onConflictDoUpdate({
        target: googleTokens.userId,
        set: {
          accessToken: token.accessToken,
          refreshToken: token.refreshToken,
          expiresAt: token.expiresAt,
          updatedAt: new Date(),
        },
      });
  }
}