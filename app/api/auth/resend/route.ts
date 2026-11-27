import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { issueOtp } from "@/lib/auth/otp";
import { sendOtpEmail } from "@/lib/auth/mail";
import { findUserByEmail, normalizeEmail } from "@/lib/auth/users";

export const runtime = "nodejs";

// Sends a new code for a sign-up or a password reset that is already in progress.
export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  const purpose = body?.purpose;
  if (!body || (purpose !== "register" && purpose !== "reset")) return jsonError("The request could not be read.", 400);

  const email = normalizeEmail(body.email);

  try {
    if (purpose === "register") {
      const { otps } = await authDb();
      const pending = await otps.findOne({ email, purpose: "register" }, { projection: { _id: 0 } });
      if (!pending || pending.expiresAt.getTime() <= Date.now()) {
        return jsonError("Please start the sign-up again.", 400);
      }

      const issued = await issueOtp(email, "register", pending.payload);
      if (!issued.ok) return jsonError(issued.error, 429);
      await sendOtpEmail(email, issued.code, "register");
      return NextResponse.json({ ok: true });
    }

    // Same answer whether or not the email has an account
    const user = await findUserByEmail(email);
    if (user) {
      const issued = await issueOtp(email, "reset", null);
      if (!issued.ok) return jsonError(issued.error, 429);
      await sendOtpEmail(email, issued.code, "reset");
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("resend failed", error);
    return jsonError("We could not send the email right now. Please try again in a moment.", 500);
  }
}
