import type { Metadata } from "next";
import ContentManager from "@/components/admin/ContentManager";
import { getAllOutlines } from "@/lib/content";
import { requirePageUser } from "@/lib/auth/guard";

export const metadata: Metadata = { title: "Content" };

export default async function AdminContentPage() {
  const user = await requirePageUser(["owner", "admin"], "/admin/content");
  return <ContentManager certifications={await getAllOutlines()} role={user.role === "owner" ? "owner" : "admin"} />;
}
