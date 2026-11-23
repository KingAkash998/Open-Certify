import type { Metadata } from "next";
import { getAllOutlines } from "@/lib/outline";
import DashboardView from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "See your progress and continue where you left off.",
};

export default function DashboardPage() {
  return <DashboardView certifications={getAllOutlines()} />;
}
