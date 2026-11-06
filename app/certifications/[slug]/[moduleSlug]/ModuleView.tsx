"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import StartSign from "@/public/StartSign";
import { clearPrefix, lessonKey, toggleComplete, useProgress } from "@/Progress/Progress";
import styles from "./Module.module.css";

/* ------------------------------------------------------------------
   ModuleView.tsx
   The interactive part of the module page. It reads the learner's
   progress from lib/progress.ts and shows:
   - a progress ring and a segmented bar
   - a tick on every completed lesson (click it to mark/unmark)
   - an "Up next" lesson and a Start / Continue / Review button
   - what unlocks when every lesson is done
   - a celebration when the module is complete
------------------------------------------------------------------- */

export interface ModuleViewData {
    certSlug: string;
    certTitle: string;
    moduleSlug: string;
    moduleOrder: number | string;
    title: string;
    description: string;
    labsCount: number;
    lessons: {
        id: string;
        slug: string;
        title: string;
        difficulty: string;
        durationMinutes: number;
    }[];
    prev: { slug: string; title: string } | null;
    next: { slug: string; title: string } | null;
}

/* colors the difficulty badge (green / amber / red) when the word is recognized */
function levelClass(difficulty: string): string {
    const d = difficulty.toLowerCase();
    if (/(begin|easy|intro|basic)/.test(d)) return styles.easy;
    if (/(inter|medium|mid)/.test(d)) return styles.mid;
    if (/(adv|hard|expert)/.test(d)) return styles.hard;
    return "";
}

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

const SPARKS = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    return { x: Math.round(Math.cos(angle) * 34), y: Math.round(Math.sin(angle) * 34) };
});

export default function ModuleView({ data }: { data: ModuleViewData }) {
    const { certSlug, certTitle, moduleSlug, lessons, prev, next } = data;
    const { completed, ready } = useProgress();

    const keys = lessons.map((l) => lessonKey(certSlug, moduleSlug, l.slug));
    const doneFlags = keys.map((k) => k in completed);
    const total = lessons.length;
    const done = doneFlags.filter(Boolean).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const complete = total > 0 && done === total;
    const nextIndex = doneFlags.findIndex((flag) => !flag); // -1 when everything is done
    const totalMinutes = lessons.reduce((n, l) => n + (Number(l.durationMinutes) || 0), 0);

    const lessonHref = (slug: string) => `/certifications/${certSlug}/${moduleSlug}/${slug}`;

    // the main button: Start, Continue or Review
    const target = complete ? lessons[0] : lessons[Math.max(nextIndex, 0)];
    const ctaLabel = complete ? "Review module" : done === 0 ? "Start module" : "Continue";

    const resetModule = () => {
        if (window.confirm("Reset your progress for this module? This cannot be undone.")) {
            clearPrefix(`${certSlug}/${moduleSlug}/`);
        }
    };

    return (
        <div className={styles.page}>
            {/* ------------------------------ breadcrumbs ------------------------------ */}
            <nav aria-label="Breadcrumb">
                <ol className={styles.crumbs}>
                    <li>
                        <Link href="/certifications">All certifications</Link>
                    </li>
                    <li>
                        <Link href={`/certifications/${certSlug}`}>{certTitle}</Link>
                    </li>
                    <li aria-current="page">Module {data.moduleOrder}</li>
                </ol>
            </nav>

            {/* ------------------------------ header ------------------------------ */}
            <header className={`${styles.head} ${styles.rise}`}>
                <div>
                    <p className={styles.eyebrow}>Module {data.moduleOrder}</p>
                    <h1 className={styles.title}>{data.title}</h1>
                    <p className={styles.desc}>{data.description}</p>

                    <ul className={styles.meta}>
                        <li className={styles.pill}>
                            {total} {total === 1 ? "lesson" : "lessons"}
                        </li>
                        <li className={styles.pill}>
                            {data.labsCount} practice {Number(data.labsCount) === 1 ? "lab" : "labs"}
                        </li>
                        {totalMinutes > 0 && <li className={styles.pill}>{totalMinutes} min</li>}
                    </ul>

                    {target && (
                        <div className={`${styles.cta} ${ready ? styles.ready : styles.notReady}`}>
                            <Link href={lessonHref(target.slug)} className={`${styles.btn} ${styles.btnPrimary}`}>
                                {ctaLabel}
                                <StartSign />
                            </Link>
                        </div>
                    )}
                </div>

                <div
                    className={`${styles.ringBox} ${ready ? styles.ready : styles.notReady}`}
                    role="img"
                    aria-label={`${done} of ${total} lessons completed, ${percent} percent`}
                >
                    <svg className={styles.ring} viewBox="0 0 120 120" aria-hidden="true">
                        <circle className={styles.ringTrack} cx="60" cy="60" r={RING_R} />
                        <circle
                            className={`${styles.ringFill} ${complete ? styles.ringFillDone : ""}`}
                            cx="60"
                            cy="60"
                            r={RING_R}
                            strokeDasharray={RING_C}
                            strokeDashoffset={RING_C * (1 - percent / 100)}
                        />
                    </svg>
                    <div className={styles.ringText} aria-live="polite">
                        <span className={styles.ringNum}>{percent}%</span>
                        <span className={styles.ringSub}>
              {done}/{total} done
            </span>
                    </div>
                </div>
            </header>

            {/* one segment per lesson */}
            {total > 0 && (
                <ol className={`${styles.segments} ${styles.rise} ${styles.rise1}`} aria-hidden="true">
                    {lessons.map((l, i) => (
                        <li
                            key={l.id}
                            title={l.title}
                            className={`${styles.seg} ${doneFlags[i] ? styles.segDone : ""} ${
                                i === nextIndex ? styles.segNext : ""
                            }`}
                        />
                    ))}
                </ol>
            )}

            {/* ------------------------------ completion banner ------------------------------ */}
            {complete && (
                <section className={styles.done} role="status">
                    <svg className={styles.doneArt} viewBox="0 0 80 80" fill="none" aria-hidden="true">
                        <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="3" strokeOpacity="0.5" />
                        <circle cx="40" cy="40" r="30" fill="currentColor" fillOpacity="0.12" />
                        <path
                            className={styles.doneCheck}
                            pathLength={1}
                            d="m27 41 9 9 17-19"
                            stroke="currentColor"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        {SPARKS.map((s, i) => (
                            <circle
                                key={i}
                                className={styles.spark}
                                cx="40"
                                cy="40"
                                r="2.6"
                                fill="currentColor"
                                style={{ ["--x" as string]: `${s.x}px`, ["--y" as string]: `${s.y}px` } as CSSProperties}
                            />
                        ))}
                    </svg>
                    <div>
                        <h2 className={styles.doneTitle}>Module complete!</h2>
                        <p className={styles.doneText}>
                            You finished every lesson in this module. Great work, keep the momentum going.
                        </p>
                        {next ? (
                            <Link
                                href={`/certifications/${certSlug}/${next.slug}`}
                                className={`${styles.btn} ${styles.btnPrimary}`}
                            >
                                Next module: {next.title}
                                <StartSign />
                            </Link>
                        ) : (
                            <Link href={`/certifications/${certSlug}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                                Back to the certification
                                <StartSign />
                            </Link>
                        )}
                    </div>
                </section>
            )}

            {/* ------------------------------ how it works ------------------------------ */}
            <div className={styles.callout}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v5M12 8h.01" />
                </svg>
                <div>
                    <strong>Module Overview</strong>
                    <span>
            Complete lessons sequentially to unlock hands-on labs and the final assessment for this
            module. Tick a lesson to mark it as completed.
          </span>
                </div>
            </div>

            {/* ------------------------------ lessons ------------------------------ */}
            <div className={styles.sectionHead}>
                <h2 className={styles.h2}>Lessons</h2>
                {done > 0 && (
                    <button type="button" className={styles.linkBtn} onClick={resetModule}>
                        Reset module progress
                    </button>
                )}
            </div>

            {total === 0 ? (
                <p className={styles.empty}>Lessons for this module are coming soon.</p>
            ) : (
                <ol className={styles.lessons}>
                    {lessons.map((lesson, i) => {
                        const isDone = doneFlags[i];
                        const isNext = i === nextIndex;
                        const title = lesson.title;
                        return (
                            <li
                                key={lesson.id}
                                className={`${styles.row} ${isDone ? styles.rowDone : ""} ${isNext ? styles.rowNext : ""}`}
                            >
                                <button
                                    type="button"
                                    className={styles.check}
                                    aria-pressed={isDone}
                                    aria-label={isDone ? `Mark “${title}” as not completed` : `Mark “${title}” as completed`}
                                    onClick={() => toggleComplete(keys[i])}
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <circle className={styles.checkFill} cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="12" r="10" />
                                        <path className={styles.tick} pathLength={1} d="m7.5 12.5 3 3 6-6.5" />
                                    </svg>
                                </button>

                                <div className={styles.rowBody}>
                                    <div className={styles.rowTop}>
                                        <span className={styles.num}>{String(i + 1).padStart(2, "0")}.</span>
                                        <h3 className={styles.rowTitle}>{title}</h3>
                                        {isNext && <span className={styles.tagNext}>Up next</span>}
                                        {isDone && <span className={styles.tagDone}>Completed</span>}
                                    </div>
                                    <div className={styles.rowMeta}>
                    <span className={`${styles.level} ${levelClass(String(lesson.difficulty))}`}>
                      {String(lesson.difficulty)}
                    </span>
                                        <span>{lesson.durationMinutes} mins</span>
                                    </div>
                                </div>

                                <Link
                                    href={lessonHref(lesson.slug)}
                                    className={`${styles.btn} ${styles.btnSmall} ${isDone ? styles.btnGhost : styles.btnPrimary}`}
                                >
                                    {isDone ? "Review Lesson" : "Start Lesson"}
                                    <StartSign />
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            )}

            {/* ------------------------------ what unlocks ------------------------------ */}
            <div className={styles.sectionHead}>
                <h2 className={styles.h2}>Unlocks after the lessons</h2>
            </div>
            <ul className={styles.unlocks}>
                <li className={`${styles.unlock} ${complete ? styles.unlockOpen : ""}`}>
          <span className={styles.unlockIcon}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {complete ? (
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
              ) : (
                  <>
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </>
              )}
            </svg>
          </span>
                    <div>
                        <p className={styles.unlockTitle}>
                            Practice labs ({data.labsCount})
                        </p>
                        <p className={styles.unlockText}>
                            {complete ? "Unlocked: you completed every lesson." : "Finish every lesson to unlock."}
                        </p>
                    </div>
                </li>
                <li className={`${styles.unlock} ${complete ? styles.unlockOpen : ""}`}>
          <span className={styles.unlockIcon}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {complete ? (
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
              ) : (
                  <>
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </>
              )}
            </svg>
          </span>
                    <div>
                        <p className={styles.unlockTitle}>Module assessment</p>
                        <p className={styles.unlockText}>
                            {complete ? "Unlocked: you completed every lesson." : "Finish every lesson to unlock."}
                        </p>
                    </div>
                </li>
            </ul>

            {/* ------------------------------ previous / next module ------------------------------ */}
            {(prev || next) && (
                <nav className={styles.pager} aria-label="Module navigation">
                    {prev && (
                        <Link href={`/certifications/${certSlug}/${prev.slug}`} className={styles.pagerLink}>
                            <p className={styles.pagerLabel}>Previous module</p>
                            <p className={styles.pagerTitle}>{prev.title}</p>
                        </Link>
                    )}
                    {next && (
                        <Link
                            href={`/certifications/${certSlug}/${next.slug}`}
                            className={`${styles.pagerLink} ${styles.pagerNext}`}
                        >
                            <p className={styles.pagerLabel}>Next module</p>
                            <p className={styles.pagerTitle}>{next.title}</p>
                        </Link>
                    )}
                </nav>
            )}
        </div>
    );
}