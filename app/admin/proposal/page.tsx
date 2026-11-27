import type { Metadata } from "next";
import ProposalsView from "@/components/admin/ProposalsView";
import { requirePageUser } from "@/lib/auth/guard";

export const metadata: Metadata = { title: "Proposals" };

export default async function AdminProposalsPage() {
  const user = await requirePageUser(["owner", "admin"], "/admin/proposals");
  return <ProposalsView role={user.role === "owner" ? "owner" : "admin"} />;
}
