import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import {
  USER_REPOSITORY,
  UserRepositoryPort,
} from "@/features/user/ports/user.repository.port";
import { User } from "@/features/user/entities/user.entity";
import {
  GOOGLE_TOKEN_REPOSITORY,
  GoogleTokenRepositoryPort,
} from "@/features/google-calendar/ports/google-token.repository.port";

export interface UserProfile {
  user: User;
  googleCalendarConnected: boolean;
}

@Injectable()
export class GetUserProfileUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
    @Inject(GOOGLE_TOKEN_REPOSITORY)
    private readonly googleTokenRepository: GoogleTokenRepositoryPort,
  ) {}

  async execute(id: string): Promise<UserProfile> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException("User profile not found");
    }
    const token = await this.googleTokenRepository.findByUserId(id);
    return { user, googleCalendarConnected: token !== null };
  }
}