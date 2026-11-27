import type { Metadata } from "next";
import Link from "next/link";
import { authDb } from "@/lib/auth/db";
import { requirePageUser } from "@/lib/auth/guard";

export const metadata: Metadata = { title: "Admin" };

function Card({ title, value, note, href }: { title: string; value: number; note: string; href: string }) {
  return (
    <Link href={href} className="glass glass-hover block space-y-2 rounded-lg p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-4xl font-bold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{note}</p>
    </Link>
  );
}

export default async function AdminHome() {
  const user = await requirePageUser(["owner", "admin"], "/admin");
  const { users, proposals } = await authDb();
  const isOwner = user.role === "owner";

  const pendingProposals = await proposals.countDocuments(
    isOwner ? { status: "pending" } : { status: "pending", "createdBy.id": user.id },
  );
  const applications = isOwner ? await users.countDocuments({ "adminApplication.status": "pending" }) : 0;
  const totalUsers = isOwner ? await users.countDocuments({}) : 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          title={isOwner ? "Proposals waiting for you" : "Your proposals waiting"}
          value={pendingProposals}
          note={isOwner ? "Changes from admins to review" : "Waiting for the owner to review"}
          href="/admin/proposals"
        />
        {isOwner && (
          <>
            <Card title="Admin applications" value={applications} note="Students who asked to become admins" href="/admin/users" />
            <Card title="Users" value={totalUsers} note="Everyone with an account" href="/admin/users" />
          </>
        )}
      </div>

      <section className="glass space-y-2 rounded-lg p-5">
        <h2 className="text-lg font-semibold">How changes work</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {isOwner ? (
            <>
              <li>Your changes to certifications, modules, lessons and labs are saved to the live site straight away.</li>
              <li>Changes from admins wait in Proposals. Approve to publish them, or reject them with a note.</li>
            </>
          ) : (
            <>
              <li>You can add or change certifications, modules, lessons and labs in Content.</li>
              <li>Each change is sent to the owner as a proposal. It goes live only after the owner approves it.</li>
            </>
          )}
        </ul>
      </section>
    </div>
  );
}
