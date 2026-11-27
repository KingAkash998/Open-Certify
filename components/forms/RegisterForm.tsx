"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import { FormCard, FormMessage, TextField } from "@/components/forms/fields";
import OtpStep from "@/components/forms/OtpStep";

// Two steps: the details first, then the code that was emailed. The account only exists after the code is right.
export default function RegisterForm({ next }: { next: string }) {
  const [step, setStep] = useState<"details" | "code">("details");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");

    if (password !== data.get("confirm")) {
      setError("The two passwords do not match.");
      return;
    }

    setBusy(true);
    setError("");
    const result = await sendJson("/api/auth/register", {
      name: data.get("name"),
      email: data.get("email"),
      password,
    });

    if (result.ok) {
      setEmail(String(data.get("email")).trim().toLowerCase());
      setStep("code");
    } else {
      setError(result.data.error ?? "Sign-up failed. Please try again.");
    }
    setBusy(false);
  }

  async function handleCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setBusy(true);
    setError("");
    const result = await sendJson("/api/auth/verify", { email, code: data.get("code") });

    if (result.ok) {
      window.location.assign(next);
      return;
    }
    setError(result.data.error ?? "The code could not be checked. Please try again.");
    setBusy(false);
  }

  if (step === "code") {
    return (
      <FormCard title="Check your email" intro="Enter the code to finish creating your account.">
        <form onSubmit={handleCode} className="space-y-4">
          <OtpStep email={email} purpose="register" />
          {error && <FormMessage kind="error">{error}</FormMessage>}
          <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", className: "w-full" })}>
            {busy ? "Checking…" : "Verify and create account"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => {
            setStep("details");
            setError("");
          }}
          className="text-sm text-muted-foreground underline underline-offset-4"
        >
          Use a different email
        </button>
      </FormCard>
    );
  }

  return (
    <FormCard title="Create an account" intro="We will email you a code to confirm that the address is yours.">
      <form onSubmit={handleDetails} className="space-y-4">
        <TextField id="register-name" name="name" label="Name" autoComplete="name" minLength={2} maxLength={60} required />
        <TextField id="register-email" name="email" type="email" label="Email" autoComplete="email" required />
        <TextField
          id="register-password"
          name="password"
          type="password"
          label="Password"
          autoComplete="new-password"
          hint="At least 8 characters."
          minLength={8}
          required
        />
        <TextField
          id="register-confirm"
          name="confirm"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          required
        />

        {error && <FormMessage kind="error">{error}</FormMessage>}

        <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", className: "w-full" })}>
          {busy ? "Sending code…" : "Send verification code"}
        </button>
      </form>

      <p className="text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-primary underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </FormCard>
  );
}
