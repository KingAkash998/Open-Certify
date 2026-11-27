import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession, destroyAllSessions } from "@/lib/auth/session";
import { findUserById, validatePassword } from "@/lib/auth/users";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body || typeof body.currentPassword !== "string") return jsonError("Please enter your current password.", 400);

  const passwordError = validatePassword(body.newPassword);
  if (passwordError) return jsonError(passwordError, 400);

  const user = await findUserById(auth.user.id);
  if (!user || !(await verifyPassword(body.currentPassword, user.passwordHash))) {
    return jsonError("Your current password is not correct.", 400);
  }

  const { users } = await authDb();
  await users.updateOne({ id: user.id }, { $set: { passwordHash: await hashPassword(body.newPassword as string) } });

  // Every other device is signed out, and this one gets a fresh session
  await destroyAllSessions(user.id);
  await createSession(user.id);

  return NextResponse.json({ ok: true });
}
