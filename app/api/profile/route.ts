import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { verifyPassword } from "@/lib/auth/password";
import { destroySession } from "@/lib/auth/session";
import { findUserById, validateName } from "@/lib/auth/users";

export const runtime = "nodejs";

// Changes the name, the short bio, and the location
export async function PATCH(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body) return jsonError("The request could not be read.", 400);

  const nameError = validateName(body.name);
  if (nameError) return jsonError(nameError, 400);

  const bio = typeof body.bio === "string" ? body.bio.trim() : "";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  if (bio.length > 200) return jsonError("Your bio can be up to 200 characters.", 400);
  if (location.length > 60) return jsonError("Your location can be up to 60 characters.", 400);

  const { users } = await authDb();
  const name = (body.name as string).trim();
  await users.updateOne({ id: auth.user.id }, { $set: { name, bio, location } });

  return NextResponse.json({ ok: true });
}

// Deletes the account for good, after the password is entered again
export async function DELETE(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  if (auth.user.role === "owner") {
    return jsonError("The owner account cannot be deleted here, because the site would be left without an owner.", 400);
  }

  const body = await readJson(request);
  if (!body || typeof body.password !== "string" || body.confirm !== "DELETE") {
    return jsonError('Enter your password and type DELETE to confirm.', 400);
  }

  const user = await findUserById(auth.user.id);
  if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
    return jsonError("Your password is not correct.", 400);
  }

  const { users, sessions, progress } = await authDb();
  await destroySession();
  await sessions.deleteMany({ userId: user.id });
  await progress.deleteOne({ userId: user.id });
  await users.deleteOne({ id: user.id });

  return NextResponse.json({ ok: true });
}
