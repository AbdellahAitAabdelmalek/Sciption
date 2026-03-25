import { Injectable } from "@nestjs/common";
import { google } from "googleapis";
import {
  CalendarEvent,
  GoogleCalendarServicePort,
  GoogleTokens,
  NextEventResult,
} from "@/features/google-calendar/ports/google-calendar.service.port";

@Injectable()
export class GoogleCalendarService implements GoogleCalendarServicePort {
  private readonly oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  getAuthUrl(): string {
    return this.oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: ["https://www.googleapis.com/auth/calendar.readonly"],
    });
  }

  async exchangeCode(code: string): Promise<GoogleTokens> {
    const { tokens } = await this.oauth2Client.getToken(code);

    if (!tokens.access_token || !tokens.refresh_token || !tokens.expiry_date) {
      throw new Error("Incomplete tokens received from Google");
    }

    return {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      expiresAt: new Date(tokens.expiry_date),
    };
  }

  async getNextEvent(tokens: GoogleTokens, limit: number): Promise<NextEventResult> {
    const client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI,
    );

    client.setCredentials({
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      expiry_date: tokens.expiresAt.getTime(),
    });

    let refreshedTokens: GoogleTokens | undefined;
    client.on("tokens", (newTokens) => {
      if (newTokens.access_token && newTokens.expiry_date) {
        refreshedTokens = {
          accessToken: newTokens.access_token,
          refreshToken: newTokens.refresh_token ?? tokens.refreshToken,
          expiresAt: new Date(newTokens.expiry_date),
        };
      }
    });

    const calendar = google.calendar({ version: "v3", auth: client });
    const response = await calendar.events.list({
      calendarId: "primary",
      timeMin: new Date().toISOString(),
      maxResults: limit,
      singleEvents: true,
      orderBy: "startTime",
    });

    const items = response.data.items ?? [];
    const events: CalendarEvent[] = items.map((item) => ({
      title: item.summary ?? "Sans titre",
      start: item.start?.dateTime ?? item.start?.date ?? "",
      end: item.end?.dateTime ?? item.end?.date ?? "",
      location: item.location ?? undefined,
    }));

    return { events, refreshedTokens };
  }
}