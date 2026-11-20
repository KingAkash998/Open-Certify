"use client";

import Link from "next/link";
import { useEffect } from "react";
import { exerciseKey, lessonKey, markComplete, useProgress } from "./progress";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   LabSummary.tsx  -  the progress card at the top of the Lab page.
   When every exercise is done, the whole LESSON is marked complete
   automatically and a "Next lesson" button appears.
------------------------------------------------------------------- */

const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;

export default function LabSummary({
                                       certSlug,
                                       moduleSlug,
                                       lessonSlug,
                                       exerciseIds,
                                       nextHref,
                                       nextLabel,
                                   }: {
    certSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    exerciseIds: string[];
    nextHref: string;
    nextLabel: string;
}) {
    const { completed, ready } = useProgress();
    const total = exerciseIds.length;
    const done = exerciseIds.filter(
        (id) => exerciseKey(certSlug, moduleSlug, lessonSlug, id) in completed
    ).length;
    const allDone = total > 0 && done === total;
    const percent = total ? Math.round((done / total) * 100) : 0;

    // finishing the lab finishes the lesson
    useEffect(() => {
        if (ready && allDone) markComplete(lessonKey(certSlug, moduleSlug, lessonSlug));
    }, [ready, allDone, certSlug, moduleSlug, lessonSlug]);

    return (
        <section
            className={`${styles.summary} ${allDone ? styles.summaryDone : ""} ${
                ready ? styles.ready : styles.notReady
            }`}
            aria-live="polite"
        >
            <div className={styles.summaryRow}>
        <span>
          {done} of {total} {total === 1 ? "exercise" : "exercises"} complete
        </span>
                {allDone && (
                    <Link href={nextHref} className={`${styles.btn} ${styles.btnSuccess} ${styles.btnSmall}`}>
                        {nextLabel}
                        <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                    </Link>
                )}
            </div>
            <span className={styles.meter} aria-hidden="true">
        <span
            className={`${styles.meterFill} ${allDone ? styles.meterDone : ""}`}
            style={{ width: `${percent}%` }}
        />
      </span>
            <p className={styles.summaryNote}>
                {allDone
                    ? "Lab complete! This lesson is now marked as done."
                    : "Complete every exercise to finish this lesson."}
            </p>
        </section>
    );
}
