import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/features/auth/auth-form";
import { auth } from "@/auth";

export const metadata: Metadata = { title: "Sign in · Grand Line DSA" };

export default async function LoginPage() {
  if ((await auth())?.user) redirect("/dashboard");
  return <section className="auth-page"><Link className="auth-back" href="/">← Grand Line DSA</Link><header className="page-heading"><p className="page-context">Your study space</p><h1>Welcome back</h1><p>Sign in to continue your structured Java study.</p></header><AuthForm mode="login" /></section>;
}
