import { Inject, Injectable } from "@nestjs/common";
import {
  GOOGLE_CALENDAR_SERVICE,
  GoogleCalendarServicePort,
} from "@/features/google-calendar/ports/google-calendar.service.port";

@Injectable()
export class GetGoogleAuthUrlUseCase {
  constructor(
    @Inject(GOOGLE_CALENDAR_SERVICE)
    private readonly googleCalendarService: GoogleCalendarServicePort,
  ) {}

  execute(): string {
    return this.googleCalendarService.getAuthUrl();
  }
}