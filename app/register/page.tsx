import type { Metadata } from "next";
import { redirect } from "next/navigation";
import RegisterForm from "@/components/forms/RegisterForm";
import { safeNext } from "@/lib/auth/guard";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);

  let signedIn = false;
  try {
    signedIn = (await getCurrentUser()) !== null;
  } catch {
    // If the database is down the form still opens
  }
  if (signedIn) redirect(next);

  return <RegisterForm next={next} />;
}
