"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { lessonKey, markComplete, markIncomplete, setLastVisited, useProgress } from "@/Progress/Progress";
import styles from "@/Progress/progress.module.css";

/* ------------------------------------------------------------------
   MarkCompleteButton.tsx  -  put this at the end of every lesson page.

   Example (inside your lesson page):

     <MarkCompleteButton
       certSlug={cert.slug}
       moduleSlug={mod.slug}
       lessonSlug={lesson.slug}
       nextHref={nextLessonHref}      // optional: the next lesson, or the module page
       nextLabel="Next lesson"        // optional
     />

   What it does:
   - remembers this lesson as the "last visited" one (for the dashboard)
   - "Mark complete & continue" saves the lesson as done, then goes to nextHref
   - once done, it shows a "Completed" badge with an Undo link
------------------------------------------------------------------- */

export default function MarkCompleteButton({
                                               certSlug,
                                               moduleSlug,
                                               lessonSlug,
                                               nextHref,
                                               nextLabel = "Next lesson",
                                           }: {
    certSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    nextHref?: string;
    nextLabel?: string;
}) {
    const router = useRouter();
    const key = lessonKey(certSlug, moduleSlug, lessonSlug);
    const { completed, ready } = useProgress();
    const done = key in completed;

    // opening a lesson makes it the "continue where you left off" lesson
    useEffect(() => {
        setLastVisited(certSlug, moduleSlug, lessonSlug);
    }, [certSlug, moduleSlug, lessonSlug]);

    const complete = () => {
        markComplete(key);
        if (nextHref) router.push(nextHref);
    };

    if (done) {
        return (
            <div className={`${styles.wrap} ${ready ? styles.ready : styles.notReady}`} role="status">
        <span className={styles.badge}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className={styles.tick} pathLength={1} d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
          Completed
        </span>
                {nextHref && (
                    <Link href={nextHref} className={`${styles.btn} ${styles.primary}`}>
                        {nextLabel}
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                )}
                <button type="button" className={styles.undo} onClick={() => markIncomplete(key)}>
                    Undo
                </button>
            </div>
        );
    }

    return (
        <div className={`${styles.wrap} ${ready ? styles.ready : styles.notReady}`}>
            <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={complete}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {nextHref ? "Mark complete & continue" : "Mark as complete"}
            </button>
        </div>
    );
}