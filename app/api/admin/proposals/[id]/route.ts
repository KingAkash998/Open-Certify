import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { applyChange } from "@/lib/content-admin";

export const runtime = "nodejs";

type Params = Promise<{ id: string }>;

// The owner approves or rejects an admin's proposal. Approving saves it to the live course.
export async function PATCH(request: Request, { params }: { params: Params }) {
  const auth = await requireApiUser(request, ["owner"]);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const body = await readJson(request);
  const action = body?.action;
  if (action !== "approve" && action !== "reject") return jsonError("Unknown action.", 400);

  const { proposals } = await authDb();
  const proposal = await proposals.findOne({ id }, { projection: { _id: 0 } });
  if (!proposal) return jsonError("Proposal not found.", 404);
  if (proposal.status !== "pending") return jsonError("This proposal was already reviewed.", 409);

  const note = typeof body?.note === "string" ? body.note.trim().slice(0, 300) : "";

  try {
    if (action === "approve") {
      const result = await applyChange({
        kind: proposal.kind,
        action: proposal.action,
        certSlug: proposal.certSlug,
        moduleSlug: proposal.moduleSlug,
        slug: proposal.slug,
        afterSlug: proposal.afterSlug,
        payload: proposal.payload,
      });
      if (!result.ok) return jsonError(result.error, 400);
      revalidatePath("/", "layout");
    }

    await proposals.updateOne(
      { id },
      {
        $set: {
          status: action === "approve" ? "approved" : "rejected",
          reviewedBy: { id: auth.user.id, name: auth.user.name },
          reviewedAt: new Date(),
          note,
        },
      },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("proposal review failed", error);
    return jsonError("The review could not be saved right now.", 500);
  }
}

// An admin can withdraw their own pending proposal, and the owner can remove any
export async function DELETE(request: Request, { params }: { params: Params }) {
  const auth = await requireApiUser(request, ["owner", "admin"]);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const { proposals } = await authDb();
  const proposal = await proposals.findOne({ id }, { projection: { _id: 0 } });
  if (!proposal) return jsonError("Proposal not found.", 404);

  const isOwner = auth.user.role === "owner";
  if (!isOwner && (proposal.createdBy.id !== auth.user.id || proposal.status !== "pending")) {
    return jsonError("You can only withdraw your own pending proposals.", 403);
  }

  await proposals.deleteOne({ id });
  return NextResponse.json({ ok: true });
}
