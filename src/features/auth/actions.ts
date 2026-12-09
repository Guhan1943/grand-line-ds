"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { registerSchema, loginSchema } from "@/features/auth/schemas";
import { registerUser } from "@/features/auth/service";
import { safeReturnTo } from "@/lib/safe-return-to";

export type AuthActionResult = { error?: string };

export async function loginAction(input: unknown): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { error: "Check your email and password, then try again." };
  if (!process.env.DATABASE_URL) return { error: "Sign in is unavailable until the application database is configured." };
  try {
    await signIn("credentials", { ...parsed.data, redirectTo: getRequestedReturnTo(input) });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: error.type === "CredentialsSignin" ? "Email or password was incorrect." : "Sign in is temporarily unavailable. Try again." };
    }
    if (error instanceof Error && error.message.includes("DATABASE_URL")) {
      return { error: "Sign in is unavailable until the application database is configured." };
    }
    throw error;
  }
  return {};
}

export async function registerAction(input: unknown): Promise<AuthActionResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) return { error: "Check your details and choose a valid password." };
  if (!process.env.DATABASE_URL) return { error: "Account creation is unavailable until the application database is configured." };
  try {
    await registerUser(parsed.data);
    await signIn("credentials", { email: parsed.data.email, password: parsed.data.password, redirectTo: getRequestedReturnTo(input) });
  } catch (error) {
    if (error instanceof AuthError) return { error: "Your account could not be signed in. Try logging in." };
    if (error instanceof Error && error.message.includes("DATABASE_URL")) {
      return { error: "Account creation is unavailable until the application database is configured." };
    }
    if (isUniqueEmailError(error)) return { error: "We couldn’t create this account. If you already registered, try signing in." };
    throw error;
  }
  return {};
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

function isUniqueEmailError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

function getRequestedReturnTo(input: unknown) {
  if (typeof input !== "object" || input === null || !("callbackUrl" in input)) return "/dashboard";
  return safeReturnTo(input.callbackUrl);
}
