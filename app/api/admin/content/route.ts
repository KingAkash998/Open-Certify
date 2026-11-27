import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authDb } from "@/lib/auth/db";
import { jsonError, readJson, requireApiUser } from "@/lib/auth/guard";
import { applyChange, readContent, validateChange, validateTarget } from "@/lib/content-admin";
import type { ContentKind, ProposalDoc } from "@/lib/auth/db";
import type { ChangeRequest } from "@/lib/content-admin";

export const runtime = "nodejs";

const KINDS: ContentKind[] = ["certification", "module", "lesson", "lab"];
const ACTIONS = ["create", "update", "delete"];

// Reads one item so it can be edited
export async function GET(request: Request) {
  const auth = await requireApiUser(request, ["owner", "admin"]);
  if (!auth.ok) return auth.response;

  const params = new URL(request.url).searchParams;
  const kind = params.get("kind") as ContentKind | null;
  const slug = params.get("slug");
  if (!kind || !KINDS.includes(kind) || !slug) return jsonError("Missing information.", 400);

  try {
    const doc = await readContent(kind, params.get("cert") ?? "", params.get("module"), slug);
    if (!doc) return jsonError("Not found.", 404);
    return NextResponse.json({ doc });
  } catch (error) {
    console.error("content read failed", error);
    return jsonError("The content could not be loaded.", 500);
  }
}

// The owner saves a change straight away. An admin's change waits as a proposal until the owner approves it.
export async function POST(request: Request) {
  const auth = await requireApiUser(request, ["owner", "admin"]);
  if (!auth.ok) return auth.response;

  const body = await readJson(request);
  if (!body) return jsonError("The request could not be read.", 400);

  const kind = body.kind as ContentKind;
  const action = body.action as string;
  if (!KINDS.includes(kind) || !ACTIONS.includes(action)) return jsonError("Unknown request.", 400);

  const text = (value: unknown) => (typeof value === "string" ? value : null);
  const change: ChangeRequest = {
    kind,
    action: action as ChangeRequest["action"],
    certSlug: text(body.certSlug) ?? "",
    moduleSlug: text(body.moduleSlug) || null,
    slug: text(body.slug) || null,
    afterSlug: body.afterSlug === undefined ? null : text(body.afterSlug),
    payload: typeof body.payload === "object" && body.payload !== null && !Array.isArray(body.payload)
      ? (body.payload as Record<string, unknown>)
      : null,
  };

  const targetError = validateTarget(change);
  if (targetError) return jsonError(targetError, 400);
  const checked = validateChange(change);
  if (!checked.ok) return jsonError(checked.error, 400);

  try {
    const { proposals } = await authDb();
    const me = { id: auth.user.id, name: auth.user.name, email: auth.user.email };
    const record: ProposalDoc = {
      id: crypto.randomUUID(),
      ...change,
      payload: change.action === "delete" ? null : checked.doc,
      status: "pending",
      createdBy: me,
      createdAt: new Date(),
      reviewedBy: null,
      reviewedAt: null,
      note: "",
    };

    if (auth.user.role === "admin") {
      await proposals.insertOne(record);
      return NextResponse.json({ ok: true, pending: true });
    }

    const result = await applyChange({ ...change, payload: record.payload });
    if (!result.ok) return jsonError(result.error, 400);

    // The owner's own changes are kept in the history too
    await proposals.insertOne({ ...record, status: "approved", reviewedBy: { id: me.id, name: me.name }, reviewedAt: new Date() });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, pending: false });
  } catch (error) {
    console.error("content change failed", error);
    return jsonError("The change could not be saved right now.", 500);
  }
}
