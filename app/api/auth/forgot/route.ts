import { NextResponse } from "next/server";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { issueOtp } from "@/lib/auth/otp";
import { sendOtpEmail } from "@/lib/auth/mail";
import { findUserByEmail, isValidEmail, normalizeEmail } from "@/lib/auth/users";

export const runtime = "nodejs";

// Emails a reset code. The answer is the same whether or not the email has an account,
// so this cannot be used to find out who is registered.
export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  const email = normalizeEmail(body?.email);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);

  try {
    const user = await findUserByEmail(email);
    if (user) {
      const issued = await issueOtp(email, "reset", null);
      if (issued.ok) await sendOtpEmail(email, issued.code, "reset");
    }
  } catch (error) {
    console.error("forgot failed", error);
  }

  return NextResponse.json({ ok: true });
}
