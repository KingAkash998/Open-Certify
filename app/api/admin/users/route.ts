import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { requireApiUser } from "@/lib/auth/guard";
import { toPublicUser } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireApiUser(request, ["owner"]);
  if (!auth.ok) return auth.response;

  const { users } = await authDb();
  const docs = await users.find({}, { projection: { _id: 0, passwordHash: 0 } }).sort({ createdAt: -1 }).limit(500).toArray();

  return NextResponse.json({ users: docs.map((doc) => toPublicUser(doc as never)) });
}
