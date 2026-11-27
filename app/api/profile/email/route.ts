import { NextResponse } from "next/server";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { verifyPassword } from "@/lib/auth/password";
import { issueOtp } from "@/lib/auth/otp";
import { sendOtpEmail } from "@/lib/auth/mail";
import { findUserByEmail, findUserById, isValidEmail, normalizeEmail } from "@/lib/auth/users";

export const runtime = "nodejs";

// Starts changing the email: the code goes to the NEW address, which proves it belongs to this person.
export async function POST(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body || typeof body.password !== "string") return jsonError("Please enter your password.", 400);

  const newEmail = normalizeEmail(body.newEmail);
  if (!isValidEmail(newEmail)) return jsonError("Please enter a valid email address.", 400);
  if (newEmail === auth.user.email) return jsonError("That is already your email address.", 400);

  try {
    const user = await findUserById(auth.user.id);
    if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
      return jsonError("Your password is not correct.", 400);
    }
    if (await findUserByEmail(newEmail)) return jsonError("That email is already used by another account.", 409);

    const issued = await issueOtp(newEmail, "email-change", { userId: user.id });
    if (!issued.ok) return jsonError(issued.error, 429);

    await sendOtpEmail(newEmail, issued.code, "email-change");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("email change failed", error);
    return jsonError("We could not send the email right now. Please try again in a moment.", 500);
  }
}
