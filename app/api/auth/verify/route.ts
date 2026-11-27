import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { verifyOtp } from "@/lib/auth/otp";
import { createSession, toPublicUser } from "@/lib/auth/session";
import { findUserByEmail, normalizeEmail, roleForNewUser } from "@/lib/auth/users";
import type { UserDoc } from "@/lib/auth/db";

export const runtime = "nodejs";

// Step two of creating an account: the right code creates the account and signs the person in.
export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  if (!body || typeof body.code !== "string") return jsonError("Please enter the code from your email.", 400);

  const email = normalizeEmail(body.email);

  try {
    const result = await verifyOtp(email, "register", body.code);
    if (!result.ok) return jsonError(result.error, 400);

    const name = result.payload?.name;
    const passwordHash = result.payload?.passwordHash;
    if (!name || !passwordHash) return jsonError("Please start the sign-up again.", 400);

    if (await findUserByEmail(email)) return jsonError("An account with this email already exists.", 409);

    const user: UserDoc = {
      id: crypto.randomUUID(),
      email,
      name,
      passwordHash,
      role: await roleForNewUser(email),
      createdAt: new Date(),
      failedLogins: 0,
      lockedUntil: null,
      adminApplication: null,
    };

    const { users } = await authDb();
    await users.insertOne(user);
    await createSession(user.id);

    return NextResponse.json({ ok: true, user: toPublicUser(user) });
  } catch (error) {
    console.error("verify failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
