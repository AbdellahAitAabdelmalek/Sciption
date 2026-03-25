import { initContract } from "@ts-rest/core";
import { z } from "zod";

const c = initContract();

export const CalendarEventSchema = z.object({
  title: z.string(),
  start: z.string(),
  end: z.string(),
  location: z.string().optional(),
});

export const googleCalendarContract = c.router({
  getAuthUrl: {
    method: "GET",
    path: "/auth/google",
    responses: {
      200: z.object({
        url: z.string(),
      }),
    },
  },
  handleCallback: {
    method: "GET",
    path: "/auth/google/callback",
    query: z.object({
      code: z.string(),
    }),
    responses: {
      200: z.object({
        connected: z.literal(true),
      }),
    },
  },
  getNextEvent: {
    method: "GET",
    path: "/google/next-event",
    query: z.object({
      limit: z.coerce.number().min(1).max(50).default(10),
    }),
    responses: {
      200: z.array(CalendarEventSchema),
    },
  },
});

export type CalendarEvent = z.infer<typeof CalendarEventSchema>;