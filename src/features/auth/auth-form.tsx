"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAction, registerAction, type AuthActionResult } from "@/features/auth/actions";
import { loginSchema, registerSchema, type LoginInput, type RegisterInput } from "@/features/auth/schemas";

type Mode = "login" | "register";

export function AuthForm({ mode, callbackUrl }: { mode: Mode; callbackUrl?: string }) {
  const [serverError, setServerError] = useState("");
  const [pending, setPending] = useState(false);
  const isRegister = mode === "register";
  const alternatePath = isRegister ? "/login" : "/register";
  const loginForm = useForm<LoginInput>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });
  const registerForm = useForm<RegisterInput>({ resolver: zodResolver(registerSchema), defaultValues: { name: "", email: "", password: "" } });

  async function submit(data: LoginInput | RegisterInput) {
    setPending(true);
    setServerError("");
    try {
      const result: AuthActionResult = isRegister
        ? await registerAction({ ...data, callbackUrl })
        : await loginAction({ ...data, callbackUrl });
      if (result.error) setServerError(result.error);
    } finally {
      setPending(false);
    }
  }

  const form = isRegister ? registerForm : loginForm;
  const emailRegistration = isRegister ? registerForm.register("email") : loginForm.register("email");
  const passwordRegistration = isRegister ? registerForm.register("password") : loginForm.register("password");
  const fieldError = (name: "name" | "email" | "password") => {
    const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
    return errors[name]?.message;
  };

  const nameError = fieldError("name");
  const emailError = fieldError("email");
  const passwordError = fieldError("password");
  const passwordHelp = [passwordError && "auth-password-error", isRegister && "auth-password-help"].filter(Boolean).join(" ");

  // Keep credentials in the request body if the browser submits before React is ready.
  return (
    <form className="auth-form" method="post" noValidate onSubmit={isRegister ? registerForm.handleSubmit(submit) : loginForm.handleSubmit(submit)}>
      {isRegister && (
        <div className="auth-field">
          <label htmlFor="auth-name">Name</label>
          <input id="auth-name" autoComplete="name" {...registerForm.register("name")} aria-invalid={Boolean(nameError)} aria-describedby={nameError ? "auth-name-error" : undefined} />
          {nameError && <span className="auth-field-error" id="auth-name-error">{nameError}</span>}
        </div>
      )}
      <div className="auth-field">
        <label htmlFor="auth-email">Email</label>
        <input id="auth-email" type="email" autoComplete="email" {...emailRegistration} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? "auth-email-error" : undefined} />
        {emailError && <span className="auth-field-error" id="auth-email-error">{emailError}</span>}
      </div>
      <div className="auth-field">
        <label htmlFor="auth-password">Password</label>
        <input id="auth-password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} {...passwordRegistration} aria-invalid={Boolean(passwordError)} aria-describedby={passwordHelp || undefined} />
        {passwordError && <span className="auth-field-error" id="auth-password-error">{passwordError}</span>}
        {isRegister && <span className="auth-help" id="auth-password-help">Use at least 10 characters.</span>}
      </div>
      {serverError && <p className="auth-alert" role="alert">{serverError}</p>}
      <button className="button-primary auth-submit" disabled={pending || !form.formState.isReady} type="submit">{isRegister ? (pending ? "Creating account…" : "Create account") : (pending ? "Signing in…" : "Sign in")}</button>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to Grand Line DSA?"} <Link href={callbackUrl ? { pathname: alternatePath, query: { callbackUrl } } : alternatePath}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </form>
  );
}
