"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import { FormCard, FormMessage, TextField } from "@/components/forms/fields";
import OtpStep from "@/components/forms/OtpStep";

// Email first, then the emailed code together with the new password.
export default function ForgotPasswordForm() {
  const [step, setStep] = useState<"email" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = String(data.get("email") ?? "").trim().toLowerCase();

    setBusy(true);
    setError("");
    const result = await sendJson("/api/auth/forgot", { email: value });

    if (result.ok) {
      setEmail(value);
      setStep("reset");
    } else {
      setError(result.data.error ?? "Something went wrong. Please try again.");
    }
    setBusy(false);
  }

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");

    if (password !== data.get("confirm")) {
      setError("The two passwords do not match.");
      return;
    }

    setBusy(true);
    setError("");
    const result = await sendJson("/api/auth/reset", { email, code: data.get("code"), password });

    if (result.ok) {
      setStep("done");
    } else {
      setError(result.data.error ?? "The password could not be reset. Please try again.");
    }
    setBusy(false);
  }

  if (step === "done") {
    return (
      <FormCard title="Password changed">
        <FormMessage kind="success">Your password was changed, and you were signed out on every device.</FormMessage>
        <Link href="/login" className={buttonClasses({ variant: "primary", className: "w-full" })}>
          Sign in
        </Link>
      </FormCard>
    );
  }

  if (step === "reset") {
    return (
      <FormCard title="Set a new password" intro="Enter the code from your email and choose a new password.">
        <form onSubmit={handleReset} className="space-y-4">
          <OtpStep email={email} purpose="reset">
            <TextField
              id="reset-password"
              name="password"
              type="password"
              label="New password"
              autoComplete="new-password"
              hint="At least 8 characters."
              minLength={8}
              required
            />
            <TextField
              id="reset-confirm"
              name="confirm"
              type="password"
              label="Confirm new password"
              autoComplete="new-password"
              required
            />
          </OtpStep>
          {error && <FormMessage kind="error">{error}</FormMessage>}
          <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", className: "w-full" })}>
            {busy ? "Saving…" : "Change password"}
          </button>
        </form>
      </FormCard>
    );
  }

  return (
    <FormCard title="Forgot your password?" intro="Enter your email. If an account exists, we will send you a code.">
      <form onSubmit={handleEmail} className="space-y-4">
        <TextField id="forgot-email" name="email" type="email" label="Email" autoComplete="email" required />
        {error && <FormMessage kind="error">{error}</FormMessage>}
        <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", className: "w-full" })}>
          {busy ? "Sending…" : "Send reset code"}
        </button>
      </form>
      <p className="text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="text-primary underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </FormCard>
  );
}
