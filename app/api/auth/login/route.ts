import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, sameOriginOnly } from "@/lib/auth/guard";
import { DUMMY_HASH, verifyPassword } from "@/lib/auth/password";
import { createSession, toPublicUser } from "@/lib/auth/session";
import { normalizeEmail } from "@/lib/auth/users";

export const runtime = "nodejs";

const MAX_FAILED_LOGINS = 5;
const LOCK_MINUTES = 15;

export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  const body = await readJson(request);
  if (!body || typeof body.password !== "string") return jsonError("Please enter your email and password.", 400);

  const email = normalizeEmail(body.email);
  const wrong = "The email or password is not correct.";

  try {
    const { users } = await authDb();
    const user = await users.findOne({ email }, { projection: { _id: 0 } });

    if (user?.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return jsonError("Too many wrong tries. Please wait a few minutes, or reset your password.", 429);
    }

    // Always do one password check, so a missing account takes as long as a wrong password
    const valid = await verifyPassword(body.password, user?.passwordHash ?? DUMMY_HASH);

    if (!user || !valid) {
      if (user) {
        const failed = user.failedLogins + 1;
        await users.updateOne(
          { id: user.id },
          failed >= MAX_FAILED_LOGINS
            ? { $set: { failedLogins: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60 * 1000) } }
            : { $set: { failedLogins: failed } },
        );
      }
      return jsonError(wrong, 401);
    }

    await users.updateOne({ id: user.id }, { $set: { failedLogins: 0, lockedUntil: null } });
    await createSession(user.id);
    return NextResponse.json({ ok: true, user: toPublicUser(user) });
  } catch (error) {
    console.error("login failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
