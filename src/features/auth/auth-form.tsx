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

  return (
    <form className="auth-form" noValidate onSubmit={isRegister ? registerForm.handleSubmit(submit) : loginForm.handleSubmit(submit)}>
      {isRegister && <label className="auth-field">Name<input autoComplete="name" {...registerForm.register("name")} aria-invalid={Boolean(fieldError("name"))} />{fieldError("name") && <span className="auth-field-error">{fieldError("name")}</span>}</label>}
      <label className="auth-field">Email<input type="email" autoComplete="email" {...emailRegistration} aria-invalid={Boolean(fieldError("email"))} />{fieldError("email") && <span className="auth-field-error">{fieldError("email")}</span>}</label>
      <label className="auth-field">Password<input type="password" autoComplete={isRegister ? "new-password" : "current-password"} {...passwordRegistration} aria-invalid={Boolean(fieldError("password"))} />{fieldError("password") && <span className="auth-field-error">{fieldError("password")}</span>}{isRegister && <span className="auth-help">Use at least 10 characters.</span>}</label>
      {serverError && <p className="auth-alert" role="alert">{serverError}</p>}
      <button className="button-primary auth-submit" disabled={pending} type="submit">{pending ? "Please wait…" : isRegister ? "Create account" : "Sign in"}</button>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to Grand Line DSA?"} <Link href={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </form>
  );
}
