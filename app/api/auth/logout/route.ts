import { NextResponse } from "next/server";
import { sameOriginOnly } from "@/lib/auth/guard";
import { destroySession } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const blocked = sameOriginOnly(request);
  if (blocked) return blocked;

  await destroySession();
  return NextResponse.json({ ok: true });
}
