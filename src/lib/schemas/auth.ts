import { z } from "zod";

/** Messages are keys of `t.auth.errors`, so one schema serves both languages. */
export const PASSWORD_MIN_LENGTH = 8;

const email = z
  .string()
  .trim()
  .min(1, "required")
  .pipe(z.email("invalidEmail"));
const newPassword = z.string().min(PASSWORD_MIN_LENGTH, "passwordTooShort");

export const loginSchema = z.object({
  email,
  // No length rule here: accounts created under the older minimum must still be able to log in.
  password: z.string().min(1, "required"),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, "required"),
  dateOfBirth: z.iso.date("required"),
  email,
  password: newPassword,
  consent: z.boolean().refine((accepted) => accepted, "required"),
});

export const forgotPasswordSchema = z.object({ email });
export const resetPasswordSchema = z.object({ password: newPassword });

export type LoginValues = z.output<typeof loginSchema>;
export type RegisterValues = z.output<typeof registerSchema>;
export type ForgotPasswordValues = z.output<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.output<typeof resetPasswordSchema>;
