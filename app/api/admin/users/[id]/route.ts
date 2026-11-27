import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { findUserById } from "@/lib/auth/users";

export const runtime = "nodejs";

type Params = Promise<{ id: string }>;

const ACTIONS = ["approve-application", "reject-application", "make-admin", "make-student"];

// The owner changes a user's role. The owner account itself can never be changed here.
export async function PATCH(request: Request, { params }: { params: Params }) {
  const auth = await requireApiUser(request, ["owner"]);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const body = await readJson(request);
  const action = typeof body?.action === "string" ? body.action : "";
  if (!ACTIONS.includes(action)) return jsonError("Unknown action.", 400);

  const target = await findUserById(id);
  if (!target) return jsonError("User not found.", 404);
  if (target.role === "owner") return jsonError("The owner account cannot be changed.", 400);

  const { users } = await authDb();

  if (action === "approve-application") {
    if (target.adminApplication?.status !== "pending") return jsonError("There is no pending application.", 400);
    await users.updateOne({ id }, { $set: { role: "admin", adminApplication: null } });
  } else if (action === "reject-application") {
    if (!target.adminApplication) return jsonError("There is no application to reject.", 400);
    await users.updateOne({ id }, { $set: { "adminApplication.status": "rejected" } });
  } else if (action === "make-admin") {
    await users.updateOne({ id }, { $set: { role: "admin", adminApplication: null } });
  } else {
    await users.updateOne({ id }, { $set: { role: "student", adminApplication: null } });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request, { params }: { params: Params }) {
  const auth = await requireApiUser(request, ["owner"]);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const target = await findUserById(id);
  if (!target) return jsonError("User not found.", 404);
  if (target.role === "owner") return jsonError("The owner account cannot be deleted.", 400);

  const { users, sessions, progress } = await authDb();
  await sessions.deleteMany({ userId: id });
  await progress.deleteOne({ userId: id });
  await users.deleteOne({ id });

  return NextResponse.json({ ok: true });
}
