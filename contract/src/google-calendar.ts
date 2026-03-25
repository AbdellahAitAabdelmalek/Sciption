import { initContract } from "@ts-rest/core";
import { z } from "zod";

const c = initContract();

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
});
