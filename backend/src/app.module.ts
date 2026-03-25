import { Module } from "@nestjs/common";
import { UsersModule } from "@/presentation/http/users/users.module";
import { GoogleCalendarModule } from "@/presentation/http/google-calendar/google-calendar.module";

@Module({
  imports: [UsersModule, GoogleCalendarModule],
})
export class AppModule {}
