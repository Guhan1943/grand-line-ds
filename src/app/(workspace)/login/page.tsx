import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/features/auth/auth-form";
import { auth } from "@/auth";
import { safeReturnTo } from "@/lib/safe-return-to";

export const metadata: Metadata = { title: "Sign in · Grand Line DSA" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  const returnTo = safeReturnTo(callbackUrl);
  if ((await auth())?.user?.id) redirect(returnTo);
  return <section className="auth-page"><Link className="auth-back" href="/">← Grand Line DSA</Link><header className="page-heading"><p className="page-context">Your study space</p><h1>Welcome back</h1><p>Sign in to continue your structured Java study.</p></header><AuthForm callbackUrl={returnTo} mode="login" /></section>;
}
