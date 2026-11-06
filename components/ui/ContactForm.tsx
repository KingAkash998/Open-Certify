"use client";

import { useId, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import styles from "@/app/contact/contact.module.css";

/* ------------------------------------------------------------------
   ContactForm.tsx
   - Only 4 fields (short forms get completed more often)
   - Quick topic buttons that fill in the subject
   - Live validation with clear error messages
   - Hidden "honeypot" field that catches simple spam bots
   - Animated paper plane and an animated success check
------------------------------------------------------------------- */

type FieldName = "name" | "email" | "subject" | "message";
type Values = Record<FieldName, string> & { company: string }; // company = honeypot
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const MAX_MESSAGE = 1000;
const TOPICS = ["Support", "Partnership", "Feedback", "Other"];
const EMPTY: Values = { name: "", email: "", subject: "", message: "", company: "" };

function validate(v: Values): Errors {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
        e.email = "Please enter a valid email address.";
    if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
    if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    return e;
}

function Field({
                   id,
                   label,
                   error,
                   children,
               }: {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className={styles.field}>
            <label htmlFor={id} className={styles.label}>
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role="alert" className={styles.error}>
                    {error}
                </p>
            )}
        </div>
    );
}

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
    const uid = useId();
    const id = (name: string) => `${uid}-${name}`;

    const [values, setValues] = useState<Values>(EMPTY);
    const [errors, setErrors] = useState<Errors>({});
    const [status, setStatus] = useState<Status>("idle");

    const sending = status === "sending";

    function setField(name: keyof Values, value: string) {
        setValues((prev) => ({ ...prev, [name]: value }));
        // once a field showed an error, re-check it while the user types
        if (name !== "company" && errors[name]) {
            const next = validate({ ...values, [name]: value });
            setErrors((prev) => ({ ...prev, [name]: next[name] }));
        }
    }

    function checkField(name: FieldName) {
        setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
    }

    const onChange =
        (name: keyof Values) =>
            (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                setField(name, e.target.value);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (sending) return;

        const found = validate(values);
        setErrors(found);
        const firstBad = Object.keys(found)[0];
        if (firstBad) {
            document.getElementById(id(firstBad))?.focus();
            return;
        }

        setStatus("sending");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });
            if (!res.ok) throw new Error("Request failed");
            setStatus("success");
            setValues(EMPTY);
        } catch {
            setStatus("error");
        }
    }

    /* ----------------------------- success view ----------------------------- */
    if (status === "success") {
        return (
            <div role="status" className={styles.success}>
                <svg
                    viewBox="0 0 96 96"
                    className={`${styles.successIcon} ${styles.pop}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle className={styles.checkCircle} pathLength={1} cx="48" cy="48" r="40" />
                    <path className={styles.checkTick} pathLength={1} d="M30 49l13 13 24-27" />
                </svg>
                <h2 className={styles.successTitle}>Message sent!</h2>
                <p className={styles.successText}>
                    Thank you for reaching out. We’ll reply to your email within 24 hours. If it’s urgent,
                    write to us at <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
                </p>
                <button type="button" className={styles.again} onClick={() => setStatus("idle")}>
                    Send another message
                </button>
            </div>
        );
    }

    /* -------------------------------- form view -------------------------------- */
    return (
        <form onSubmit={handleSubmit} noValidate>
            <h2 className={styles.formTitle}>Send us a message</h2>

            <Field id={id("name")} label="Full Name" error={errors.name}>
                <input
                    id={id("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.name}
                    onChange={onChange("name")}
                    onBlur={() => checkField("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${id("name")}-error` : undefined}
                    className={`${styles.input} ${errors.name ? styles.invalid : ""}`}
                />
            </Field>

            <Field id={id("email")} label="Email Address" error={errors.email}>
                <input
                    id={id("email")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={values.email}
                    onChange={onChange("email")}
                    onBlur={() => checkField("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? `${id("email")}-error` : undefined}
                    className={`${styles.input} ${errors.email ? styles.invalid : ""}`}
                />
            </Field>

            <Field id={id("subject")} label="Subject" error={errors.subject}>
                <input
                    id={id("subject")}
                    type="text"
                    placeholder="Partnership inquiry"
                    value={values.subject}
                    onChange={onChange("subject")}
                    onBlur={() => checkField("subject")}
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? `${id("subject")}-error` : undefined}
                    className={`${styles.input} ${errors.subject ? styles.invalid : ""}`}
                />
                {/* quick topics: one tap fills the subject */}
                <div className={styles.chips} role="group" aria-label="Quick topics">
                    {TOPICS.map((topic) => {
                        const active = values.subject === topic;
                        return (
                            <button
                                key={topic}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setField("subject", topic)}
                                className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                            >
                                {topic}
                            </button>
                        );
                    })}
                </div>
            </Field>

            <Field id={id("message")} label="Message" error={errors.message}>
        <textarea
            id={id("message")}
            rows={3}
            maxLength={MAX_MESSAGE}
            placeholder="Tell us about your project, questions, or how we can help…"
            value={values.message}
            onChange={onChange("message")}
            onBlur={() => checkField("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${id("message")}-error` : undefined}
            className={`${styles.textarea} ${errors.message ? styles.invalid : ""}`}
        />
                <p className={styles.count}>
                    {values.message.length}/{MAX_MESSAGE}
                </p>
            </Field>

            {/* honeypot: hidden from people, bots fill it in */}
            <div className={styles.hp} aria-hidden="true">
                <label htmlFor={id("company")}>Company</label>
                <input
                    id={id("company")}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={onChange("company")}
                />
            </div>

            {status === "error" && (
                <p role="alert" className={styles.errorBox}>
                    Something went wrong and your message was not sent. Please try again, or email us at{" "}
                    <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
                </p>
            )}

            <button
                type="submit"
                disabled={sending}
                className={`${styles.submit} ${sending ? styles.sending : ""}`}
            >
                <svg
                    viewBox="0 0 24 24"
                    className={styles.plane}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M21 3 10 14" />
                    <path d="m21 3-7 18-4-7-7-4 18-7Z" />
                </svg>
                {sending ? "Sending…" : "Send Message"}
            </button>

            <p className={styles.note}>
                We typically respond within 24 hours. No spam, just helpful support.
            </p>
        </form>
    );
}