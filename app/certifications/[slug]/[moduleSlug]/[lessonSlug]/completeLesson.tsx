"use client";

import Link from "next/link";
import { lessonKey, markComplete, markIncomplete, useProgress } from "./progress";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   CompleteLesson.tsx  -  the finish button at the end of a THEORY-ONLY lesson
   (a lesson without a lab). Lessons with a lab are completed in the Lab tab.
------------------------------------------------------------------- */

const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;

export default function CompleteLesson({
                                           certSlug,
                                           moduleSlug,
                                           lessonSlug,
                                           nextHref,
                                           nextLabel,
                                       }: {
    certSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    nextHref: string;
    nextLabel: string;
}) {
    const key = lessonKey(certSlug, moduleSlug, lessonSlug);
    const { completed, ready } = useProgress();
    const done = key in completed;

    return (
        <div className={`${styles.next} ${ready ? styles.ready : styles.notReady}`}>
            <div>
                <p className={styles.nextTitle}>{done ? "Lesson complete" : "Finished reading?"}</p>
                <p className={styles.nextText}>
                    {done
                        ? "Nice work. Your progress is saved."
                        : "Mark this lesson as complete to track your progress."}
                </p>
            </div>

            <div className={styles.doneRow}>
                {done ? (
                    <>
            <span className={styles.doneBadge} role="status">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path pathLength={1} d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
              Completed
            </span>
                        <Link href={nextHref} className={`${styles.btn} ${styles.btnSuccess}`}>
                            {nextLabel}
                            <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                        </Link>
                        <button type="button" className={styles.linkBtn} onClick={() => markIncomplete(key)}>
                            Undo
                        </button>
                    </>
                ) : (
                    <Link
                        href={nextHref}
                        className={`${styles.btn} ${styles.btnPrimary}`}
                        onClick={() => markComplete(key)}
                    >
                        Mark complete &amp; continue
                        <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                    </Link>
                )}
            </div>
        </div>
    );
}
