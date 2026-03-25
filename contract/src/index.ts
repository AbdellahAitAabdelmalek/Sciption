import { initContract } from "@ts-rest/core";
import { usersContract } from "./users";
import { googleCalendarContract } from "./google-calendar";

const c = initContract();

export const contract = c.router({
  users: usersContract,
  googleCalendar: googleCalendarContract,
});

export * from "./users";
export * from "./google-calendar";
