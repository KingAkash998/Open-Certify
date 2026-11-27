import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/forms/LoginForm";
import { safeNext } from "@/lib/auth/guard";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);

  let signedIn = false;
  try {
    signedIn = (await getCurrentUser()) !== null;
  } catch {
    // If the database is down the form still opens
  }
  if (signedIn) redirect(next);

  return <LoginForm next={next} />;
}
