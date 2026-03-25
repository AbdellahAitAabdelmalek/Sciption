import { Inject, Injectable } from "@nestjs/common";
import {
  GOOGLE_CALENDAR_SERVICE,
  GoogleCalendarServicePort,
} from "@/features/google-calendar/ports/google-calendar.service.port";
import {
  GOOGLE_TOKEN_REPOSITORY,
  GoogleTokenRepositoryPort,
} from "@/features/google-calendar/ports/google-token.repository.port";
import { GoogleToken } from "@/features/google-calendar/entities/google-token.entity";

export interface ConnectGoogleInput {
  userId: string;
  code: string;
}

@Injectable()
export class ConnectGoogleUseCase {
  constructor(
    @Inject(GOOGLE_CALENDAR_SERVICE)
    private readonly googleCalendarService: GoogleCalendarServicePort,
    @Inject(GOOGLE_TOKEN_REPOSITORY)
    private readonly googleTokenRepository: GoogleTokenRepositoryPort,
  ) {}

  async execute(input: ConnectGoogleInput): Promise<void> {
    const tokens = await this.googleCalendarService.exchangeCode(input.code);

    const googleToken = new GoogleToken({
      userId: input.userId,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresAt: tokens.expiresAt,
    });

    await this.googleTokenRepository.save(googleToken);
  }
}