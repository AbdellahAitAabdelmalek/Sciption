import { Module } from "@nestjs/common";
import { UsersModule } from "@/presentation/http/users/users.module";
import { GoogleCalendarModule } from "@/presentation/http/google-calendar/google-calendar.module";
import { CandidatesModule } from "@/presentation/http/candidates/candidates.module";

@Module({
  imports: [UsersModule, GoogleCalendarModule, CandidatesModule],
})
export class AppModule {}
