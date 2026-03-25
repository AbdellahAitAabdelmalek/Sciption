import { Module } from "@nestjs/common";
import { GoogleCalendarController } from "@/presentation/http/google-calendar/google-calendar.controller";
import { GetGoogleAuthUrlUseCase } from "@/features/google-calendar/use-cases/get-google-auth-url.use-case";
import { ConnectGoogleUseCase } from "@/features/google-calendar/use-cases/connect-google.use-case";
import { GetNextEventUseCase } from "@/features/google-calendar/use-cases/get-next-event.use-case";
import { DrizzleProvider } from "@/infrastructure/db/drizzle.provider";
import { DrizzleGoogleTokenRepository } from "@/infrastructure/db/drizzle-google-token.repository";
import { GoogleCalendarService } from "@/infrastructure/google-calendar/google-calendar.service";
import { AuthModule } from "@/infrastructure/auth/auth.module";
import { GOOGLE_TOKEN_REPOSITORY } from "@/features/google-calendar/ports/google-token.repository.port";
import { GOOGLE_CALENDAR_SERVICE } from "@/features/google-calendar/ports/google-calendar.service.port";

@Module({
  imports: [AuthModule],
  controllers: [GoogleCalendarController],
  providers: [
    DrizzleProvider,
    { provide: GOOGLE_TOKEN_REPOSITORY, useClass: DrizzleGoogleTokenRepository },
    { provide: GOOGLE_CALENDAR_SERVICE, useClass: GoogleCalendarService },
    GetGoogleAuthUrlUseCase,
    ConnectGoogleUseCase,
    GetNextEventUseCase,
  ],
})
export class GoogleCalendarModule {}
