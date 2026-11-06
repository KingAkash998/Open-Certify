import React from "react";
import styles from "./cert.module.css";

/* ------------------------------------------------------------------
   CertBadge.tsx  -  animated certification badge (pure SVG + CSS)
   - two rings turn slowly in opposite directions
   - the shield floats and its check mark keeps drawing itself
   - small sparks twinkle around it
   Color comes from the CSS "color" of the parent (your theme's primary).
   With "reduce motion" turned on, everything stays still.
------------------------------------------------------------------- */

const SPARKS = [
    { x: 30, y: 44, delay: "0s" },
    { x: 172, y: 36, delay: "0.8s" },
    { x: 24, y: 150, delay: "1.6s" },
    { x: 180, y: 156, delay: "2.2s" },
];

export default function CertBadge({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 200 200"
            fill="none"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <circle cx="100" cy="100" r="46" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />

            <g className={styles.spinSlow}>
                <circle cx="100" cy="100" r="70" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 7" />
                <circle cx="170" cy="100" r="5" fill="currentColor" />
            </g>

            <g className={styles.spinFast}>
                <circle cx="100" cy="100" r="90" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="2 8" />
                <circle cx="100" cy="10" r="4" fill="currentColor" fillOpacity="0.8" />
            </g>

            {SPARKS.map((s) => (
                <g key={`${s.x}-${s.y}`} className={styles.twinkle} style={{ animationDelay: s.delay }}>
                    <path
                        d={`M${s.x} ${s.y - 5}v10M${s.x - 5} ${s.y}h10`}
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                </g>
            ))}

            {/* the shield */}
            <g className={styles.shieldBob}>
                <path
                    d="M100 62 72 73v18c0 19 12 32 28 40 16-8 28-21 28-40V73L100 62Z"
                    fill="currentColor"
                    fillOpacity="0.18"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
                <path
                    className={styles.checkLoop}
                    pathLength={1}
                    d="m88 96 9 9 17-19"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        </svg>
    );
}