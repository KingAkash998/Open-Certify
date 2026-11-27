import { NextResponse } from "next/server";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { canClaimCompletion, getServerProgress, recordCompletion } from "@/lib/progress-server";

export const runtime = "nodejs";

// The browser reports that a lab passed or a lesson was read. A lesson with questions is never
// credited here: only the quiz route can do that. Whatever happens, the reply is the real saved progress.
export async function POST(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body || typeof body.key !== "string") return jsonError("Missing information.", 400);

  try {
    const claim = await canClaimCompletion(body.key);
    if (claim === "unknown") return jsonError("That lesson does not exist.", 404);
    if (claim === "claimable") await recordCompletion(auth.user.id, body.key);

    return NextResponse.json({ completed: await getServerProgress(auth.user.id) });
  } catch (error) {
    console.error("progress failed", error);
    return jsonError("Your progress could not be saved right now.", 500);
  }
}
