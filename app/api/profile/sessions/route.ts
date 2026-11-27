import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth/guard";
import { createSession, destroyAllSessions } from "@/lib/auth/session";

export const runtime = "nodejs";

// Signs the account out on every other device, and keeps this one signed in
export async function POST(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  await destroyAllSessions(auth.user.id);
  await createSession(auth.user.id);
  return NextResponse.json({ ok: true });
}
