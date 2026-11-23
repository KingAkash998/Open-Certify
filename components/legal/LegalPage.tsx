import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer";

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}

// Shared layout for text pages such as Privacy and Terms.
export function LegalPage({ title, updated, intro, children }: LegalPageProps) {
  return (
    <PageContainer maxWidth="md" className="py-10">
      <article className="glass-strong rounded-lg p-6 sm:p-10 space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">Last updated {updated}</p>
          <p className="text-muted-foreground">{intro}</p>
        </header>
        <div className="space-y-6 leading-relaxed">{children}</div>
      </article>
    </PageContainer>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-2 text-muted-foreground">{children}</div>
    </section>
  );
}
