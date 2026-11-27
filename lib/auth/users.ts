import { authDb } from "@/lib/auth/db";
import type { UserDoc } from "@/lib/auth/db";

export const normalizeEmail = (email: unknown) => (typeof email === "string" ? email.trim().toLowerCase() : "");

export const isValidEmail = (email: string) => email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function validateName(name: unknown): string | null {
  if (typeof name !== "string") return "Please enter your name.";
  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 60) return "Your name must be between 2 and 60 characters.";
  return null;
}

export function validatePassword(password: unknown): string | null {
  if (typeof password !== "string") return "Please enter a password.";
  if (password.length < 8) return "Your password needs at least 8 characters.";
  if (password.length > 128) return "Your password is too long (the limit is 128 characters).";
  return null;
}

export async function findUserByEmail(email: string): Promise<UserDoc | null> {
  const { users } = await authDb();
  return users.findOne({ email }, { projection: { _id: 0 } });
}

export async function findUserById(id: string): Promise<UserDoc | null> {
  const { users } = await authDb();
  return users.findOne({ id }, { projection: { _id: 0 } });
}

// The owner is the person whose email is in OWNER_EMAIL. There is only ever one owner.
export async function roleForNewUser(email: string): Promise<"owner" | "student"> {
  const ownerEmail = normalizeEmail(process.env.OWNER_EMAIL);
  if (!ownerEmail || email !== ownerEmail) return "student";

  const { users } = await authDb();
  const existingOwner = await users.findOne({ role: "owner" }, { projection: { _id: 1 } });
  return existingOwner ? "student" : "owner";
}
