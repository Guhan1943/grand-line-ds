import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import { cache } from "react";

export const getCurrentUserId = cache(async function getCurrentUserId() {
  await connection();

  const hasAuthSecret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
    || process.env.AUTH_SECRET_1 || process.env.AUTH_SECRET_2 || process.env.AUTH_SECRET_3;
  if (!hasAuthSecret) return null;

  const session = await auth();
  return session?.user?.id ?? null;
});

export async function requireCurrentUserId(returnTo: string) {
  const userId = await getCurrentUserId();
  if (!userId) redirect(`/login?callbackUrl=${encodeURIComponent(returnTo)}`);
  return userId;
}
