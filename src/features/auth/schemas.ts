import { z } from "zod";

const passwordSchema = z.string().min(10, "Use at least 10 characters.").refine(
  (password) => new TextEncoder().encode(password).length <= 72,
  "Password must be 72 bytes or fewer.",
);

export const loginSchema = z.object({
  email: z.email("Enter a valid email address.").max(254),
  password: z.string().min(1, "Enter your password.").refine(
    (password) => new TextEncoder().encode(password).length <= 72,
    "Password must be 72 bytes or fewer.",
  ),
});

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80),
  email: z.email("Enter a valid email address.").max(254),
  password: passwordSchema,
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
