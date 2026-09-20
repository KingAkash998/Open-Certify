import Link from "next/link";
import { notFound } from "next/navigation";
import { getCertificationBySlug } from "@/data";
import { AppShell } from "@/components/layout/AppShell";
import { Callout } from "@/components/learning/Callout";
import StartSign from "@/public/StartSign";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string; moduleSlug: string }>;
}) {
  const { slug, moduleSlug } = await params;
  const cert = getCertificationBySlug(slug);

  if (!cert) notFound();

  const currentModule = cert.modules?.find((m) => m.slug === moduleSlug);

  if (!currentModule) notFound();

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* Module Header */}
        <div className="space-y-3 border-b border-border pb-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-primary tracking-wider">
              Module {currentModule.order}
            </span>
            <span className="text-xs text-muted-foreground">
              {currentModule.lessons.length} Lessons • {currentModule.labsCount}{" "}
              Practice Labs
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {currentModule.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            {currentModule.description}
          </p>
        </div>

        <Callout type="info" title="Module Overview">
          Complete lessons sequentially to unlock hands-on labs and the final
          assessment for this module.
        </Callout>

        {/* Lessons List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Lessons</h2>
          <div className="space-y-3">
            {currentModule.lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="p-4  rounded-lg border border-border bg-surface flex items-center justify-between hover:border-primary/50 transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <h3 className="text-sm font-semibold">{lesson.title}</h3>
                  </div>
                  <div className="flex space-x-3 text-xs text-muted-foreground">
                    <span>Difficulty: {lesson.difficulty}</span>
                    <span>•</span>
                    <span>{lesson.durationMinutes} mins</span>
                  </div>
                </div>

                <Link
                  href={`/certifications/${cert.slug}/${currentModule.slug}/${lesson.slug}`}
                  className="px-3 py-1.5 text-xs font-medium rounded bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-0.5 min-w-min border whitespace-nowrap border-white/30">
                  <span>Start Lesson</span>
                  <StartSign className="h-3 w-3"/>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
