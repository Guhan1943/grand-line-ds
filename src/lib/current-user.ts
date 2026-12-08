import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export async function getCurrentUserId() {
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function requireCurrentUserId(returnTo: string) {
  const userId = await getCurrentUserId();
  if (!userId) redirect(`/login?callbackUrl=${encodeURIComponent(returnTo)}`);
  return userId;
}
