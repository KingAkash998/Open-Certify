import React, { useId } from "react";

/* ------------------------------------------------------------------
   BookArt.tsx  -  animated open book (pure SVG + CSS)

   The gold color comes from the CSS "color" of the parent
   (currentColor), so changing --accent in about.module.css recolors it.

   What moves:
   - the whole book floats gently
   - a page turns over every 8 seconds
   - the words Knowledge, Practice, Creativity and Innovation rise out
     of the book one after another
   - small sparks twinkle around it

   With "reduce motion" turned on, the book stays still and all four
   words are shown at once.
------------------------------------------------------------------- */

const WORDS = [
    { text: "Knowledge", x: 92, y: 118, delay: "0.2s" },
    { text: "Practice", x: 220, y: 66, delay: "2.2s" },
    { text: "Creativity", x: 348, y: 118, delay: "4.2s" },
    { text: "Innovation", x: 220, y: 152, delay: "6.2s" },
];

const SPARKS = [
    { x: 48, y: 84 },
    { x: 394, y: 70 },
    { x: 30, y: 168 },
    { x: 410, y: 176 },
    { x: 150, y: 30 },
    { x: 300, y: 28 },
];

const LINES = [0, 1, 2, 3, 4, 5];

const CSS = `
.bk-word  { opacity: .9; }
.bk-flip  { visibility: hidden; transform-origin: 220px 252px; }

@media (prefers-reduced-motion: no-preference) {
  .bk-bob   { animation: bk-bob 6s ease-in-out infinite; }
  .bk-flip  { visibility: visible; animation: bk-flip 8s ease-in-out infinite; }
  .bk-word  { opacity: 0; animation: bk-word 8s ease-in-out infinite; }
  .bk-spark { animation: bk-twinkle 3s ease-in-out infinite; }
}

@keyframes bk-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@keyframes bk-twinkle { 0%, 100% { opacity: .15; } 50% { opacity: .9; } }
@keyframes bk-word {
  0%   { opacity: 0; transform: translateY(12px); }
  10%  { opacity: 1; transform: translateY(0); }
  28%  { opacity: 1; transform: translateY(-4px); }
  38%  { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 0; transform: translateY(-14px); }
}
/* the right page turns over to the left, then fades so the loop restarts cleanly */
@keyframes bk-flip {
  0%, 8%  { transform: scaleX(1);  opacity: 1; }
  22%     { transform: scaleX(0);  opacity: 1; }
  36%     { transform: scaleX(-1); opacity: 1; }
  80%     { transform: scaleX(-1); opacity: 1; }
  92%     { transform: scaleX(-1); opacity: 0; }
  93%     { transform: scaleX(1);  opacity: 0; }
  100%    { transform: scaleX(1);  opacity: 1; }
}
`;

export default function BookArt({ className }: { className?: string }) {
    const uid = useId().replace(/:/g, "");
    const glow = `bk-glow-${uid}`;
    const cover = `bk-cover-${uid}`;

    return (
        <svg
            viewBox="0 0 440 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <style>{CSS}</style>

            <defs>
                <radialGradient id={glow} cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={cover} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.95" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0.5" />
                </linearGradient>
            </defs>

            {/* glow + floor shadow */}
            <ellipse cx="220" cy="230" rx="215" ry="150" fill={`url(#${glow})`} />
            <ellipse cx="220" cy="352" rx="150" ry="11" fill="#000" fillOpacity="0.35" />

            {/* twinkling sparks */}
            {SPARKS.map((s, i) => (
                <g key={i} className="bk-spark" style={{ animationDelay: `${i * 0.5}s` }}>
                    <path
                        d={`M${s.x} ${s.y - 5}v10M${s.x - 5} ${s.y}h10`}
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                </g>
            ))}

            {/* the words that rise out of the book */}
            {WORDS.map((w) => (
                <text
                    key={w.text}
                    className="bk-word"
                    x={w.x}
                    y={w.y}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="22"
                    fontWeight="700"
                    style={{ animationDelay: w.delay, fontFamily: "inherit" }}
                >
                    {w.text}
                </text>
            ))}

            {/* the book (floats) */}
            <g className="bk-bob">
                {/* cover underneath */}
                <path
                    d="M50 212 L220 248 L390 212 L390 304 L220 342 L50 304 Z"
                    fill={`url(#${cover})`}
                    stroke="currentColor"
                    strokeOpacity="0.8"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
                {/* page edges (thickness) */}
                <path
                    d="M62 290 Q142 262 220 298 Q298 262 378 290"
                    stroke="#1a1205"
                    strokeOpacity="0.25"
                    strokeWidth="1.2"
                    fill="none"
                />

                {/* left page */}
                <path
                    d="M66 196 Q142 176 220 208 L220 296 Q142 268 66 288 Z"
                    fill="#f6f0e1"
                    stroke="currentColor"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
                {/* right page */}
                <path
                    d="M374 196 Q298 176 220 208 L220 296 Q298 268 374 288 Z"
                    fill="#f6f0e1"
                    stroke="currentColor"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />

                {/* text lines on both pages */}
                <g stroke="#1a1205" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round">
                    {LINES.map((i) => (
                        <path
                            key={`l${i}`}
                            d={`M86 ${206 + i * 12} Q144 ${188 + i * 12} ${i === 5 ? 160 : 204} ${i === 5 ? 262 : 219 + i * 12}`}
                        />
                    ))}
                    {LINES.map((i) => (
                        <path
                            key={`r${i}`}
                            d={`M354 ${206 + i * 12} Q296 ${188 + i * 12} ${i === 5 ? 280 : 236} ${i === 5 ? 262 : 219 + i * 12}`}
                        />
                    ))}
                </g>
                {/* accent line = the page title */}
                <path d="M86 204 Q120 194 150 200" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

                {/* spine */}
                <path d="M220 208 L220 296" stroke="currentColor" strokeOpacity="0.9" strokeWidth="2" />

                {/* the page that turns */}
                <g className="bk-flip">
                    <path
                        d="M374 196 Q298 176 220 208 L220 296 Q298 268 374 288 Z"
                        fill="#fffaf0"
                        stroke="currentColor"
                        strokeOpacity="0.8"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                    />
                    <g stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round">
                        {[0, 1, 2, 3].map((i) => (
                            <path key={i} d={`M354 ${210 + i * 12} Q296 ${192 + i * 12} 240 ${224 + i * 12}`} />
                        ))}
                    </g>
                </g>
            </g>
        </svg>
    );
}
