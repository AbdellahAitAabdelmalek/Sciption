import { Controller, Req, UseGuards } from "@nestjs/common";
import { Request } from "express";
import { TsRestHandler, tsRestHandler } from "@ts-rest/nest";
import { contract } from "@scipion/contract";
import { JwtAuthGuard } from "@/infrastructure/auth/jwt-auth.guard";
import { AuthenticatedUserGuard } from "@/infrastructure/auth/authenticated-user.guard";
import { GetGoogleAuthUrlUseCase } from "@/features/google-calendar/use-cases/get-google-auth-url.use-case";
import { ConnectGoogleUseCase } from "@/features/google-calendar/use-cases/connect-google.use-case";
import { GetNextEventUseCase } from "@/features/google-calendar/use-cases/get-next-event.use-case";

interface AuthenticatedRequest extends Request {
  user: { sub: string; email: string };
}

@Controller()
export class GoogleCalendarController {
  constructor(
    private readonly getGoogleAuthUrlUseCase: GetGoogleAuthUrlUseCase,
    private readonly connectGoogleUseCase: ConnectGoogleUseCase,
    private readonly getNextEventUseCase: GetNextEventUseCase,
  ) {}

  @UseGuards(JwtAuthGuard, AuthenticatedUserGuard)
  @TsRestHandler(contract.googleCalendar.getAuthUrl)
  getAuthUrl() {
    return tsRestHandler(contract.googleCalendar.getAuthUrl, async () => {
      const url = this.getGoogleAuthUrlUseCase.execute();
      return { status: 200 as const, body: { url } };
    });
  }

  @UseGuards(JwtAuthGuard, AuthenticatedUserGuard)
  @TsRestHandler(contract.googleCalendar.handleCallback)
  handleCallback(@Req() req: AuthenticatedRequest) {
    return tsRestHandler(
      contract.googleCalendar.handleCallback,
      async ({ query }) => {
        await this.connectGoogleUseCase.execute({
          userId: req.user.sub,
          code: query.code,
        });
        return { status: 200 as const, body: { connected: true as const } };
      },
    );
  }

  @UseGuards(JwtAuthGuard, AuthenticatedUserGuard)
  @TsRestHandler(contract.googleCalendar.getNextEvent)
  getNextEvent(@Req() req: AuthenticatedRequest) {
    return tsRestHandler(contract.googleCalendar.getNextEvent, async ({ query }) => {
      const events = await this.getNextEventUseCase.execute(req.user.sub, query.limit);
      return { status: 200 as const, body: events };
    });
  }
}
