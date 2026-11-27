import type { Metadata } from "next";
import UsersView from "@/components/admin/UsersView";
import { requirePageUser } from "@/lib/auth/guard";

export const metadata: Metadata = { title: "Users" };

export default async function AdminUsersPage() {
  await requirePageUser(["owner"], "/admin/users");
  return <UsersView />;
}
