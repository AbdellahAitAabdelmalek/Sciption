export const GOOGLE_CALENDAR_SERVICE = Symbol("GOOGLE_CALENDAR_SERVICE");

export interface GoogleTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

export interface CalendarEvent {
  title: string;
  start: string;
  end: string;
  location?: string;
}

export interface NextEventResult {
  events: CalendarEvent[];
  refreshedTokens?: GoogleTokens;
}

export interface GoogleCalendarServicePort {
  getAuthUrl(): string;
  exchangeCode(code: string): Promise<GoogleTokens>;
  getNextEvent(tokens: GoogleTokens, limit: number): Promise<NextEventResult>;
}
