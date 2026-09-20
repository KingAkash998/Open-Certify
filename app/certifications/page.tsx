'use client'
import { ALL_CERTIFICATIONS } from "@/data";
import { CertificationCard } from "@/components/learning/CertificationCard";

export default function CertificationsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          All Certifications
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Explore standardized, deep-dive learning tracks designed for software
          professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_CERTIFICATIONS.map((cert) => (
          <CertificationCard key={cert.id} certification={cert} />
        ))}
      </div>
    </div>
  );
}
