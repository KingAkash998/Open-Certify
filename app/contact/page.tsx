import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell"; // adjust if AppShell is a default export or already in layout.tsx
import ContactForm from "@/components/ui/ContactForm";
import GlobeArt from "@/components/ui/GlobeArt";
import styles from "./contact.module.css";

export const metadata: Metadata = {
    title: "Contact | OpenCertify.dev",
    description:
        "Have a question, partnership inquiry, or need support? Get in touch with the OpenCertify.dev team.",
};

/* ------------------------------------------------------------------
   EDIT YOUR REAL DETAILS HERE (the whole page reads from this)
------------------------------------------------------------------- */
const CONTACT = {
    email: "kingakash998@gmail.com",
    location: "Remote · Worldwide",
    phone: "", // add a number like "+92 300 0000000" to show a phone row
    responseTime: "within 24 hours",
};

const SOCIALS = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    },
    {
        label: "X (Twitter)",
        href: "https://x.com/",
        path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
    {
        label: "GitHub",
        href: "https://github.com/",
        path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/",
        path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    },
];

const FAQ = [
    {
        q: "How fast will I hear back?",
        a: `We aim to reply ${CONTACT.responseTime}. Messages marked “Support” are read first.`,
    },
    {
        q: "I found a mistake in a course. What should I send?",
        a: "Choose the “Support” topic and tell us the course name, the lesson or page, and what looks wrong. A screenshot link helps a lot.",
    },
    {
        q: "How do I suggest a partnership or a new course?",
        a: "Choose “Partnership” or “Feedback”, then tell us a little about you or your organization and what you have in mind.",
    },
];

/* ------------------------------ small piece ------------------------------ */
function IconBadge({ children }: { children: ReactNode }) {
    return (
        <span className={styles.badge}>
      <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
      >
        {children}
      </svg>
    </span>
    );
}

/* --------------------------------- the page --------------------------------- */
export default function ContactPage() {
    return (
        <AppShell>
            <div className={styles.page}>
                <div className={`${styles.frame} ${styles.rise}`}>
                    <div className={styles.grid}>
                        {/* ------------------------------ left card ------------------------------ */}
                        <aside className={`${styles.card} ${styles.info}`}>
                            <h1 className={styles.title}>
                                Let’s <span>Talk</span>
                            </h1>
                            <p className={styles.lead}>
                                Have a question, partnership inquiry, or need support? Our team is here to help you
                                get certified and build with confidence.
                            </p>

                            <ul className={styles.list}>
                                <li>
                                    <IconBadge>
                                        <rect x="3" y="5" width="18" height="14" rx="2" />
                                        <path d="m3 7 9 6 9-6" />
                                    </IconBadge>
                                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                                </li>

                                <li>
                                    <IconBadge>
                                        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                                        <circle cx="12" cy="10" r="2.5" />
                                    </IconBadge>
                                    <span>{CONTACT.location}</span>
                                </li>

                                {CONTACT.phone && (
                                    <li>
                                        <IconBadge>
                                            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                                        </IconBadge>
                                        <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
                                    </li>
                                )}

                                <li>
                                    <span className={styles.statusDot} aria-hidden="true" />
                                    <span className={styles.statusMuted}>Typically replies {CONTACT.responseTime}</span>
                                </li>
                            </ul>

                            <div className={styles.socials}>
                                {SOCIALS.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        title={s.label}
                                        className={styles.social}
                                    >
                                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                            <path d={s.path} />
                                        </svg>
                                    </a>
                                ))}
                            </div>

                            {/* animated globe rising from the bottom of the card */}
                            <div className={styles.globe} aria-hidden="true">
                                <GlobeArt className={styles.globeSvg} />
                            </div>
                        </aside>

                        {/* ------------------------------ right card ------------------------------ */}
                        <section className={`${styles.card} ${styles.riseLate}`}>
                            <ContactForm fallbackEmail={CONTACT.email} />
                        </section>
                    </div>
                </div>

                {/* ------------------------------ quick answers ------------------------------ */}
                <section className={styles.faq}>
                    <h2 className={styles.faqTitle}>Quick answers</h2>
                    {FAQ.map((item) => (
                        <details key={item.q} className={styles.faqItem}>
                            <summary>
                                {item.q}
                                <svg
                                    className={styles.chev}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </summary>
                            <p>{item.a}</p>
                        </details>
                    ))}
                </section>
            </div>
        </AppShell>
    );
}
