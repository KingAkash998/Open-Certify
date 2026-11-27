import { getDb } from "@/lib/mongodb";

export type Role = "owner" | "admin" | "student";
export type OtpPurpose = "register" | "reset" | "email-change";
export type ContentKind = "certification" | "module" | "lesson" | "lab";

export interface AdminApplication {
  status: "pending" | "rejected";
  message: string;
  createdAt: Date;
}

export interface UserDoc {
  id: string;
  email: string;
  name: string;
  bio?: string;
  location?: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
  failedLogins: number;
  lockedUntil: Date | null;
  adminApplication: AdminApplication | null;
}

export interface SessionDoc {
  tokenHash: string;
  userId: string;
  createdAt: Date;
  expiresAt: Date;
}

export interface OtpDoc {
  email: string;
  purpose: OtpPurpose;
  codeHash: string;
  salt: string;
  attempts: number;
  sends: number;
  payload: Record<string, string> | null;
  createdAt: Date;
  lastSentAt: Date;
  expiresAt: Date;
}

export interface ProgressDoc {
  userId: string;
  completed: Record<string, string>;
  updatedAt: Date;
}

export interface ProposalDoc {
  id: string;
  kind: ContentKind;
  action: "create" | "update" | "delete";
  certSlug: string;
  moduleSlug: string | null;
  slug: string | null;
  afterSlug: string | null;
  payload: Record<string, unknown> | null;
  status: "pending" | "approved" | "rejected";
  createdBy: { id: string; name: string; email: string };
  createdAt: Date;
  reviewedBy: { id: string; name: string } | null;
  reviewedAt: Date | null;
  note: string;
}

let setup: Promise<void> | null = null;

// The collections for accounts, with their indexes created once per server start.
// The session and code collections clean themselves up when their documents expire.
export async function authDb() {
  const db = await getDb();

  if (!setup) {
    setup = (async () => {
      await db.collection("users").createIndex({ id: 1 }, { unique: true });
      await db.collection("users").createIndex({ email: 1 }, { unique: true });
      await db.collection("sessions").createIndex({ tokenHash: 1 }, { unique: true });
      await db.collection("sessions").createIndex({ userId: 1 });
      await db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
      await db.collection("otps").createIndex({ email: 1, purpose: 1 }, { unique: true });
      await db.collection("otps").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
      await db.collection("progress").createIndex({ userId: 1 }, { unique: true });
      await db.collection("proposals").createIndex({ id: 1 }, { unique: true });
      await db.collection("proposals").createIndex({ status: 1, createdAt: -1 });
    })().catch((error) => {
      setup = null;
      throw error;
    });
  }
  await setup;

  return {
    db,
    users: db.collection<UserDoc>("users"),
    sessions: db.collection<SessionDoc>("sessions"),
    otps: db.collection<OtpDoc>("otps"),
    progress: db.collection<ProgressDoc>("progress"),
    proposals: db.collection<ProposalDoc>("proposals"),
  };
}
