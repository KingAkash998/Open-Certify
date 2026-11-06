import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell"; // adjust if AppShell is a default export or already in layout.tsx
import BookArt from "@/components/ui/BookArt";
import Reveal from "@/components/ui/Reveal";
import styles from "./about.module.css";

export const metadata: Metadata = {
    title: "About | OpenCertify.dev",
    description:
        "Open Certify is a technology learning platform built around structured paths, clear explanations, practical work, and meaningful certification.",
};

/* ------------------------------------------------------------------
   ALL THE TEXT LIVES IN THESE LISTS. Edit the words here; the layout
   below does not need to change.
------------------------------------------------------------------- */

// Icons are just lists of SVG path strings.
const ICON = {
    book: ["M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5Z", "M12 6v13.5"],
    bulb: [
        "M9 18h6",
        "M10 21h4",
        "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z",
    ],
    code: ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 5-3 14"],
    sprout: ["M12 21v-9", "M12 12C12 8 9 6 5 6c0 4 2.5 6 7 6Z", "M12 14c0-3 2.5-5 7-5 0 3.5-2.5 5.5-7 5Z"],
    flag: ["M5 21V4", "M5 4h11l-2 4 2 4H5"],
    terminal: ["m4 17 6-6-6-6", "M12 19h8"],
    chip: ["M7 7h10v10H7Z", "M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"],
    cube: ["M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z", "m4 7.5 8 4.5 8-4.5", "M12 12v9"],
    monitor: ["M3 5h18v12H3Z", "M8 21h8", "M12 17v4"],
    plus: ["M12 5v14M5 12h14"],
    arrow: ["M5 12h14", "m13 6 6 6-6 6"],
};

const BELIEFS = [
    {
        icon: ICON.book,
        title: "Knowledge Should Be Accessible",
        text: "Learning technical subjects shouldn’t feel impossible. Complicated concepts can be explained through clear language, practical examples, and structured lessons.",
    },
    {
        icon: ICON.bulb,
        title: "Understanding Beats Memorization",
        text: "Real learning happens when you understand why something works, not just how to repeat it.",
    },
    {
        icon: ICON.code,
        title: "Practice Creates Progress",
        text: "Reading matters, but applying knowledge matters just as much. We connect theory with exercises, challenges, and projects.",
    },
    {
        icon: ICON.sprout,
        title: "Everyone Starts Somewhere",
        text: "Every experienced developer, engineer, or technology professional was once a beginner. We want a learning environment that respects that journey.",
    },
    {
        icon: ICON.flag,
        title: "Progress Is a Continuous Journey",
        text: "Learning doesn’t end after a course. Every new concept, challenge, and project is another chance to grow.",
    },
];

const PATHS = [
    {
        icon: ICON.terminal,
        title: "Python Programming",
        text: "From fundamental programming concepts to advanced development techniques.",
        modules: [
            "Core Python Fundamentals & Memory Model",
            "Object-Oriented Programming & Metaprogramming",
            "Advanced Data Structures & Algorithms",
            "Asynchronous & Concurrent Programming",
        ],
    },
    {
        icon: ICON.chip,
        title: "AI Engineering",
        text: "Mathematics, programming, machine learning, and artificial intelligence.",
    },
    {
        icon: ICON.cube,
        title: "Blender & 3D Development",
        text: "Understanding 3D environments, modeling, and creative development.",
    },
    {
        icon: ICON.monitor,
        title: "Computer Science",
        text: "Exploring the foundations of computing and software development.",
    },
    {
        icon: ICON.plus,
        title: "More to Come",
        text: "Expanding into additional technical disciplines as the platform grows.",
    },
];

const LOOP = [
    "Understand the concepts",
    "Read and understand code",
    "Write code independently",
    "Solve programming problems",
    "Build practical projects",
    "Test knowledge with assessments",
];

const ROADMAP = [
    "Interactive coding environments",
    "Practical challenges",
    "Assessments",
    "Project-based learning",
    "Personalized progress tracking",
    "Verifiable certifications",
];

const JOURNEY = [
    {
        tag: "The idea",
        title: "A simple question",
        text: "Open Certify started with an idea: create a place where people can learn technology in a more understandable and practical way.",
    },
    {
        tag: "The first version",
        title: "A small project grows",
        text: "What began as a small project is growing into a much larger vision.",
    },
    {
        tag: "Today",
        title: "Building the foundations",
        text: "We keep learning, improving, and experimenting. Every feature, lesson, and improvement brings us one step closer.",
        now: true,
    },
    {
        tag: "Next",
        title: "An interactive ecosystem",
        text: "Interactive practice, assessments, projects, and verifiable certifications are where we’re heading.",
        next: true,
    },
];

/* ------------------------------ small pieces ------------------------------ */
function Icon({ d }: { d: string[] }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {d.map((p) => (
                <path key={p} d={p} />
            ))}
        </svg>
    );
}

function Heading({
                     eyebrow,
                     title,
                     sub,
                     center,
                 }: {
    eyebrow: string;
    title: string;
    sub?: string;
    center?: boolean;
}) {
    return (
        <div className={center ? styles.center : undefined}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.h2}>{title}</h2>
            {sub && <p className={styles.sub}>{sub}</p>}
        </div>
    );
}

/* --------------------------------- the page --------------------------------- */
export default function AboutPage() {
    return (
        <AppShell>
            <div className={styles.page}>
                <div className={styles.wrap}>
                    {/* ------------------------------ hero ------------------------------ */}
                    <section className={styles.hero}>
                        <div className={styles.rise}>
              <span className={styles.pill}>
                <span className={styles.pillDot} aria-hidden="true" />
                About Open Certify
              </span>
                            <h1 className={styles.h1}>
                                <span>Learn.</span> <span>Build.</span> <span>Grow.</span>{" "}
                                <span className={styles.accent}>Become.</span>
                            </h1>
                            <p className={styles.lead}>
                                Open Certify is built around one simple belief: quality technical education should
                                be understandable, accessible, and practical.
                            </p>
                            <p className={styles.lead}>
                                We’re building a learning platform that helps people develop technical knowledge,
                                strengthen their problem-solving, and turn what they learn into real skills.
                            </p>
                            <div className={styles.actions}>
                                <Link href="/certifications" className={`${styles.btn} ${styles.btnPrimary}`}>
                                    Explore Certifications <Icon d={ICON.arrow} />
                                </Link>
                                <Link href="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
                                    Get in touch
                                </Link>
                            </div>
                        </div>

                        <div className={`${styles.heroArt} ${styles.riseLate}`}>
                            <BookArt className={styles.bookSvg} />
                        </div>
                    </section>

                    {/* ------------------------------ mission + vision ------------------------------ */}
                    <Reveal className={styles.section}>
                        <div className={styles.twoCol}>
                            <article className={`${styles.card} ${styles.lift}`}>
                                <p className={styles.eyebrow}>Our mission</p>
                                <h2 className={styles.h2}>Make technical education more accessible</h2>
                                <p className={styles.cardText}>
                                    Through structured learning paths, clear explanations, practical exercises, and
                                    meaningful ways to demonstrate knowledge.
                                </p>
                                <p className={styles.cardText}>
                                    We want learners to move beyond memorizing concepts and gain the confidence to
                                    understand, create, experiment, and solve real problems.
                                </p>
                            </article>

                            <article className={`${styles.card} ${styles.lift}`}>
                                <p className={styles.eyebrow}>Our vision</p>
                                <h2 className={styles.h2}>An environment for continuous learning</h2>
                                <p className={styles.cardText}>
                                    We envision a future where learning technology isn’t limited by complicated
                                    explanations, expensive barriers, or a lack of practical opportunities.
                                </p>
                                <p className={styles.cardText}>
                                    Open Certify aims to become a comprehensive learning ecosystem where people can
                                    explore different fields of technology, build practical abilities, and
                                    demonstrate what they know.
                                </p>
                            </article>
                        </div>

                        <p className={styles.quote}>
                            “We are not simply building a website. We are working toward building an environment
                            for continuous learning and growth.”
                        </p>
                    </Reveal>

                    {/* ------------------------------ beliefs ------------------------------ */}
                    <Reveal className={styles.section}>
                        <Heading
                            center
                            eyebrow="What we believe"
                            title="Five ideas behind everything we make"
                        />
                        <div className={styles.grid6}>
                            {BELIEFS.map((b, i) => (
                                <article
                                    key={b.title}
                                    className={`${styles.card} ${styles.lift} ${i >= 3 ? styles.wide : ""}`}
                                >
                  <span className={styles.num} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                                    <span className={styles.icon}>
                    <Icon d={b.icon} />
                  </span>
                                    <h3 className={styles.cardTitle}>{b.title}</h3>
                                    <p className={styles.cardText}>{b.text}</p>
                                </article>
                            ))}
                        </div>
                    </Reveal>

                    {/* ------------------------------ learning paths ------------------------------ */}
                    <Reveal className={styles.section}>
                        <Heading
                            center
                            eyebrow="What we’re building"
                            title="Structured learning paths"
                            sub="Each path is organized into courses, modules, and lessons, with a gradual progression of knowledge."
                        />
                        <div className={styles.grid3}>
                            {PATHS.map((p, i) => (
                                <article
                                    key={p.title}
                                    className={`${styles.card} ${styles.lift} ${i === 0 ? styles.spanRows : ""}`}
                                >
                  <span className={styles.icon}>
                    <Icon d={p.icon} />
                  </span>
                                    <h3 className={styles.cardTitle}>{p.title}</h3>
                                    <p className={styles.cardText}>{p.text}</p>
                                    {p.modules && (
                                        <ul className={styles.modules}>
                                            {p.modules.map((m) => (
                                                <li key={m}>{m}</li>
                                            ))}
                                        </ul>
                                    )}
                                </article>
                            ))}
                        </div>
                        <div className={styles.moreLink}>
                            <Link href="/certifications" className={`${styles.btn} ${styles.btnGhost}`}>
                                See what’s available now <Icon d={ICON.arrow} />
                            </Link>
                        </div>
                    </Reveal>

                    {/* ------------------------------ how learning works ------------------------------ */}
                    <Reveal className={styles.section}>
                        <Heading
                            center
                            eyebrow="How you learn"
                            title="Theory and practice, working together"
                            sub="Learning programming isn’t memorizing definitions. Every path is designed around these six steps."
                        />
                        <ol className={styles.loop}>
                            {LOOP.map((step, i) => (
                                <li
                                    key={step}
                                    className={styles.step}
                                    style={{ ["--i" as string]: i } as CSSProperties}
                                >
                                    <span className={styles.dot}>{i + 1}</span>
                                    <p className={styles.stepText}>{step}</p>
                                </li>
                            ))}
                        </ol>
                    </Reveal>

                    {/* ------------------------------ roadmap ------------------------------ */}
                    <Reveal className={styles.section}>
                        <Heading center eyebrow="On our roadmap" title="Where we’re heading" />
                        <div className={styles.chips}>
                            {ROADMAP.map((item) => (
                                <span key={item} className={styles.chip}>
                  {item}
                </span>
                            ))}
                        </div>
                        <p className={styles.note}>
                            These are goals we’re working toward. Not all of them are available yet.
                        </p>
                    </Reveal>

                    {/* ------------------------------ journey ------------------------------ */}
                    <Reveal className={styles.section}>
                        <Heading center eyebrow="Our journey" title="From an idea to a bigger vision" />
                        <div className={styles.timeline}>
                            {JOURNEY.map((j) => (
                                <article
                                    key={j.tag}
                                    className={`${styles.card} ${styles.lift} ${j.now ? styles.nowCard : ""}`}
                                >
                  <span className={styles.tag}>
                    <span
                        className={`${styles.tDot} ${j.next ? styles.tDotNext : ""}`}
                        aria-hidden="true"
                    />
                      {j.tag}
                  </span>
                                    <h3 className={styles.cardTitle}>{j.title}</h3>
                                    <p className={styles.cardText}>{j.text}</p>
                                </article>
                            ))}
                        </div>
                    </Reveal>

                    {/* ------------------------------ closing call to action ------------------------------ */}
                    <Reveal className={styles.section}>
                        <div className={styles.cta}>
                            <p className={styles.eyebrow}>Join the journey</p>
                            <h2 className={styles.ctaTitle}>Learn Today. Build Tomorrow.</h2>
                            <p className={styles.ctaText}>
                                Whether you’re taking your first steps into programming, exploring artificial
                                intelligence, or building advanced technical skills, your learning journey deserves
                                a place to grow. Explore new concepts. Build practical skills. Keep moving forward.
                            </p>
                            <div className={styles.ctaActions}>
                                <Link href="/certifications" className={`${styles.btn} ${styles.btnPrimary}`}>
                                    Explore Certifications <Icon d={ICON.arrow} />
                                </Link>
                                <Link href="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
                                    Contact us
                                </Link>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </AppShell>
    );
}
