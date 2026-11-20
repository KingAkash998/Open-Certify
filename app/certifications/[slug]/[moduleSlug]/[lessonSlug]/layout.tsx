import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ProgressTracker } from "@/components/learning/ProgressTracker";
import { getLessonContext } from "./lesson";
import LessonSidebar from "./lessonSideBar";
import LessonTabs from "./lessonTabs";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   layout.tsx  -  shared by /theory and /lab

   It shows everything that stays the same while the learner switches
   tabs: the lesson list, the title, the Theory | Lab tabs, and the
   previous / next lesson buttons. The pages only render their own content.
------------------------------------------------------------------- */

type Params = Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;

export default async function LessonLayout({
                                               children,
                                               params,
                                           }: {
    children: ReactNode;
    params: Params;
}) {
    const { slug, moduleSlug, lessonSlug } = await params;
    const ctx = getLessonContext(slug, moduleSlug, lessonSlug);
    if (!ctx) notFound();

    const { cert, module: currentModule, lesson, prev, next, exercises, hasLab, base } = ctx;

    return (
        <AppShell>
            {/* Mobile navigation drawer (small screens) */}
            <MobileNavigation
                certificationTitle={cert.title}
                certificationSlug={cert.slug}
                moduleTitle={currentModule.title}
                moduleSlug={currentModule.slug}
                lessons={currentModule.lessons}
                currentLessonSlug={lesson.slug}
            />

            <ProgressTracker
                certSlug={cert.slug}
                moduleSlug={currentModule.slug}
                lessonSlug={lesson.slug}
            />

            <div className={styles.page}>
                <LessonSidebar
                    certSlug={cert.slug}
                    certTitle={cert.title}
                    moduleSlug={currentModule.slug}
                    moduleTitle={currentModule.title}
                    lessons={currentModule.lessons.map((l) => ({
                        id: String(l.id),
                        slug: l.slug,
                        title: l.title,
                    }))}
                    currentSlug={lesson.slug}
                />

                <div className={styles.main}>
                    <header>
                        <p className={styles.eyebrow}>
                            {cert.category} • {currentModule.title}
                        </p>
                        <h1 className={styles.title}>{lesson.title}</h1>
                        <ul className={styles.meta}>
                            <li className={styles.pill}>Difficulty: {String(lesson.difficulty)}</li>
                            <li className={styles.pill}>{lesson.durationMinutes} mins</li>
                        </ul>
                        {lesson.overview && <p className={styles.overview}>{lesson.overview}</p>}
                    </header>

                    <LessonTabs
                        base={base}
                        hasLab={hasLab}
                        certSlug={cert.slug}
                        moduleSlug={currentModule.slug}
                        lessonSlug={lesson.slug}
                        exerciseIds={exercises.map((e) => e.id)}
                    />

                    <div className={styles.content}>{children}</div>

                    {/* previous / next lesson */}
                    <nav className={styles.pager} aria-label="Lesson navigation">
                        {prev ? (
                            <Link
                                href={`/certifications/${cert.slug}/${currentModule.slug}/${prev.slug}`}
                                className={`${styles.btn} ${styles.btnGhost}`}
                            >
                                ← Previous Lesson
                            </Link>
                        ) : (
                            <span />
                        )}

                        {next ? (
                            <Link
                                href={`/certifications/${cert.slug}/${currentModule.slug}/${next.slug}`}
                                className={`${styles.btn} ${styles.btnSuccess}`}
                            >
                                Next Lesson →
                            </Link>
                        ) : (
                            <Link
                                href={`/certifications/${cert.slug}/${currentModule.slug}`}
                                className={`${styles.btn} ${styles.btnPrimary}`}
                            >
                                Complete Module ✓
                            </Link>
                        )}
                    </nav>
                </div>
            </div>
        </AppShell>
    );
}
