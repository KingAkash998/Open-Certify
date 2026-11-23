import type { Metadata } from "next";
import { ALL_CERTIFICATIONS } from "@/data";
import { CertificationCard } from "@/components/learning/CertificationCard";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Explore the learning tracks and pick one to start.",
};

export default function CertificationsPage() {
  return (
    <PageContainer maxWidth="7xl" className="py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All certifications</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Deep-dive learning tracks for software professionals. Open courses can be started right away.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ALL_CERTIFICATIONS.map((cert) => (
          <CertificationCard key={cert.id} certification={cert} />
        ))}
      </div>
    </PageContainer>
  );
}
