"use client";

import Link from "next/link";
import type { CertificationOutline } from "@/types/learning";
import { PageContainer } from "@/components/layout/PageContainer";
import { useCurrentUser } from "@/features/auth/client";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import {
  certProgress,
  computeStreak,
  lessonKey,
  moduleProgress,
  nextLesson,
  resetAllProgress,
  useProgress,
} from "@/features/progress/progress";

function Ring({ percent }: { percent: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={radius} fill="none" strokeWidth="6" className="stroke-border" />
      <circle
        cx="32"
        cy="32"
        r={radius}
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - percent / 100)}
        className="stroke-primary transition-[stroke-dashoffset] duration-700"
      />
    </svg>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="glass rounded-lg p-5 flex flex-col justify-between gap-3">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-4xl font-bold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

export default function DashboardView({ certifications }: { certifications: CertificationOutline[] }) {
  const { ready, completed, last } = useProgress();
  const { user } = useCurrentUser();

  const available = certifications.filter((cert) => cert.modules.length > 0);
  const total = available.reduce((sum, cert) => sum + certProgress(cert, completed).total, 0);
  const done = available.reduce((sum, cert) => sum + certProgress(cert, completed).done, 0);
  const streak = computeStreak(completed);

  // Which course to continue: the one opened last, otherwise the first one with lessons
  const lastCert = last ? available.find((cert) => cert.slug === last.cert) : undefined;
  const activeCert = lastCert ?? available[0];

  let continueHref = "";
  let continueTitle = "";
  let continueModuleTitle = "";
  let isStart = false;

  if (activeCert) {
    const lastModule = lastCert?.modules.find((mod) => mod.slug === last?.module);
    const lastLesson = lastModule?.lessons.find((lesson) => lesson.slug === last?.lesson);
    const lastIsDone = last ? lessonKey(last.cert, last.module, last.lesson) in completed : false;

    if (lastModule && lastLesson && !lastIsDone) {
      continueHref = `/certifications/${activeCert.slug}/${lastModule.slug}/${lastLesson.slug}`;
      continueTitle = lastLesson.title;
      continueModuleTitle = lastModule.title;
    } else {
      const next = nextLesson(activeCert, completed);
      if (next) {
        continueHref = `/certifications/${activeCert.slug}/${next.module.slug}/${next.lesson.slug}`;
        continueTitle = next.lesson.title;
        continueModuleTitle = next.module.title;
        isStart = done === 0;
      }
    }
  }

  const activeProgress = activeCert ? certProgress(activeCert, completed) : null;

  const handleReset = () => {
    if (window.confirm("This removes all lesson progress saved in this browser. Continue?")) {
      resetAllProgress();
    }
  };

  return (
    <PageContainer maxWidth="7xl" className="py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {user ? (
              "Your progress is saved to your account."
            ) : (
              <>
                Your progress is saved in this browser.{" "}
                <Link href="/login?next=/dashboard" className="text-primary underline underline-offset-4">
                  Sign in
                </Link>{" "}
                to keep it on every device.
              </>
            )}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <section className="glass rounded-lg p-6 lg:col-span-2 lg:row-span-1 flex flex-col justify-between gap-6">
          {activeCert && continueHref ? (
            <>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  {isStart ? "Start with" : "Continue where you left off"}
                </p>
                <h2 className="text-2xl font-bold leading-tight">{continueTitle}</h2>
                <p className="text-sm text-muted-foreground">
                  {activeCert.title} · {continueModuleTitle}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Ring percent={ready && activeProgress ? activeProgress.percent : 0} />
                  <p className="text-sm text-muted-foreground">
                    {ready && activeProgress
                      ? `${activeProgress.done} of ${activeProgress.total} lessons done`
                      : "Loading progress"}
                  </p>
                </div>
                <Link href={continueHref} className={buttonClasses({ variant: "primary" })}>
                  {isStart ? "Start learning" : "Continue lesson"}
                </Link>
              </div>
            </>
          ) : activeCert ? (
            <>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">{activeCert.title} is complete</h2>
                <p className="text-sm text-muted-foreground">You finished every lesson. Your certificate is ready.</p>
              </div>
              <Link
                href={`/certifications/${activeCert.slug}/certificate`}
                className={buttonClasses({ variant: "primary", className: "self-start" })}
              >
                View certificate
              </Link>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No courses are open yet. Check back soon.</p>
          )}
        </section>

        <Stat
          label="Lessons completed"
          value={ready ? `${done}/${total}` : "–"}
          note={total > 0 ? "Across all open courses" : "No lessons yet"}
        />
        <Stat
          label="Day streak"
          value={ready ? String(streak) : "–"}
          note={streak > 0 ? "Days in a row with a finished lesson" : "Finish a lesson to start a streak"}
        />
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Your certifications</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => {
            const isOpen = cert.modules.length > 0;
            const progress = certProgress(cert, completed);

            return (
              <article key={cert.id} className="glass rounded-lg p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold leading-snug">{cert.title}</h3>
                    <Badge variant={isOpen ? "primary" : "secondary"}>{cert.category}</Badge>
                  </div>
                  {isOpen && <Ring percent={ready ? progress.percent : 0} />}
                </div>

                {isOpen ? (
                  <>
                    <ul className="space-y-2">
                      {cert.modules.map((mod) => {
                        const modProgress = moduleProgress(cert.slug, mod, completed);
                        return (
                          <li key={mod.id}>
                            <Link
                              href={`/certifications/${cert.slug}/${mod.slug}`}
                              className="flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-surface-muted"
                            >
                              <span className="truncate">{mod.title}</span>
                              <span className="shrink-0 text-xs text-muted-foreground">
                                {ready ? `${modProgress.done}/${modProgress.total}` : "–"}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/certifications/${cert.slug}`} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                        View syllabus
                      </Link>
                      {ready && progress.complete && (
                        <Link
                          href={`/certifications/${cert.slug}/certificate`}
                          className={buttonClasses({ variant: "success", size: "sm" })}
                        >
                          Get certificate
                        </Link>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">Coming soon. Lessons for this course are being prepared.</p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {ready && done > 0 && (
        <p className="text-xs text-muted-foreground">
          Want to start over?{" "}
          <button type="button" onClick={handleReset} className="underline underline-offset-4 hover:text-foreground">
            Reset saved progress
          </button>
        </p>
      )}
    </PageContainer>
  );
}
