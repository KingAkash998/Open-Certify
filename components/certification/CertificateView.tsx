/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CertificationOutline } from "@/types/learning";
import { PageContainer } from "@/components/layout/PageContainer";
import { buttonClasses } from "@/components/ui/Button";
import { certProgress, lessonKey, nextLesson, useProgress } from "@/features/progress/progress";
import styles from "./certificate.module.css";

const NAME_KEY = "oc-learner-name";

export default function CertificateView({ cert }: { cert: CertificationOutline }) {
  const { ready, completed } = useProgress();
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      setName(localStorage.getItem(NAME_KEY) ?? "");
    } catch {
      // storage can be blocked, the name just will not be remembered
    }
  }, []);

  const handleName = (value: string) => {
    setName(value);
    try {
      localStorage.setItem(NAME_KEY, value);
    } catch {
      // storage can be blocked, the name just will not be remembered
    }
  };

  const progress = certProgress(cert, completed);

  // The certificate carries the day the last lesson was finished
  let finishedAt: Date | null = null;
  if (progress.complete) {
    for (const mod of cert.modules) {
      for (const lesson of mod.lessons) {
        const iso = completed[lessonKey(cert.slug, mod.slug, lesson.slug)];
        const date = iso ? new Date(iso) : null;
        if (date && (!finishedAt || date > finishedAt)) finishedAt = date;
      }
    }
  }

  const next = nextLesson(cert, completed);
  const finishedText = finishedAt
    ? finishedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "";

  return (
    <PageContainer maxWidth="lg" className="py-10 space-y-6">
      <div className="space-y-1">
        <Link href={`/certifications/${cert.slug}`} className="text-sm text-muted-foreground hover:text-foreground">
          ← {cert.title}
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Your certificate</h1>
      </div>

      {!ready ? (
        <p className="text-sm text-muted-foreground">Checking your progress…</p>
      ) : !progress.complete ? (
        <section className={`glass rounded-lg p-6 ${styles.locked}`}>
          <h2 className="text-xl font-semibold">Finish every lesson to unlock it</h2>
          <p className="text-sm text-muted-foreground">
            You have completed {progress.done} of {progress.total} lessons in {cert.title}.
          </p>
          <div className={styles.bar} role="progressbar" aria-valuenow={progress.percent} aria-valuemin={0} aria-valuemax={100}>
            <div className={styles.barFill} style={{ width: `${progress.percent}%` }} />
          </div>
          {next && (
            <Link
              href={`/certifications/${cert.slug}/${next.module.slug}/${next.lesson.slug}`}
              className={buttonClasses({ variant: "primary" })}
            >
              {progress.done === 0 ? "Start learning" : "Continue with " + next.lesson.title}
            </Link>
          )}
        </section>
      ) : (
        <div className={styles.wrap}>
          <div className={`glass rounded-lg p-4 ${styles.controls}`}>
            <div className={styles.field}>
              <label htmlFor="certificate-name">Name on the certificate</label>
              <input
                id="certificate-name"
                value={name}
                onChange={(event) => handleName(event.target.value)}
                placeholder="Your full name"
                maxLength={80}
                autoComplete="name"
              />
            </div>
            <button type="button" onClick={() => window.print()} className={buttonClasses({ variant: "primary" })}>
              Print or save as PDF
            </button>
          </div>

          <section className={styles.paper} aria-label="Certificate of completion">
            <p className={styles.issuer}>Open Certify</p>
            <h2 className={styles.title}>Certificate of completion</h2>
            <p className={styles.line}>This certifies that</p>
            <p className={`${styles.name} ${name.trim() ? "" : styles.namePlaceholder}`}>
              {name.trim() || "Your name"}
            </p>
            <p className={styles.line}>has completed every lesson in</p>
            <p className={styles.course}>{cert.title}</p>
            <ul className={styles.facts}>
              <li>{progress.total} lessons</li>
              <li>{cert.modules.length} modules</li>
              <li>Completed on {finishedText}</li>
            </ul>
          </section>

          <p className="text-xs text-muted-foreground">
            This certificate shows that you finished the Open Certify lessons. Online verification is not available yet.
          </p>
        </div>
      )}
    </PageContainer>
  );
}
