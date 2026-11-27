import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { verifyOtp } from "@/lib/auth/otp";
import { findUserByEmail, normalizeEmail } from "@/lib/auth/users";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body || typeof body.code !== "string") return jsonError("Please enter the code from your email.", 400);

  const newEmail = normalizeEmail(body.newEmail);

  try {
    const result = await verifyOtp(newEmail, "email-change", body.code);
    if (!result.ok) return jsonError(result.error, 400);
    if (result.payload?.userId !== auth.user.id) return jsonError("This code belongs to another account.", 403);
    if (await findUserByEmail(newEmail)) return jsonError("That email is already used by another account.", 409);

    const { users } = await authDb();
    await users.updateOne({ id: auth.user.id }, { $set: { email: newEmail } });
    return NextResponse.json({ ok: true, email: newEmail });
  } catch (error) {
    console.error("email confirm failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
