"use client";

import Link from "next/link";
import { lessonKey, useProgress } from "./progress";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   LessonSidebar.tsx  -  the list of lessons in this module (desktop).
   Completed lessons get a green tick, and a thin bar shows module progress.
------------------------------------------------------------------- */

export default function LessonSidebar({
                                          certSlug,
                                          certTitle,
                                          moduleSlug,
                                          moduleTitle,
                                          lessons,
                                          currentSlug,
                                      }: {
    certSlug: string;
    certTitle: string;
    moduleSlug: string;
    moduleTitle: string;
    lessons: { id: string; slug: string; title: string }[];
    currentSlug: string;
}) {
    const { completed } = useProgress();
    const done = lessons.filter((l) => lessonKey(certSlug, moduleSlug, l.slug) in completed).length;
    const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;

    return (
        <aside className={styles.side} aria-label="Lessons in this module">
            <div className={styles.sideHead}>
                <p className={styles.sideCert}>{certTitle}</p>
                <p className={styles.sideModule}>{moduleTitle}</p>
                <span className={styles.sideBar} aria-hidden="true">
          <span className={styles.sideBarFill} style={{ width: `${percent}%` }} />
        </span>
            </div>

            <ol className={styles.sideNav}>
                {lessons.map((lesson) => {
                    const active = lesson.slug === currentSlug;
                    const isDone = lessonKey(certSlug, moduleSlug, lesson.slug) in completed;
                    return (
                        <li key={lesson.id}>
                            <Link
                                href={`/certifications/${certSlug}/${moduleSlug}/${lesson.slug}`}
                                className={`${styles.sideLink} ${active ? styles.sideActive : ""} ${
                                    isDone ? styles.sideDone : ""
                                }`}
                                aria-current={active ? "page" : undefined}
                            >
                <span className={styles.sideMark} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path pathLength={1} d="m6 12.5 4 4 8-9" />
                  </svg>
                </span>
                                <span>
                  {lesson.title}
                                    {isDone && <span className={styles.srOnly}> (completed)</span>}
                </span>
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </aside>
    );
}
