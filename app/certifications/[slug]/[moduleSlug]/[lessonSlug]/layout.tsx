import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { getLessonContext } from "@/lib/lesson";
import LessonSidebar from "@/components/lesson/LessonSidebar";
import TrackVisit from "@/components/lesson/TrackVisit";
import styles from "@/components/lesson/lesson.module.css";

export const revalidate = 60;

type Params = Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;

// Everything around a lesson or a lab: the lesson list, the title, and the previous and next buttons.
export default async function LessonLayout({ children, params }: { children: ReactNode; params: Params }) {
  const { slug, moduleSlug, lessonSlug } = await params;
  const ctx = await getLessonContext(slug, moduleSlug, lessonSlug);
  if (!ctx) notFound();

  const { cert, module: currentModule, item, prev, next, prevHref, nextHref } = ctx;
  const isLab = item.kind === "lab";

  return (
    <>
      <TrackVisit certSlug={cert.slug} moduleSlug={currentModule.slug} lessonSlug={item.slug} />

      {/* Mobile navigation drawer (small screens) */}
      <MobileNavigation
        certificationTitle={cert.title}
        certificationSlug={cert.slug}
        moduleTitle={currentModule.title}
        moduleSlug={currentModule.slug}
        lessons={currentModule.lessons}
        currentLessonSlug={item.slug}
      />

      <div className={styles.page}>
        <LessonSidebar
          certSlug={cert.slug}
          certTitle={cert.title}
          moduleSlug={currentModule.slug}
          moduleTitle={currentModule.title}
          lessons={currentModule.lessons.map((l) => ({ id: l.id, slug: l.slug, title: l.title }))}
          currentSlug={item.slug}
        />

        <div className={styles.main}>
          <header>
            <p className={styles.eyebrow}>
              {cert.category} • {currentModule.title}
            </p>
            <h1 className={styles.title}>{item.title}</h1>
            <ul className={styles.meta}>
              {isLab && <li className={styles.pill}>Mini project</li>}
              <li className={styles.pill}>Difficulty: {item.difficulty}</li>
              <li className={styles.pill}>{item.durationMinutes} mins</li>
            </ul>
            {item.overview && <p className={styles.overview}>{item.overview}</p>}
          </header>

          <div className={styles.content}>{children}</div>

          {/* previous / next */}
          <nav className={styles.pager} aria-label="Lesson navigation">
            {prev && prevHref ? (
              <Link href={prevHref} className={`${styles.btn} ${styles.btnGhost}`}>
                ← Previous
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link href={nextHref} className={`${styles.btn} ${styles.btnSuccess}`}>
                Next →
              </Link>
            ) : (
              <Link href={nextHref} className={`${styles.btn} ${styles.btnPrimary}`}>
                Back to module
              </Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
