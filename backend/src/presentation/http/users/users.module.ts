import { Module } from "@nestjs/common";
import { UsersController } from "@/presentation/http/users/users.controller";
import { CreateUserProfileUseCase } from "@/features/user/use-cases/create-user-profile.use-case";
import { GetUserProfileUseCase } from "@/features/user/use-cases/get-user-profile.use-case";
import { DrizzleProvider } from "@/infrastructure/db/drizzle.provider";
import { DrizzleUserRepository } from "@/infrastructure/db/drizzle-user.repository";
import { DrizzleGoogleTokenRepository } from "@/infrastructure/db/drizzle-google-token.repository";
import { AuthModule } from "@/infrastructure/auth/auth.module";
import { USER_REPOSITORY } from "@/features/user/ports/user.repository.port";
import { GOOGLE_TOKEN_REPOSITORY } from "@/features/google-calendar/ports/google-token.repository.port";

@Module({
  imports: [AuthModule],
  controllers: [UsersController],
  providers: [
    DrizzleProvider,
    { provide: USER_REPOSITORY, useClass: DrizzleUserRepository },
    { provide: GOOGLE_TOKEN_REPOSITORY, useClass: DrizzleGoogleTokenRepository },
    CreateUserProfileUseCase,
    GetUserProfileUseCase,
  ],
})
export class UsersModule {}
