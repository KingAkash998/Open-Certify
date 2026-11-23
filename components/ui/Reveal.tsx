"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./reveal.module.css";

type RevealState = "visible" | "hidden" | "shown";

interface RevealProps {
  children?: ReactNode;
  delay?: number;
  className?: string;
}

// Fades its content up when it scrolls into view.
// Content that is already on screen, or visitors who prefer less motion, just see it.
// The server and the first browser render are identical, so there is no hydration error,
// and without JavaScript everything stays visible.
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("visible");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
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
