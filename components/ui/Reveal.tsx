"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "@/app/about/about.module.css";

/* ------------------------------------------------------------------
   Reveal.tsx
   Wrap any content in <Reveal> and it fades up when it scrolls into view.
   - Content already on screen (or with "reduce motion" on) just shows.
   - The server and the browser render the same thing first, so there is
     no hydration error, and without JavaScript everything stays visible.
------------------------------------------------------------------- */

type State = "visible" | "hidden" | "shown";

export default function Reveal({
                                   children,
                                   delay = 0,
                                   className = "",
                               }: {
    children: ReactNode;
    delay?: number; // milliseconds
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<State>("visible");

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // already on screen? leave it visible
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
