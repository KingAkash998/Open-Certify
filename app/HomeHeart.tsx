import React from "react";
import styles from "./Home.module.css";

/* ------------------------------------------------------------------
   HomeArt.tsx  -  the animated SVGs used on the homepage.
   Pure SVG + CSS. The colors come from the CSS "color" of the parent,
   so they follow your theme. With "reduce motion" turned on, they
   all stay still.
------------------------------------------------------------------- */

/* ===================== 1. hero backdrop: circuit lines + floating code ===================== */
const CIRCUITS = [
    { d: "M0 100 H190 L240 150 H430", end: [430, 150], delay: "0s" },
    { d: "M1200 80 H1010 L960 130 H800", end: [800, 130], delay: "1.2s" },
    { d: "M0 340 H150 L200 290 H380", end: [380, 290], delay: "2.4s" },
    { d: "M1200 350 H1050 L1000 300 H860", end: [860, 300], delay: "3.6s" },
];

const GLYPHS = [
    { t: "</>", x: 110, y: 235, size: 30, delay: "0s" },
    { t: "{ }", x: 1090, y: 225, size: 28, delay: "1.4s" },
    { t: "01", x: 300, y: 64, size: 24, delay: "2.6s" },
    { t: "λ", x: 880, y: 56, size: 30, delay: "0.8s" },
    { t: "#", x: 190, y: 410, size: 26, delay: "2s" },
    { t: "()", x: 1010, y: 412, size: 26, delay: "3.2s" },
];

export function HeroBackdrop({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 1200 440"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            {/* faint circuit lines */}
            <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" strokeLinejoin="round">
                {CIRCUITS.map((c) => (
                    <path key={c.d} d={c.d} />
                ))}
            </g>

            {/* a bright pulse travels along every line */}
            <g className={styles.motionOnly} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                {CIRCUITS.map((c) => (
                    <path
                        key={`p-${c.d}`}
                        className={styles.pulse}
                        d={c.d}
                        pathLength={100}
                        strokeDasharray="7 93"
                        style={{ animationDelay: c.delay }}
                    />
                ))}
            </g>

            {/* nodes at the end of each line */}
            <g fill="currentColor">
                {CIRCUITS.map((c) => (
                    <circle key={`n-${c.d}`} cx={c.end[0]} cy={c.end[1]} r="4" fillOpacity="0.7" />
                ))}
            </g>

            {/* floating code symbols */}
            <g
                fill="currentColor"
                fillOpacity="0.28"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                fontWeight="700"
            >
                {GLYPHS.map((g) => (
                    <text
                        key={g.t}
                        className={styles.glyph}
                        x={g.x}
                        y={g.y}
                        fontSize={g.size}
                        textAnchor="middle"
                        style={{ animationDelay: g.delay }}
                    >
                        {g.t}
                    </text>
                ))}
            </g>
        </svg>
    );
}

/* ===================== 2. the learning journey: Learn -> Build -> Certify ===================== */
const ICON_BOOK = ["M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5Z", "M12 6v13.5"];
const ICON_CODE = ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 5-3 14"];
const SHIELD = "M12 3 5 6v5c0 5 3.2 8.4 7 10 3.8-1.6 7-5 7-10V6l-7-3Z";

type Variant = "wide" | "compact";

const LAYOUT: Record<
    Variant,
    { viewBox: string; r: number; nodes: { x: number; y: number }[]; captions: boolean }
> = {
    wide: {
        viewBox: "0 0 860 160",
        r: 26,
        nodes: [
            { x: 110, y: 82 },
            { x: 430, y: 50 },
            { x: 750, y: 82 },
        ],
        captions: true,
    },
    compact: {
        viewBox: "0 0 360 150",
        r: 24,
        nodes: [
            { x: 58, y: 80 },
            { x: 180, y: 50 },
            { x: 302, y: 80 },
        ],
        captions: false,
    },
};

const STEPS = [
    { label: "Learn", caption: "Clear concepts" },
    { label: "Build", caption: "Real practice" },
    { label: "Certify", caption: "Proof of skill" },
];

export function JourneyPath({ variant, className }: { variant: Variant; className?: string }) {
    const { viewBox, r, nodes, captions } = LAYOUT[variant];
    const [a, b, c] = nodes;
    const m1 = (a.x + b.x) / 2;
    const m2 = (b.x + c.x) / 2;
    const d = `M${a.x} ${a.y} C ${m1} ${a.y} ${m1} ${b.y} ${b.x} ${b.y} C ${m2} ${b.y} ${m2} ${c.y} ${c.x} ${c.y}`;

    return (
        <svg
            viewBox={viewBox}
            fill="none"
            className={className}
            role="img"
            aria-label="Learn, then build, then get certified"
        >
            {/* the path: a soft base line + dashes that flow along it */}
            <path d={d} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round" />
            <path
                className={styles.flow}
                d={d}
                stroke="currentColor"
                strokeOpacity="0.75"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 8"
            />

            {/* a glowing dot travels from Learn to Certify */}
            <g className={styles.motionOnly}>
                <circle r="9" fill="currentColor" fillOpacity="0.22">
                    <animateMotion dur="7s" repeatCount="indefinite" path={d} />
                </circle>
                <circle r="4.5" fill="currentColor">
                    <animateMotion dur="7s" repeatCount="indefinite" path={d} />
                </circle>
            </g>

            {nodes.map((n, i) => (
                <g key={STEPS[i].label}>
                    <circle
                        className={styles.nodeRing}
                        cx={n.x}
                        cy={n.y}
                        r={r}
                        stroke="currentColor"
                        strokeWidth="2"
                        style={{ animationDelay: `${[0, 3.5, 6.8][i]}s` }}
                    />
                    <circle className={styles.svgNode} cx={n.x} cy={n.y} r={r} stroke="currentColor" strokeWidth="2" />

                    {/* icon inside the node (24 x 24 icon centered on the node) */}
                    <g
                        transform={`translate(${n.x - 12} ${n.y - 12})`}
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {i === 0 && ICON_BOOK.map((p) => <path key={p} d={p} />)}
                        {i === 1 && ICON_CODE.map((p) => <path key={p} d={p} />)}
                        {i === 2 && (
                            <>
                                <path d={SHIELD} />
                                <path className={styles.checkLoop} pathLength={1} d="m9 12 2 2 4-4" />
                            </>
                        )}
                    </g>

                    <text className={styles.svgLabel} x={n.x} y={n.y + r + 24}>
                        {STEPS[i].label}
                    </text>
                    {captions && (
                        <text className={styles.svgDim} x={n.x} y={n.y + r + 42}>
                            {STEPS[i].caption}
                        </text>
                    )}
                </g>
            ))}
        </svg>
    );
}

/* ===================== 3. feature icons (48 x 48) ===================== */
const ICON_PROPS = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
};

/* three layers that drift apart and back together */
export function IconLayers({ className }: { className?: string }) {
    return (
        <svg {...ICON_PROPS} className={className}>
            <g className={styles.layerBottom}>
                <path d="M8 35 24 43 40 35" strokeOpacity="0.45" />
            </g>
            <path d="M8 28 24 36 40 28" strokeOpacity="0.7" />
            <g className={styles.layerTop}>
                <path d="M8 21 24 13 40 21 24 29Z" fill="currentColor" fillOpacity="0.2" />
            </g>
        </svg>
    );
}

/* a code window with a blinking cursor */
export function IconCode({ className }: { className?: string }) {
    return (
        <svg {...ICON_PROPS} className={className}>
            <rect x="6" y="9" width="36" height="30" rx="5" />
            <path d="M6 18H42" strokeOpacity="0.6" />
            <g fill="currentColor" stroke="none">
                <circle className={styles.typeDot} cx="12" cy="13.5" r="1.4" />
                <circle className={styles.typeDot} cx="17" cy="13.5" r="1.4" style={{ animationDelay: "0.25s" }} />
                <circle className={styles.typeDot} cx="22" cy="13.5" r="1.4" style={{ animationDelay: "0.5s" }} />
                <rect className={styles.cursor} x="25" y="26" width="3" height="9" rx="1" />
            </g>
            <path d="m15 25-5 4.5 5 4.5" />
            <path d="M19 31h3" strokeOpacity="0.6" />
        </svg>
    );
}

/* a shield whose check mark draws itself */
export function IconShield({ className }: { className?: string }) {
    return (
        <svg {...ICON_PROPS} className={className}>
            <circle className={styles.shieldRing} cx="24" cy="24" r="19" strokeOpacity="0.5" />
            <path d="M24 7 11 12v9c0 9 5.6 15 13 19 7.4-4 13-10 13-19v-9L24 7Z" fill="currentColor" fillOpacity="0.14" />
            <path className={styles.shieldCheck} pathLength={1} d="m17 24 5 5 9-10" />
        </svg>
    );
}

/* ===================== 4. orbit mark for the closing section ===================== */
export function OrbitMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true" focusable="false">
            <circle cx="80" cy="80" r="26" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />

            <g className={styles.spinSlow}>
                <circle cx="80" cy="80" r="48" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 6" />
                <circle cx="128" cy="80" r="5" fill="currentColor" />
            </g>

            <g className={styles.spinFast}>
                <circle cx="80" cy="80" r="68" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 7" />
                <circle cx="80" cy="12" r="4" fill="currentColor" fillOpacity="0.8" />
            </g>

            {/* the center: a small shield */}
            <path
                d="M80 66 69 70v7c0 7 4.7 11.4 11 14 6.3-2.6 11-7 11-14v-7L80 66Z"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path d="m75 78 4 4 7-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}