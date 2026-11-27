import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { authDb } from "@/lib/auth/db";
import type { AdminApplication, Role, UserDoc } from "@/lib/auth/db";

const COOKIE_NAME = "oc_session";
const SESSION_DAYS = 30;

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  bio: string;
  location: string;
  role: Role;
  createdAt: string;
  adminApplication: { status: AdminApplication["status"]; message: string; createdAt: string } | null;
}

export function toPublicUser(user: UserDoc): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    bio: user.bio ?? "",
    location: user.location ?? "",
    role: user.role,
    createdAt: user.createdAt.toISOString(),
    adminApplication: user.adminApplication
      ? {
          status: user.adminApplication.status,
          message: user.adminApplication.message,
          createdAt: user.adminApplication.createdAt.toISOString(),
        }
      : null,
  };
}

// Only a hash of the session token is stored, so a copy of the database cannot be used to sign in.
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const { sessions } = await authDb();

  await sessions.insertOne({
    tokenHash: hashToken(token),
    userId,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
  });

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;

  if (token) {
    const { sessions } = await authDb();
    await sessions.deleteOne({ tokenHash: hashToken(token) });
  }
  store.delete(COOKIE_NAME);
}

export async function destroyAllSessions(userId: string): Promise<void> {
  const { sessions } = await authDb();
  await sessions.deleteMany({ userId });
}

// The signed-in user for this request, or null. Asked many times in one request, it reads the database once.
export const getCurrentUser = cache(async (): Promise<PublicUser | null> => {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const { sessions, users } = await authDb();
  const session = await sessions.findOne({ tokenHash: hashToken(token) }, { projection: { _id: 0 } });
  if (!session || session.expiresAt.getTime() <= Date.now()) return null;

  const user = await users.findOne({ id: session.userId }, { projection: { _id: 0 } });
  return user ? toPublicUser(user) : null;
});
