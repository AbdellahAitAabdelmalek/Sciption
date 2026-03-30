import { initContract } from "@ts-rest/core";
import { usersContract } from "./users";
import { googleCalendarContract } from "./google-calendar";
import { candidatesContract } from "./candidates";

const c = initContract();

export const contract = c.router({
  users: usersContract,
  googleCalendar: googleCalendarContract,
  candidates: candidatesContract,
});

export * from "./users";
export * from "./google-calendar";
export * from "./candidates";
