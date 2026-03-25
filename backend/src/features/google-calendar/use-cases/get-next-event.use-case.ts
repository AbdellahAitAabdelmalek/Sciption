import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import {
  GOOGLE_CALENDAR_SERVICE,
  GoogleCalendarServicePort,
  CalendarEvent,
} from "@/features/google-calendar/ports/google-calendar.service.port";
import {
  GOOGLE_TOKEN_REPOSITORY,
  GoogleTokenRepositoryPort,
} from "@/features/google-calendar/ports/google-token.repository.port";
import { GoogleToken } from "@/features/google-calendar/entities/google-token.entity";

@Injectable()
export class GetNextEventUseCase {
  constructor(
    @Inject(GOOGLE_CALENDAR_SERVICE)
    private readonly googleCalendarService: GoogleCalendarServicePort,
    @Inject(GOOGLE_TOKEN_REPOSITORY)
    private readonly googleTokenRepository: GoogleTokenRepositoryPort,
  ) {}

  async execute(userId: string, limit: number): Promise<CalendarEvent[]> {
    const token = await this.googleTokenRepository.findByUserId(userId);
    if (!token) {
      throw new NotFoundException("Google Calendar not connected");
    }

    const { events, refreshedTokens } =
      await this.googleCalendarService.getNextEvent({
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
        expiresAt: token.expiresAt,
      }, limit);

    if (refreshedTokens) {
      await this.googleTokenRepository.save(
        new GoogleToken({ userId, ...refreshedTokens }),
      );
    }

    return events;
  }
}
