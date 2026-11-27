import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { hashPassword } from "@/lib/auth/password";
import { verifyOtp } from "@/lib/auth/otp";
import { destroyAllSessions } from "@/lib/auth/session";
import { findUserByEmail, normalizeEmail, validatePassword } from "@/lib/auth/users";

export const runtime = "nodejs";

// Sets a new password when the emailed code is right, and signs the account out everywhere.
export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  if (!body || typeof body.code !== "string") return jsonError("Please enter the code from your email.", 400);

  const passwordError = validatePassword(body.password);
  if (passwordError) return jsonError(passwordError, 400);

  const email = normalizeEmail(body.email);

  try {
    const result = await verifyOtp(email, "reset", body.code);
    if (!result.ok) return jsonError(result.error, 400);

    const user = await findUserByEmail(email);
    if (!user) return jsonError("This code has expired. Please ask for a new one.", 400);

    const { users } = await authDb();
    await users.updateOne(
      { id: user.id },
      { $set: { passwordHash: await hashPassword(body.password as string), failedLogins: 0, lockedUntil: null } },
    );
    await destroyAllSessions(user.id);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("reset failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
