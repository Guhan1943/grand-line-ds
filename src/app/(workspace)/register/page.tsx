import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/features/auth/auth-form";
import { auth } from "@/auth";
import { safeReturnTo } from "@/lib/safe-return-to";

export const metadata: Metadata = { title: "Create account · Grand Line DSA" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  const returnTo = safeReturnTo(callbackUrl);
  if ((await auth())?.user?.id) redirect(returnTo);
  return <section className="auth-page"><Link className="auth-back" href="/">← Grand Line DSA</Link><header className="page-heading"><p className="page-context">Start your study path</p><h1>Create your account</h1><p>Save your learning progress as you move through the curriculum.</p></header><AuthForm callbackUrl={returnTo} mode="register" /></section>;
}
