import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth/guard";
import { getServerProgress, resetServerProgress } from "@/lib/progress-server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  return NextResponse.json(
    { completed: await getServerProgress(auth.user.id) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// A learner clears their own progress
export async function DELETE(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  await resetServerProgress(auth.user.id);
  return NextResponse.json({ completed: {} });
}
