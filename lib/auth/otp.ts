import { createHash, randomBytes, randomInt } from "node:crypto";
import { authDb } from "@/lib/auth/db";
import type { OtpDoc, OtpPurpose } from "@/lib/auth/db";

export const OTP_MINUTES = 10;
export const MAX_ATTEMPTS = 5;
export const RESEND_SECONDS = 60;
export const MAX_SENDS = 5;

function hashCode(code: string, salt: string, email: string, purpose: OtpPurpose) {
  return createHash("sha256").update(`${salt}:${email}:${purpose}:${code}`).digest("hex");
}

export type OtpCheck = "ok" | "expired" | "too-many-attempts" | "wrong";

// Decides what a typed code means. Kept separate from the database so it is easy to test.
export function evaluateOtp(record: OtpDoc, code: string, now: Date): OtpCheck {
  if (record.expiresAt.getTime() <= now.getTime()) return "expired";
  if (record.attempts >= MAX_ATTEMPTS) return "too-many-attempts";
  const given = hashCode(code, record.salt, record.email, record.purpose);
  return given === record.codeHash ? "ok" : "wrong";
}

export type IssueResult = { ok: true; code: string } | { ok: false; error: string };

// Creates a fresh 6 digit code for an email. Asking again too soon, or too many times, is refused.
export async function issueOtp(
  email: string,
  purpose: OtpPurpose,
  payload: Record<string, string> | null,
): Promise<IssueResult> {
  const { otps } = await authDb();
  const now = new Date();
  const existing = await otps.findOne({ email, purpose }, { projection: { _id: 0 } });

  if (existing && existing.expiresAt.getTime() > now.getTime()) {
    const waitMs = RESEND_SECONDS * 1000 - (now.getTime() - existing.lastSentAt.getTime());
    if (waitMs > 0) {
      return { ok: false, error: `Please wait ${Math.ceil(waitMs / 1000)} seconds before asking for a new code.` };
    }
    if (existing.sends >= MAX_SENDS) {
      return { ok: false, error: "Too many codes were requested. Please try again in a few minutes." };
    }
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const salt = randomBytes(16).toString("hex");
  const record: OtpDoc = {
    email,
    purpose,
    codeHash: hashCode(code, salt, email, purpose),
    salt,
    attempts: 0,
    sends: existing && existing.expiresAt.getTime() > now.getTime() ? existing.sends + 1 : 1,
    payload,
    createdAt: existing?.createdAt ?? now,
    lastSentAt: now,
    expiresAt: new Date(now.getTime() + OTP_MINUTES * 60 * 1000),
  };

  await otps.replaceOne({ email, purpose }, record, { upsert: true });
  return { ok: true, code };
}

export type VerifyResult = { ok: true; payload: Record<string, string> | null } | { ok: false; error: string };

// Checks a typed code. A correct code is used up, and a wrong one counts as an attempt.
export async function verifyOtp(email: string, purpose: OtpPurpose, code: string): Promise<VerifyResult> {
  const { otps } = await authDb();
  const record = await otps.findOne({ email, purpose }, { projection: { _id: 0 } });
  if (!record) return { ok: false, error: "This code has expired. Please ask for a new one." };

  const result = evaluateOtp(record, code.trim(), new Date());

  if (result === "ok") {
    await otps.deleteOne({ email, purpose });
    return { ok: true, payload: record.payload };
  }
  if (result === "expired") {
    await otps.deleteOne({ email, purpose });
    return { ok: false, error: "This code has expired. Please ask for a new one." };
  }
  if (result === "too-many-attempts") {
    return { ok: false, error: "Too many wrong tries. Please ask for a new code." };
  }

  await otps.updateOne({ email, purpose }, { $inc: { attempts: 1 } });
  return { ok: false, error: "That code is not correct." };
}
