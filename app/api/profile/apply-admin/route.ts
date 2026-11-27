import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";

export const runtime = "nodejs";

// A student asks to become an admin. The owner decides.
export async function POST(request: Request) {
  const auth = await requireApiUser(request, ["student"]);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (message.length < 10 || message.length > 500) {
    return jsonError("Please tell us in 10 to 500 characters why you would like to help.", 400);
  }
  if (auth.user.adminApplication?.status === "pending") {
    return jsonError("Your application is already waiting for the owner.", 409);
  }

  const { users } = await authDb();
  await users.updateOne(
    { id: auth.user.id },
    { $set: { adminApplication: { status: "pending", message, createdAt: new Date() } } },
  );

  return NextResponse.json({ ok: true });
}
