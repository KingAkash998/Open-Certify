import type { Metadata } from "next";
import { getAllOutlines } from "@/lib/content";
import DashboardView from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "See your progress and continue where you left off.",
};

export default async function DashboardPage() {
  return <DashboardView certifications={await getAllOutlines()} />;
}
