import { NextResponse } from "next/server";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { hashPassword } from "@/lib/auth/password";
import { issueOtp } from "@/lib/auth/otp";
import { sendOtpEmail } from "@/lib/auth/mail";
import { findUserByEmail, isValidEmail, normalizeEmail, validateName, validatePassword } from "@/lib/auth/users";

export const runtime = "nodejs";

// Step one of creating an account: check the details, then email a code.
// The account is only created after the code is entered, so nobody can sign up with someone else's email.
export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  if (!body) return jsonError("The request could not be read.", 400);

  const email = normalizeEmail(body.email);
  const nameError = validateName(body.name);
  const passwordError = validatePassword(body.password);

  if (nameError) return jsonError(nameError, 400);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (passwordError) return jsonError(passwordError, 400);

  try {
    if (await findUserByEmail(email)) {
      return jsonError("An account with this email already exists. Please sign in instead.", 409);
    }

    const issued = await issueOtp(email, "register", {
      name: (body.name as string).trim(),
      passwordHash: await hashPassword(body.password as string),
    });
    if (!issued.ok) return jsonError(issued.error, 429);

    await sendOtpEmail(email, issued.code, "register");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("register failed", error);
    return jsonError("We could not send the email right now. Please try again in a moment.", 500);
  }
}
