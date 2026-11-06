"use client";

import React, { useEffect, useId, useState } from "react";

/* ------------------------------------------------------------------
   ToggleThemeSvgs.tsx
   - Three animated SVG icons: Sun, Moon, Midnight.
   - A ThemeToggle button that cycles light -> dark -> midnight and
     sets <html data-theme="..."> so your CSS themes really change.
   - No hydration errors: the first render is identical on the server
     and in the browser; the saved theme is loaded right after.
------------------------------------------------------------------- */

export type IconProps = React.SVGProps<SVGSVGElement> & {
    size?: number;
    title?: string;
};

/* ============================ SUN ============================ */
export const SunIcon: React.FC<IconProps> = ({
                                                 size = 24,
                                                 title = "Light theme",
                                                 ...props
                                             }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={title}
        {...props}
    >
        <title>{title}</title>
        <style>{`
      .sun-rays { transform-origin: 12px 12px; animation: sun-spin 14s linear infinite; }
      .sun-core { transform-origin: 12px 12px; animation: sun-pulse 3s ease-in-out infinite; }
      @keyframes sun-spin { to { transform: rotate(360deg); } }
      @keyframes sun-pulse { 50% { transform: scale(1.08); } }
      @media (prefers-reduced-motion: reduce) {
        .sun-rays, .sun-core { animation: none; }
      }
    `}</style>

        {/* soft glow behind the sun */}
        <circle cx="12" cy="12" r="6.5" fill="currentColor" opacity="0.15" stroke="none" />

        {/* the sun's disc */}
        <circle className="sun-core" cx="12" cy="12" r="4.2" fill="currentColor" fillOpacity="0.9" />

        {/* 8 rays: 4 long (N, E, S, W) and 4 short (diagonals) */}
        <g className="sun-rays">
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2" />
            <path d="M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" opacity="0.8" />
        </g>
    </svg>
);

/* ============================ MOON ============================ */
export const MoonIcon: React.FC<IconProps> = ({
                                                  size = 24,
                                                  title = "Dark theme",
                                                  ...props
                                              }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={title}
        {...props}
    >
        <title>{title}</title>
        <style>{`
      .moon-body { transform-origin: 12px 12px; animation: moon-rock 6s ease-in-out infinite; }
      .moon-star { animation: moon-twinkle 2.4s ease-in-out infinite; }
      .moon-star.b { animation-delay: 1.2s; }
      @keyframes moon-rock { 50% { transform: rotate(-8deg); } }
      @keyframes moon-twinkle { 0%,100% { opacity: 0.25; } 50% { opacity: 1; } }
      @media (prefers-reduced-motion: reduce) {
        .moon-body, .moon-star { animation: none; }
      }
    `}</style>

        {/* crescent moon */}
        <path
            className="moon-body"
            d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
            fill="currentColor"
            fillOpacity="0.9"
        />

        {/* two small twinkling stars */}
        <path className="moon-star" d="M17.5 3.5v3M16 5h3" strokeWidth={1.4} />
        <circle className="moon-star b" cx="20.3" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
    </svg>
);

/* ========================== MIDNIGHT ========================== */
/* A deeper "dark+" icon: full moon, layered stars, a shooting star and
   a horizon. It has its own colors, so it looks different from Moon. */
export const MidnightIcon: React.FC<IconProps> = ({
                                                      size = 24,
                                                      title = "Midnight theme",
                                                      ...props
                                                  }) => {
    // Unique ids, so the gradients never clash with another icon on the page.
    const uid = useId().replace(/:/g, "");
    const sky = `mid-sky-${uid}`;
    const moon = `mid-moon-${uid}`;
    const clip = `mid-clip-${uid}`;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            role="img"
            aria-label={title}
            {...props}
        >
            <title>{title}</title>
            <defs>
                {/* night-sky disc */}
                <radialGradient id={sky} cx="50%" cy="40%" r="70%">
                    <stop offset="0%" stopColor="#1e2a5a" />
                    <stop offset="100%" stopColor="#070b1f" />
                </radialGradient>
                {/* moon surface */}
                <linearGradient id={moon} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f4f1ff" />
                    <stop offset="100%" stopColor="#a9b4ff" />
                </linearGradient>
                <clipPath id={clip}>
                    <circle cx="12" cy="12" r="10" />
                </clipPath>
            </defs>
            <style>{`
      .mid-star { animation: mid-twinkle 3s ease-in-out infinite; }
      .mid-star.s2 { animation-delay: 0.8s; }
      .mid-star.s3 { animation-delay: 1.6s; }
      .mid-shoot { animation: mid-shoot 5s ease-in infinite; }
      @keyframes mid-twinkle { 0%,100% { opacity: 0.2; } 50% { opacity: 1; } }
      @keyframes mid-shoot {
        0%, 70% { transform: translate(6px, -6px); opacity: 0; }
        78% { opacity: 1; }
        100% { transform: translate(-6px, 6px); opacity: 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .mid-star, .mid-shoot { animation: none; }
        .mid-shoot { opacity: 0; }
      }
    `}</style>

            {/* sky disc + thin rim */}
            <circle cx="12" cy="12" r="10" fill={`url(#${sky})`} />
            <circle cx="12" cy="12" r="9.6" stroke="#6f7dff" strokeOpacity="0.5" strokeWidth="0.8" />

            <g clipPath={`url(#${clip})`}>
                {/* moon glow + moon */}
                <circle cx="14.5" cy="9.5" r="5.2" fill="#8c9bff" opacity="0.18" />
                <circle cx="14.5" cy="9.5" r="3.6" fill={`url(#${moon})`} />
                {/* craters */}
                <circle cx="13.5" cy="8.6" r="0.7" fill="#7f8be0" opacity="0.5" />
                <circle cx="15.6" cy="10.6" r="0.5" fill="#7f8be0" opacity="0.5" />

                {/* stars */}
                <circle className="mid-star" cx="6.5" cy="7" r="0.8" fill="#ffffff" />
                <circle className="mid-star s2" cx="9" cy="14.5" r="0.6" fill="#cfd6ff" />
                <circle className="mid-star s3" cx="17.5" cy="16.5" r="0.7" fill="#ffffff" />
                <circle className="mid-star s2" cx="5.5" cy="12.5" r="0.45" fill="#cfd6ff" />

                {/* shooting star */}
                <g className="mid-shoot">
                    <path d="M8 6l-3 3" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" />
                    <circle cx="8.2" cy="5.8" r="0.7" fill="#ffffff" />
                </g>

                {/* distant horizon hint */}
                <path d="M2 20c4-2.5 7-2.5 10-1s7 1.5 10-1V24H2Z" fill="#0b1030" opacity="0.9" />
            </g>
        </svg>
    );
};

/* ========================== THEME TOGGLE ========================== */
/* Click to cycle: light -> dark -> midnight -> light ...
   It updates BOTH the icon and the real page theme (data-theme). */
export type Theme = "light" | "dark" | "midnight";
const ORDER: Theme[] = ["light", "dark", "midnight"];
const STORAGE_KEY = "theme";
const BUTTON_SIZE = 30; // px

/* Your original line, wrapped in a small function. */
function applyTheme(next: Theme) {
    document.documentElement.setAttribute("data-theme", next);
    try {
        localStorage.setItem(STORAGE_KEY, next); // remember the choice
    } catch {
        /* storage can be blocked; ignore */
    }
}

/* Read the saved theme (or fall back to light). Browser only. */
function readSavedTheme(): Theme {
    try {
        const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
        if (saved && ORDER.includes(saved)) return saved;
    } catch {
        /* ignore */
    }
    return "light";
}

/* Only the button's own look. Page colors live in your CSS. */
const buttonLook: Record<Theme, { bg: string; fg: string; ring: string }> = {
    light: { bg: "#fff7e0", fg: "#e69500", ring: "#f5d27a" },
    dark: { bg: "#1b1f2a", fg: "#ffd86b", ring: "#3a4152" },
    midnight: { bg: "#070b1f", fg: "#aab4ff", ring: "#2a3470" },
};

export default function ThemeToggle() {
    /* IMPORTANT: always start with "light". The server cannot read
       localStorage, so the first browser render must match the server's.
       That is what removes the hydration error. */
    const [theme, setTheme] = useState<Theme>("light");
    const [ready, setReady] = useState(false);

    /* 1) After hydration: load the saved theme. */
    useEffect(() => {
        setTheme(readSavedTheme());
        setReady(true);
    }, []);

    /* 2) Apply the theme to the page, but only once the saved one is
          loaded (otherwise "light" would overwrite your saved choice). */
    useEffect(() => {
        if (ready) applyTheme(theme);
    }, [theme, ready]);

    const next = () => {
        const nextTheme = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
        setTheme(nextTheme);
    };

    const s = buttonLook[theme];

    return (
        <button
            type="button"
            onClick={next}
            aria-label={`Current theme: ${theme}. Click to switch.`}
            className="outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: BUTTON_SIZE,
                height: BUTTON_SIZE,
                borderRadius: "50%",
                border: `2px solid ${s.ring}`,
                background: s.bg,
                color: s.fg,
                cursor: "pointer",
                opacity: ready ? 1 : 0, // hides the default icon until the saved theme loads
                transition:
                    "background .3s, color .3s, border-color .3s, opacity .2s, transform .15s",
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.94)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
            {/* aria-hidden: the button already has its own label */}
            {theme === "light" && <SunIcon size={22} aria-hidden="true" />}
            {theme === "dark" && <MoonIcon size={22} aria-hidden="true" />}
            {theme === "midnight" && <MidnightIcon size={26} aria-hidden="true" />}
        </button>
    );
}