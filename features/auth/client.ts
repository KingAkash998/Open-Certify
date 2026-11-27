"use client";

import { useSyncExternalStore } from "react";

export type Role = "owner" | "admin" | "student";

export interface ClientUser {
  id: string;
  email: string;
  name: string;
  bio: string;
  location: string;
  role: Role;
  createdAt: string;
  adminApplication: { status: "pending" | "rejected"; message: string; createdAt: string } | null;
}

// undefined means "still asking the server", null means signed out
let current: ClientUser | null | undefined;
let started = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

async function load() {
  try {
    const response = await fetch("/api/auth/me", { cache: "no-store" });
    const data = await response.json();
    current = data.user ?? null;
  } catch {
    current = null;
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started && typeof window !== "undefined") {
    started = true;
    void load();
  }
  return () => {
    listeners.delete(listener);
  };
}

export function useCurrentUser() {
  const user = useSyncExternalStore(
    subscribe,
    () => current,
    () => undefined,
  );
  return { user: user ?? null, loading: user === undefined };
}

export async function signOut() {
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } finally {
    window.location.assign("/");
  }
}

export interface JsonResult<T = Record<string, unknown>> {
  ok: boolean;
  status: number;
  data: T & { error?: string };
}

// Sends JSON to the server and always gives back a result, even when the network fails.
export async function sendJson<T = Record<string, unknown>>(
  url: string,
  body?: unknown,
  method: "POST" | "PATCH" | "DELETE" = "POST",
): Promise<JsonResult<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Could not reach the server. Check your connection." } as JsonResult<T>["data"] };
  }
}
