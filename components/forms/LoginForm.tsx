"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import { FormCard, FormMessage, TextField } from "@/components/forms/fields";

export default function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setBusy(true);
    setError("");
    const result = await sendJson("/api/auth/login", {
      email: data.get("email"),
      password: data.get("password"),
    });

    if (result.ok) {
      // A full page load, so every part of the site picks up the new session
      window.location.assign(next);
      return;
    }
    setError(result.data.error ?? "Sign-in failed. Please try again.");
    setBusy(false);
  }

  return (
    <FormCard title="Sign in" intro="Welcome back. Your progress is saved to your account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField id="login-email" name="email" type="email" label="Email" autoComplete="email" required />
        <TextField
          id="login-password"
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          required
        />

        {error && <FormMessage kind="error">{error}</FormMessage>}

        <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", className: "w-full" })}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="flex flex-wrap justify-between gap-2 text-sm text-muted-foreground">
        <Link href="/forgot-password" className="text-primary underline underline-offset-4">
          Forgot password?
        </Link>
        <span>
          New here?{" "}
          <Link href="/register" className="text-primary underline underline-offset-4">
            Create an account
          </Link>
        </span>
      </div>
    </FormCard>
  );
}
