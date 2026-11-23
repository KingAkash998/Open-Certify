"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

type Mode = "login" | "register";

const COPY = {
  login: {
    title: "Sign in",
    button: "Sign in",
    switchText: "New here?",
    switchLink: "Create an account",
    switchHref: "/register",
  },
  register: {
    title: "Create an account",
    button: "Create account",
    switchText: "Already have an account?",
    switchLink: "Sign in",
    switchHref: "/login",
  },
};

const inputClass =
  "w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-primary";

// The form checks its fields now. Sending them to a server comes with the accounts feature.
export default function AuthForm({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }
    if (password.length < 8) {
      setError("Your password needs at least 8 characters.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12">
      <div className="glass-strong rounded-lg p-6 sm:p-8 space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">{copy.title}</h1>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === "register" && (
            <div className="space-y-1.5">
              <label htmlFor="auth-name" className="text-sm font-medium">
                Name
              </label>
              <input id="auth-name" name="name" autoComplete="name" className={inputClass} />
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="text-sm font-medium">
              Email
            </label>
            <input id="auth-email" name="email" type="email" autoComplete="email" className={inputClass} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}

          {submitted && (
            <p role="status" className="rounded-md border border-border bg-surface-muted p-3 text-sm text-muted-foreground">
              Accounts are not available yet, so nothing was sent. Your progress is already saved in this browser, and you
              can{" "}
              <Link href="/certifications" className="text-primary underline underline-offset-4">
                keep learning
              </Link>{" "}
              without signing in.
            </p>
          )}

          <button type="submit" className={buttonClasses({ variant: "primary", className: "w-full" })}>
            {copy.button}
          </button>
        </form>

        <p className="text-sm text-muted-foreground">
          {copy.switchText}{" "}
          <Link href={copy.switchHref} className="text-primary underline underline-offset-4">
            {copy.switchLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
