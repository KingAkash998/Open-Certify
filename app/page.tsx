"use client";
import "./globals.css";
import Link from "next/link";
import { ALL_CERTIFICATIONS } from "../data/index";
import { CertificationCard } from "../components/learning/CertificationCard";
import { AppShell } from "@/components/layout/AppShell";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const handleSelect = (id: string) => {
    const certification = ALL_CERTIFICATIONS.find((cert) => cert.id === id);

    if (certification) {
      router.push(`/certifications/${certification.slug}`);
    }
  };
  return (
    <AppShell>
      <div className="space-y-16 py-12 px-6 max-w-6xl mx-auto">
        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10">
            Structured Engineering Paths
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Master Modern Engineering. Earn Verified Certifications.
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Focus-driven, interactive curricula designed for long study
            sessions. Learn computer science, AI, backend infrastructure, and
            systems programming.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <Link
              href="/certifications"
              className="px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
              Explore Certifications
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-md bg-surface-muted border border-border text-foreground font-medium text-sm hover:bg-muted transition-colors">
              Learner Dashboard
            </Link>
          </div>
        </section>

        {/* Available Certifications Grid */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Available & Upcoming Tracks
            </h2>
            <p className="text-sm text-muted-foreground">
              Select a technical track to begin your certification journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_CERTIFICATIONS.map((cert) => (
              <CertificationCard
                key={cert.id}
                certification={cert}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
