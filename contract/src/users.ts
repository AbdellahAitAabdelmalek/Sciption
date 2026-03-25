import { initContract } from "@ts-rest/core";
import { z } from "zod";

const c = initContract();

const BaseUserSchema = z.object({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  dateOfBirth: z.string(),
});

export const CreatedUserSchema = BaseUserSchema;

export const UserProfileSchema = BaseUserSchema.extend({
  googleCalendarConnected: z.boolean(),
});

export const usersContract = c.router({
  createProfile: {
    method: "POST",
    path: "/users/profile",
    body: z.object({
      firstName: z.string(),
      lastName: z.string(),
      dateOfBirth: z.string(),
    }),
    responses: {
      201: CreatedUserSchema,
    },
  },
  getProfile: {
    method: "GET",
    path: "/users/profile",
    responses: {
      200: UserProfileSchema,
    },
  },
});

export type CreatedUser = z.infer<typeof CreatedUserSchema>;
export type UserProfile = z.infer<typeof UserProfileSchema>;