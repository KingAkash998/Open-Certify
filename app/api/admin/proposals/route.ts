import { NextResponse } from "next/server";
import { authDb } from "@/lib/auth/db";
import { requireApiUser } from "@/lib/auth/guard";

export const runtime = "nodejs";

// The owner sees every proposal. An admin sees only their own.
export async function GET(request: Request) {
  const auth = await requireApiUser(request, ["owner", "admin"]);
  if (!auth.ok) return auth.response;

  const { proposals } = await authDb();
  const filter = auth.user.role === "owner" ? {} : { "createdBy.id": auth.user.id };
  const docs = await proposals.find(filter, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray();

  // Pending ones first, then the newest
  docs.sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending"));

  return NextResponse.json({
    proposals: docs.map((doc) => ({
      ...doc,
      createdAt: doc.createdAt.toISOString(),
      reviewedAt: doc.reviewedAt ? doc.reviewedAt.toISOString() : null,
    })),
  });
}
