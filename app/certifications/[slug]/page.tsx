"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Stack } from "@/components/layout/Stack";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getCertificationBySlug } from "@/data";
import ArrowLeft from "@/components/ui/ArroLeft";
import { AppShell } from "@/components/layout/AppShell";
// import { BookOpen, Clock, Code, CheckCircle2 } from 'lucide-react';

export default function CertificationDetailPage() {
  const params = useParams();
  const certSlug = params?.slug as string;
  const cert = getCertificationBySlug(certSlug);

  if (!cert) {
    notFound();
  }

  return (
    <AppShell>
      <PageContainer>
        <Stack spacing={6}>
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors border border-white/30 w-max p-1 relative top-2 rounded">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Link>

          {/* Track Overview Header */}
          <Card>
            <Stack spacing={4}>
              <div className="flex items-center justify-between">
                <Badge variant="default">{cert.category}</Badge>
                <span className="text-xs font-mono text-muted-foreground">
                  Estimated Duration: {cert.estimatedHours} Hours
                </span>
              </div>

              <div>
                <h1 className="text-xl font-bold text-foreground">
                  {cert.title}
                </h1>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                  {cert.fullDescription}
                </p>
              </div>
            </Stack>
          </Card>

          {/* Modules List */}
          <Stack spacing={4}>
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Course Modules & Syllabus
            </h2>

            {cert.modules.map((mod, mIdx) => (
              <Card key={mod.id} className="mb-3">
                <Stack spacing={4}>
                  <div className="flex items-start justify-between border-b border-border pb-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-primary uppercase font-semibold">
                        Module {mIdx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-foreground">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {mod.description}
                      </p>
                    </div>
                    <div className="flex gap-2 font-mono text-[10px]">
                      <Badge variant="outline">{mod.labsCount} Labs</Badge>
                    </div>
                  </div>

                  {/* Lessons inside Module */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                      Lessons in this module:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {mod.lessons.map((les, lIdx) => (
                        <Link
                          key={les.id}
                          href={`/certifications/${cert.slug}/${mod.slug}/${les.slug}`}
                          className="flex items-center justify-between p-2.5 rounded bg-surface-muted/50 hover:bg-surface-muted border border-border/50 text-xs transition-colors">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-muted-foreground">
                              {String(lIdx + 1).padStart(2, "0")}.
                            </span>
                            <span className="font-medium text-foreground">
                              {les.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="outline">{les.difficulty}</Badge>
                            <span className="font-mono text-[10px] text-muted-foreground">
                              {les.durationMinutes}m
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Stack>
              </Card>
            ))}
          </Stack>
        </Stack>
      </PageContainer>
    </AppShell>
  );
}
