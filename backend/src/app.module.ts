import { Module } from "@nestjs/common";
import { UsersModule } from "@/presentation/http/users/users.module";

@Module({
  imports: [UsersModule],
})
export class AppModule {}
