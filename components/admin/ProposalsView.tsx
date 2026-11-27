"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import { FormMessage } from "@/components/forms/fields";

interface Proposal {
  id: string;
  kind: string;
  action: string;
  certSlug: string;
  moduleSlug: string | null;
  slug: string | null;
  payload: Record<string, unknown> | null;
  status: "pending" | "approved" | "rejected";
  createdBy: { id: string; name: string; email: string };
  createdAt: string;
  reviewedBy: { id: string; name: string } | null;
  reviewedAt: string | null;
  note: string;
}

const STATUS_VARIANT = { pending: "warning", approved: "success", rejected: "secondary" } as const;

function describe(p: Proposal) {
  const name = (p.payload?.title as string | undefined) ?? p.slug ?? "";
  const where = [p.certSlug, p.moduleSlug].filter(Boolean).join(" / ");
  return `${p.action} ${p.kind}: ${name}${where ? ` (${where})` : ""}`;
}

// The owner reviews changes sent by admins. An admin sees the state of their own changes.
export default function ProposalsView({ role }: { role: "owner" | "admin" }) {
  const [proposals, setProposals] = useState<Proposal[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/proposals", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setProposals(data.proposals);
    } catch {
      setError("The proposals could not be loaded.");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function review(id: string, action: "approve" | "reject") {
    const note = action === "reject" ? (window.prompt("Add a short note for the admin (optional):") ?? "") : "";
    setBusyId(id);
    setError("");
    const result = await sendJson(`/api/admin/proposals/${id}`, { action, note }, "PATCH");
    if (!result.ok) setError(result.data.error ?? "The review could not be saved.");
    setBusyId("");
    void load();
  }

  async function withdraw(id: string) {
    if (!window.confirm("Remove this proposal?")) return;
    setBusyId(id);
    const result = await sendJson(`/api/admin/proposals/${id}`, undefined, "DELETE");
    if (!result.ok) setError(result.data.error ?? "It could not be removed.");
    setBusyId("");
    void load();
  }

  if (!proposals) {
    return error ? <FormMessage kind="error">{error}</FormMessage> : <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  return (
    <div className="space-y-4">
      {error && <FormMessage kind="error">{error}</FormMessage>}
      {proposals.length === 0 && <p className="glass rounded-lg p-5 text-sm text-muted-foreground">No proposals yet.</p>}

      {proposals.map((p) => (
        <article key={p.id} className="glass space-y-3 rounded-lg p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-semibold capitalize">{describe(p)}</h2>
              <p className="text-xs text-muted-foreground">
                By {p.createdBy.name} ({p.createdBy.email}) · {new Date(p.createdAt).toLocaleString()}
              </p>
            </div>
            <Badge variant={STATUS_VARIANT[p.status]}>{p.status}</Badge>
          </div>

          {p.payload && (
            <details className="text-sm">
              <summary className="cursor-pointer text-primary">See the content</summary>
              <pre className="mt-2 max-h-80 overflow-auto rounded-md bg-code-background p-3 font-mono text-xs text-code-foreground">
                {JSON.stringify(p.payload, null, 2)}
              </pre>
            </details>
          )}

          {p.status !== "pending" && p.reviewedBy && (
            <p className="text-xs text-muted-foreground">
              Reviewed by {p.reviewedBy.name}
              {p.reviewedAt ? ` · ${new Date(p.reviewedAt).toLocaleString()}` : ""}
              {p.note ? ` · Note: ${p.note}` : ""}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {role === "owner" && p.status === "pending" && (
              <>
                <button type="button" disabled={busyId === p.id} onClick={() => review(p.id, "approve")} className={buttonClasses({ variant: "success", size: "sm" })}>
                  Approve and publish
                </button>
                <button type="button" disabled={busyId === p.id} onClick={() => review(p.id, "reject")} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                  Reject
                </button>
              </>
            )}
            {(role === "owner" || p.status === "pending") && (
              <button type="button" disabled={busyId === p.id} onClick={() => withdraw(p.id)} className={buttonClasses({ variant: "ghost", size: "sm", className: "text-danger" })}>
                {role === "owner" ? "Remove" : "Withdraw"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
