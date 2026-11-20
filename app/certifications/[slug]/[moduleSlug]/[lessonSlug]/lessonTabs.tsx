"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { exerciseKey, lessonKey, setLastVisited, useProgress } from "./progress";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   LessonTabs.tsx  -  the "Theory | Lab" switch under the lesson title.
   - the active tab is highlighted
   - the Lab tab shows how many exercises are done (2/3), and a tick when all are
   - opening any lesson page remembers it as "last visited" (for the dashboard)
------------------------------------------------------------------- */

export default function LessonTabs({
                                       base,
                                       hasLab,
                                       certSlug,
                                       moduleSlug,
                                       lessonSlug,
                                       exerciseIds,
                                   }: {
    base: string;
    hasLab: boolean;
    certSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    exerciseIds: string[];
}) {
    const pathname = usePathname();
    const onLab = !!pathname && pathname.endsWith("/lab");
    const { completed, ready } = useProgress();

    useEffect(() => {
        setLastVisited(certSlug, moduleSlug, lessonSlug);
    }, [certSlug, moduleSlug, lessonSlug]);

    const lessonDone = lessonKey(certSlug, moduleSlug, lessonSlug) in completed;
    const labDone = exerciseIds.filter(
        (id) => exerciseKey(certSlug, moduleSlug, lessonSlug, id) in completed
    ).length;
    const allLabDone = hasLab && labDone === exerciseIds.length;

    return (
        <nav className={styles.tabs} aria-label="Lesson sections">
            <Link
                href={`${base}/theory`}
                className={`${styles.tab} ${!onLab ? styles.tabActive : ""}`}
                aria-current={!onLab ? "page" : undefined}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5Z" />
                    <path d="M12 6v13.5" />
                </svg>
                Theory
                {ready && lessonDone && <span className={`${styles.badge} ${styles.badgeOk}`}>Done</span>}
            </Link>

            {hasLab && (
                <Link
                    href={`${base}/lab`}
                    className={`${styles.tab} ${onLab ? styles.tabActive : ""}`}
                    aria-current={onLab ? "page" : undefined}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m4 17 6-6-6-6" />
                        <path d="M12 19h8" />
                    </svg>
                    Lab
                    {ready && (
                        <span className={`${styles.badge} ${allLabDone ? styles.badgeOk : ""}`}>
              {allLabDone ? "Done" : `${labDone}/${exerciseIds.length}`}
            </span>
                    )}
                </Link>
            )}
        </nav>
    );
}
