import type { Metadata } from "next";
import ProfileView from "@/components/profile/ProfileView";
import { requirePageUser } from "@/lib/auth/guard";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requirePageUser(undefined, "/profile");
  return <ProfileView user={user} />;
}
