import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import type { PublicUser } from "@/lib/auth/session";
import type { Role } from "@/lib/auth/db";

export const jsonError = (error: string, status: number) => NextResponse.json({ error }, { status });

// Refuses requests that come from another website. Together with the SameSite cookie,
// this stops other sites from acting on behalf of a signed-in user.
export function sameOriginOnly(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  if (!origin) return null;

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    if (new URL(origin).host !== host) return jsonError("This request is not allowed.", 403);
  } catch {
    return jsonError("This request is not allowed.", 403);
  }
  return null;
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json();
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export type ApiAuth = { ok: true; user: PublicUser } | { ok: false; response: NextResponse };

// For API routes: the request must come from this site, from a signed-in user with an allowed role.
export async function requireApiUser(request: Request, roles?: Role[]): Promise<ApiAuth> {
  if (request.method !== "GET") {
    const blocked = sameOriginOnly(request);
    if (blocked) return { ok: false, response: blocked };
  }

  const user = await getCurrentUser();
  if (!user) return { ok: false, response: jsonError("Please sign in first.", 401) };
  if (roles && !roles.includes(user.role)) return { ok: false, response: jsonError("You do not have access to this.", 403) };

  return { ok: true, user };
}

// For pages: send people who are not allowed in to the sign-in page.
export async function requirePageUser(roles?: Role[], next = "/"): Promise<PublicUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (roles && !roles.includes(user.role)) redirect("/profile");
  return user;
}

// Only allows a return address inside this site, never another website.
export function safeNext(value: unknown, fallback = "/dashboard"): string {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : fallback;
}
