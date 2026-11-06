"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { getCertificationBySlug } from "@/data";
import ArrowLeft from "@/components/ui/ArroLeft";
import { AppShell } from "@/components/layout/AppShell";
import CertBadge from "./certBadge";
import styles from "./cert.module.css";

type Cert = NonNullable<ReturnType<typeof getCertificationBySlug>>;

/* ------------------------------ small helpers ------------------------------ */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/* colors the difficulty badge (green / amber / red) when the word is recognized */
function levelClass(difficulty: string): string {
  const d = String(difficulty).toLowerCase();
  if (/(begin|easy|intro|basic)/.test(d)) return styles.easy;
  if (/(inter|medium|mid)/.test(d)) return styles.mid;
  if (/(adv|hard|expert)/.test(d)) return styles.hard;
  return "";
}

/* numbers count up once when the page opens (not with "reduce motion") */
function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);

  useIsoLayoutEffect(() => {
    if (!Number.isInteger(value)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const DURATION = 900;
    const start = performance.now();
    let frame = 0;
    setShown(0);
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / DURATION);
      setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{shown}</>;
}

/* fades a block up when it scrolls into view (content already on screen just shows) */
type RevealState = "visible" | "hidden" | "shown";

function Reveal({
                  children,
                  delay = 0,
                }: {
  children: ReactNode;
  delay?: number; // milliseconds
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    setState("hidden");
    const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setState("shown");
            observer.disconnect();
          }
        },
        { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClass = state === "hidden" ? styles.hidden : state === "shown" ? styles.shown : "";

  return (
      <div
          ref={ref}
          className={`${styles.reveal} ${stateClass}`}
          style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
      >
        {children}
      </div>
  );
}

/* ------------------------------ icons ------------------------------ */
const ICON = {
  clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
  ),
  layers: (
      <>
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </>
  ),
  book: (
      <>
        <path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5Z" />
        <path d="M12 6v13.5" />
      </>
  ),
  flask: (
      <>
        <path d="M9 3h6" />
        <path d="M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3" />
      </>
  ),
};

const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;

/* ------------------------------ the page content ------------------------------ */
function CertificationView({ cert }: { cert: Cert }) {
  const listRef = useRef<HTMLOListElement>(null);

  // totals are calculated from your data
  const lessonCount = cert.modules.reduce((n, m) => n + m.lessons.length, 0);
  const labCount = cert.modules.reduce((n, m) => n + (Number(m.labsCount) || 0), 0);
  const hours = Number(cert.estimatedHours);

  // the "Start learning" button goes to the first lesson that exists
  const firstModule = cert.modules.find((m) => m.lessons.length > 0);
  const firstLesson = firstModule?.lessons[0];
  const startHref =
      firstModule && firstLesson
          ? `/certifications/${cert.slug}/${firstModule.slug}/${firstLesson.slug}`
          : null;

  const setAll = (open: boolean) => {
    listRef.current?.querySelectorAll("details").forEach((d) => {
      d.open = open;
    });
  };

  const openModule = (id: string) => {
    const el = document.getElementById(id);
    if (el instanceof HTMLDetailsElement) el.open = true;
  };

  return (
      <>
        <Link href="/certifications" className={styles.back}>
          <ArrowLeft />
          All certifications
        </Link>

        {/* ------------------------------ hero ------------------------------ */}
        <header className={`${styles.hero} ${styles.rise}`}>
          <div>
            <span className={styles.category}>{cert.category}</span>
            <h1 className={styles.title}>{cert.title}</h1>
            <p className={styles.desc}>{cert.fullDescription}</p>

            <ul className={styles.chips}>
              <li className={styles.chip}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{ICON.clock}</svg>
                <b>{Number.isFinite(hours) ? <CountUp value={hours} /> : String(cert.estimatedHours)}</b>
                <span>hours estimated</span>
              </li>
              <li className={styles.chip}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{ICON.layers}</svg>
                <b><CountUp value={cert.modules.length} /></b>
                <span>{cert.modules.length === 1 ? "module" : "modules"}</span>
              </li>
              <li className={styles.chip}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{ICON.book}</svg>
                <b><CountUp value={lessonCount} /></b>
                <span>{lessonCount === 1 ? "lesson" : "lessons"}</span>
              </li>
              {labCount > 0 && (
                  <li className={styles.chip}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">{ICON.flask}</svg>
                    <b><CountUp value={labCount} /></b>
                    <span>{labCount === 1 ? "lab" : "labs"}</span>
                  </li>
              )}
            </ul>

            <div className={styles.actions}>
              {startHref && (
                  <Link href={startHref} className={`${styles.btn} ${styles.btnPrimary}`}>
                    Start learning
                    <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                  </Link>
              )}
              <a href="#syllabus" className={`${styles.btn} ${styles.btnGhost}`}>
                View syllabus
              </a>
            </div>
          </div>

          <CertBadge className={styles.badgeArt} />
        </header>

        <div className={styles.layout}>
          {/* ------------------------------ syllabus ------------------------------ */}
          <section id="syllabus" aria-labelledby="syllabus-title">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>Syllabus</p>
                <h2 id="syllabus-title" className={styles.h2}>
                  Course Modules &amp; Lessons
                </h2>
              </div>
              {cert.modules.length > 1 && (
                  <div className={styles.tools}>
                    <button type="button" className={styles.tool} onClick={() => setAll(true)}>
                      Expand all
                    </button>
                    <button type="button" className={styles.tool} onClick={() => setAll(false)}>
                      Collapse all
                    </button>
                  </div>
              )}
            </div>

            {cert.modules.length === 0 ? (
                <p className={styles.empty}>Modules for this track are coming soon.</p>
            ) : (
                <ol ref={listRef} className={styles.list}>
                  {cert.modules.map((mod, mIdx) => {
                    const minutes = mod.lessons.reduce((n, l) => n + (Number(l.durationMinutes) || 0), 0);
                    return (
                        <li key={mod.id} className={styles.item}>
                    <span className={`${styles.node} ${mIdx === 0 ? styles.nodeFirst : ""}`} aria-hidden="true">
                      {mIdx + 1}
                    </span>
                            <Link href={`/certifications/${cert.slug}/${mod.slug}`} className="active:opacity-0">
                                <Reveal delay={Math.min(mIdx, 4) * 60}>
                                    <details id={`module-${mod.id}`} className={styles.module} open={mIdx === 0}>
                                        <summary className={styles.summary}>
                                            <div>
                                                <p className={styles.moduleLabel}>Module {mIdx + 1}</p>
                                                <h3 className={styles.moduleTitle}>{mod.title}</h3>
                                                <p className={styles.moduleDesc}>{mod.description}</p>
                                                <div className={styles.meta}>
                                                    <span className={styles.pill}>{plural(mod.lessons.length, "lesson")}</span>
                                                    {Number(mod.labsCount) > 0 && (
                                                        <span className={styles.pill}>{plural(Number(mod.labsCount), "lab")}</span>
                                                    )}
                                                    {minutes > 0 && <span className={styles.pill}>{minutes} min</span>}
                                                </div>
                                            </div>
                                            <svg className={styles.chev} viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="m6 9 6 6 6-6" />
                                            </svg>
                                        </summary>

                                        <ol className={styles.lessons}>
                                            {mod.lessons.map((les, lIdx) => (
                                                <li key={les.id}>
                                                    <div
                                                        className={styles.lesson}
                                                    >
                                <span className={styles.lessonMain}>
                                  <span className={styles.lessonNum}>{String(lIdx + 1).padStart(2, "0")}</span>
                                  <span className={styles.lessonTitle}>{les.title}</span>
                                </span>
                                                        <span className={styles.lessonSide}>
                                  <span className={`${styles.level} ${levelClass(String(les.difficulty))}`}>
                                    {String(les.difficulty)}
                                  </span>
                                  <span className={styles.mins}>{les.durationMinutes}m</span>
                                  <svg className={styles.go} viewBox="0 0 24 24" aria-hidden="true">
                                    {ARROW}
                                  </svg>
                                </span>
                                                    </div>
                                                </li>
                                            ))}
                                        </ol>
                                    </details>
                                </Reveal>
                            </Link>

                        </li>
                    );
                  })}
                </ol>
            )}
          </section>

          {/* ------------------------------ side panel (desktop) ------------------------------ */}
          {cert.modules.length > 0 && (
              <aside className={styles.aside} aria-label="Course navigation">
                <p className={styles.asideTitle}>In this course</p>
                <ul className={styles.jumps}>
                  {cert.modules.map((mod, i) => (
                      <li key={mod.id}>
                        <a
                            href={`#module-${mod.id}`}
                            className={styles.jump}
                            onClick={() => openModule(`module-${mod.id}`)}
                        >
                          <span className={styles.jumpNum}>{i + 1}</span>
                          {mod.title}
                        </a>
                      </li>
                  ))}
                </ul>
                {startHref && (
                    <Link href={startHref} className={`${styles.btn} ${styles.btnPrimary} ${styles.asideCta}`}>
                      Start learning
                      <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                    </Link>
                )}
              </aside>
          )}
        </div>
      </>
  );
}

export default function CertificationDetailPage() {
  const params = useParams();
  const certSlug = params?.slug as string;
  const cert = getCertificationBySlug(certSlug);

  if (!cert) {
    notFound();
  }

  return (
      <AppShell>
        <div className={styles.page}>
          <CertificationView cert={cert} />
        </div>
      </AppShell>
  );
}