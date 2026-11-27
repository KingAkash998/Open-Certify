"use client";

import { useEffect, useState } from "react";
import { sendJson } from "@/features/auth/client";
import { FormMessage, TextField } from "@/components/forms/fields";

interface OtpStepProps {
  email: string;
  purpose: "register" | "reset";
  // Anything else the step needs to show, such as the new password fields
  children?: React.ReactNode;
}

const RESEND_SECONDS = 60;

// The code box and the "send again" button, shared by sign-up and password reset.
export function useResend(email: string, purpose: "register" | "reset") {
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  async function resend() {
    setNote("");
    const result = await sendJson("/api/auth/resend", { email, purpose });
    if (result.ok) {
      setSeconds(RESEND_SECONDS);
      setNote("A new code is on its way.");
    } else {
      setNote(result.data.error ?? "The code could not be sent.");
    }
  }

  return { seconds, note, resend };
}

export default function OtpStep({ email, purpose, children }: OtpStepProps) {
  const { seconds, note, resend } = useResend(email, purpose);

  return (
    <div className="space-y-4">
      <FormMessage kind="info">
        We sent a 6 digit code to <strong>{email}</strong>. It expires in 10 minutes.
      </FormMessage>

      <TextField
        id="otp-code"
        name="code"
        label="Code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        pattern="[0-9]{6}"
        placeholder="123456"
        className="text-center font-mono text-lg tracking-[0.5em]"
        required
      />

      {children}

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          onClick={resend}
          disabled={seconds > 0}
          className="text-primary underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline"
        >
          {seconds > 0 ? `Send a new code in ${seconds}s` : "Send a new code"}
        </button>
        {note && <span className="text-muted-foreground">{note}</span>}
      </div>
    </div>
  );
}
