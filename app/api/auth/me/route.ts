import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";

export const runtime = "nodejs";

// Tells the page who is signed in. Never cached, because it changes when someone signs in or out.
export async function GET() {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch {
    // If the database cannot be reached the visitor simply counts as signed out
  }
  return NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
}
