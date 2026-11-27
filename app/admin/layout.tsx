import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import AdminNav from "@/components/admin/AdminNav";
import { requirePageUser } from "@/lib/auth/guard";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requirePageUser(["owner", "admin"], "/admin");
  const role = user.role === "owner" ? "owner" : "admin";

  return (
    <PageContainer maxWidth="7xl" className="space-y-6 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">{role === "owner" ? "Owner panel" : "Admin panel"}</h1>
        <AdminNav role={role} />
      </header>
      {children}
    </PageContainer>
  );
}
