"use client";
import "./globals.css";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ALL_CERTIFICATIONS } from "@/data";
import { CertificationCard } from "@/components/learning/CertificationCard";
import { AppShell } from "@/components/layout/AppShell";
import { useRouter } from "next/navigation";
import BookHero from "@/components/vectors/Hero";
import { HeroBackdrop, IconCode, IconLayers, IconShield, JourneyPath, OrbitMark } from "./HomeHeart";
import styles from "./Home.module.css";

/* ------------------------------------------------------------------
   Edit the words of the "Why learn here" cards here.
------------------------------------------------------------------- */
const FEATURES = [
  {
    Icon: IconLayers,
    title: "Structured paths",
    text: "Courses, modules, and lessons organized into a proper curriculum, so you always know what comes next.",
  },
  {
    Icon: IconCode,
    title: "Learn by doing",
    text: "Clear explanations paired with real examples and hands-on practice, so concepts turn into skills.",
  },
  {
    Icon: IconShield,
    title: "Meaningful certification",
    text: "Certifications that reflect real learning, not just a file to download.",
  },
];

const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;

/* ------------------------------------------------------------------
   Reveal: fades a block up when it scrolls into view.
   Content already on screen (or with "reduce motion" on) just shows.
------------------------------------------------------------------- */
type RevealState = "visible" | "hidden" | "shown";

function Reveal({
                  children,
                  delay = 0,
                  className = "",
                }: {
  children: ReactNode;
  delay?: number; // milliseconds
  className?: string;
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
        { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClass = state === "hidden" ? styles.hidden : state === "shown" ? styles.shown : "";

  return (
      <div
          ref={ref}
          className={`${styles.reveal} ${stateClass} ${className}`}
          style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
      >
        {children}
      </div>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const handleSelect = (id: string) => {
    const certification = ALL_CERTIFICATIONS.find((cert) => cert.id === id);

    if (certification) {
      router.push(`/certifications/${certification.slug}`);
    }
  };

  return (
      <div>
        <AppShell>
          <div className={styles.mobileOnly}>
            <BookHero />
          </div>

          <div className={styles.main}>
            {/* ------------------------------ hero ------------------------------ */}
            <section className={styles.hero}>
              <HeroBackdrop className={styles.backdrop} />

              <div className={styles.heroInner}>
              <span className={`${styles.pill} ${styles.rise}`}>
                <span className={styles.pillDot} aria-hidden="true" />
                Structured Engineering Paths
              </span>

                <h1 className={`${styles.h1} ${styles.rise} ${styles.rise1}`}>
                  Master Modern Engineering. Earn{" "}
                  <span className={styles.grad}>Verified Certifications.</span>
                </h1>

                <p className={`${styles.lead} ${styles.rise} ${styles.rise2}`}>
                  Focus-driven, interactive curricula designed for long study sessions. Learn
                  computer science, AI, backend infrastructure, and systems programming.
                </p>

                <div className={`${styles.actions} ${styles.rise} ${styles.rise3}`}>
                  <Link href="/certifications" className={`${styles.btn} ${styles.btnPrimary}`}>
                    Explore Certifications
                    <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                  </Link>
                  <Link href="/dashboard" className={`${styles.btn} ${styles.btnGhost}`}>
                    Learner Dashboard
                  </Link>
                </div>
              </div>

              <div className={`${styles.journey} ${styles.rise} ${styles.rise4}`}>
                <JourneyPath variant="wide" className={styles.journeyWide} />
                <JourneyPath variant="compact" className={styles.journeyCompact} />
              </div>
            </section>

            {/* ------------------------------ why learn here ------------------------------ */}
            <Reveal className={styles.section}>
              <div className={styles.center}>
                <p className={styles.eyebrow}>Why Open Certify</p>
                <h2 className={styles.h2}>Learn Today. Build Tomorrow.</h2>
              </div>
              <div className={styles.features}>
                {FEATURES.map(({ Icon, title, text }, i) => (
                    <Reveal key={title} delay={i * 100}>
                      <article className={styles.feature}>
                        <Icon className={styles.featureIcon} />
                        <h3 className={styles.featureTitle}>{title}</h3>
                        <p className={styles.featureText}>{text}</p>
                      </article>
                    </Reveal>
                ))}
              </div>
            </Reveal>

            {/* ------------------------------ available certifications ------------------------------ */}
            <section className={styles.section}>
              <Reveal>
                <div className={styles.tracksHead}>
                  <div>
                    <h2 className={styles.h2}>Available &amp; Upcoming Tracks</h2>
                    <p className={styles.sub}>
                      Select a technical track to begin your certification journey.
                    </p>
                  </div>
                  <span className={styles.count}>
                  {ALL_CERTIFICATIONS.length} {ALL_CERTIFICATIONS.length === 1 ? "track" : "tracks"}
                </span>
                </div>
              </Reveal>

              <div className={styles.grid}>
                {ALL_CERTIFICATIONS.map((cert, i) => (
                    <Reveal key={cert.id} delay={(i % 3) * 90} className={styles.cardWrap}>
                      <CertificationCard certification={cert} onSelect={handleSelect} />
                    </Reveal>
                ))}
              </div>
            </section>

            {/* ------------------------------ closing call to action ------------------------------ */}
            <Reveal className={styles.section}>
              <div className={styles.cta}>
                <div>
                  <p className={styles.eyebrow}>Start today</p>
                  <h2 className={styles.ctaTitle}>Your learning journey deserves a place to grow.</h2>
                  <p className={styles.ctaText}>
                    Whether you’re taking your first steps into programming or building advanced
                    technical skills, pick a track and keep moving forward.
                  </p>
                  <div className={styles.ctaActions}>
                    <Link href="/certifications" className={`${styles.btn} ${styles.btnPrimary}`}>
                      Explore Certifications
                      <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                    </Link>
                    <Link href="/about" className={`${styles.btn} ${styles.btnGhost}`}>
                      About Open Certify
                    </Link>
                  </div>
                </div>
                <OrbitMark className={styles.orbit} />
              </div>
            </Reveal>
          </div>
        </AppShell>
      </div>
  );
}