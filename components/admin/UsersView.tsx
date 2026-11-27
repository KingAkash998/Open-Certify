"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import type { ClientUser } from "@/features/auth/client";
import { FormMessage } from "@/components/forms/fields";

// Only the owner sees this page: approve or reject admin applications, change roles, and delete accounts.
export default function UsersView() {
  const [users, setUsers] = useState<ClientUser[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/users", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setUsers(data.users);
    } catch {
      setError("The users could not be loaded.");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function act(id: string, action: string) {
    setBusyId(id);
    setError("");
    const result = await sendJson(`/api/admin/users/${id}`, { action }, "PATCH");
    if (!result.ok) setError(result.data.error ?? "That did not work.");
    setBusyId("");
    void load();
  }

  async function remove(user: ClientUser) {
    if (!window.confirm(`Delete the account of ${user.name} (${user.email}) and their progress? This cannot be undone.`)) return;
    setBusyId(user.id);
    const result = await sendJson(`/api/admin/users/${user.id}`, undefined, "DELETE");
    if (!result.ok) setError(result.data.error ?? "That did not work.");
    setBusyId("");
    void load();
  }

  if (!users) {
    return error ? <FormMessage kind="error">{error}</FormMessage> : <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  const applications = users.filter((u) => u.adminApplication?.status === "pending");

  return (
    <div className="space-y-6">
      {error && <FormMessage kind="error">{error}</FormMessage>}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Admin applications ({applications.length})</h2>
        {applications.length === 0 && <p className="glass rounded-lg p-4 text-sm text-muted-foreground">No applications waiting.</p>}

        {applications.map((u) => (
          <article key={u.id} className="glass space-y-3 rounded-lg p-4">
            <div>
              <p className="font-semibold">
                {u.name} <span className="text-sm font-normal text-muted-foreground">({u.email})</span>
              </p>
              <p className="mt-2 whitespace-pre-wrap rounded-md bg-surface-muted p-3 text-sm">{u.adminApplication?.message}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" disabled={busyId === u.id} onClick={() => act(u.id, "approve-application")} className={buttonClasses({ variant: "success", size: "sm" })}>
                Approve as admin
              </button>
              <button type="button" disabled={busyId === u.id} onClick={() => act(u.id, "reject-application")} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                Reject
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">All users ({users.length})</h2>
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{u.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {u.email} · joined {new Date(u.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={u.role === "student" ? "secondary" : "primary"}>{u.role}</Badge>
                {u.role === "student" && (
                  <button type="button" disabled={busyId === u.id} onClick={() => act(u.id, "make-admin")} className={buttonClasses({ variant: "secondary", size: "xs" })}>
                    Make admin
                  </button>
                )}
                {u.role === "admin" && (
                  <button type="button" disabled={busyId === u.id} onClick={() => act(u.id, "make-student")} className={buttonClasses({ variant: "secondary", size: "xs" })}>
                    Make student
                  </button>
                )}
                {u.role !== "owner" && (
                  <button type="button" disabled={busyId === u.id} onClick={() => remove(u)} className={buttonClasses({ variant: "ghost", size: "xs", className: "text-danger" })}>
                    Delete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
