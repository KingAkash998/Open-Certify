import React, { useId } from "react";

/* ------------------------------------------------------------------
   GlobeArt.tsx  -  animated network globe (pure SVG + CSS)

   The color comes from the CSS "color" of the parent (currentColor),
   so changing --accent in contact.contact.module.css recolors the globe.

   What moves:
   - 6 meridian lines make the globe look like it is slowly spinning
   - glowing city nodes ping, and dashed arcs flow between them
   - small data packets travel along the arcs
   - a satellite orbits the globe, and stars twinkle

   People who use "reduce motion" get a calm, still globe.
------------------------------------------------------------------- */

const STATIC_SCALE = [1, 0.87, 0.5, 0.02, 0.5, 0.87]; // meridian widths when not animated
const LATITUDES = [-100, -50, 0, 50, 100];

const NODES = [
    { x: 150, y: 160 },
    { x: 238, y: 128 },
    { x: 268, y: 196 },
    { x: 196, y: 226 },
    { x: 140, y: 236 },
    { x: 232, y: 262 },
];

const ARCS = [
    "M150 160 Q196 96 238 128",
    "M238 128 Q292 150 268 196",
    "M268 196 Q238 236 196 226",
    "M196 226 Q166 252 140 236",
    "M150 160 Q148 204 196 226",
    "M268 196 Q276 246 232 262",
];

const STARS = [
    { x: 34, y: 52 },
    { x: 372, y: 64 },
    { x: 62, y: 128 },
    { x: 352, y: 150 },
    { x: 20, y: 214 },
    { x: 386, y: 232 },
    { x: 120, y: 30 },
    { x: 300, y: 22 },
];

const CSS = `
.gl-meridian {
  transform-box: fill-box;
  transform-origin: center;
  transform: scaleX(var(--s));
}
.gl-ping { transform-box: fill-box; transform-origin: center; opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  .gl-meridian { animation: gl-rotate 24s linear infinite; }
  .gl-flow     { animation: gl-flow 1.8s linear infinite; }
  .gl-ping     { animation: gl-ping 2.8s ease-out infinite; }
  .gl-twinkle  { animation: gl-twinkle 3s ease-in-out infinite; }
  .gl-glow     { animation: gl-breathe 6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
}
@media (prefers-reduced-motion: reduce) {
  .gl-motion { display: none; }
}

/* |cos| of the rotation angle: 1 -> 0 -> 1 makes a line look like it spins */
@keyframes gl-rotate {
  0%    { transform: scaleX(1); }
  12.5% { transform: scaleX(.924); }
  25%   { transform: scaleX(.707); }
  37.5% { transform: scaleX(.383); }
  50%   { transform: scaleX(0); }
  62.5% { transform: scaleX(.383); }
  75%   { transform: scaleX(.707); }
  87.5% { transform: scaleX(.924); }
  100%  { transform: scaleX(1); }
}
@keyframes gl-flow     { to { stroke-dashoffset: -20; } }
@keyframes gl-ping {
  0%   { transform: scale(1);   opacity: .7; }
  80%  { transform: scale(4.5); opacity: 0; }
  100% { transform: scale(4.5); opacity: 0; }
}
@keyframes gl-twinkle  { 0%, 100% { opacity: .15; } 50% { opacity: .9; } }
@keyframes gl-breathe  { 0%, 100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.06); opacity: 1; } }
`;

export default function GlobeArt({ className }: { className?: string }) {
    const uid = useId().replace(/:/g, "");
    const sphere = `gl-sphere-${uid}`;
    const glow = `gl-glow-${uid}`;

    return (
        <svg
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <style>{CSS}</style>

            <defs>
                <radialGradient id={glow} cx="50%" cy="50%" r="50%">
                    <stop offset="0.55" stopColor="currentColor" stopOpacity="0.28" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={sphere} cx="38%" cy="30%" r="80%">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.32" />
                    <stop offset="0.6" stopColor="currentColor" stopOpacity="0.07" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0.02" />
                </radialGradient>
            </defs>

            {/* soft glow behind the globe */}
            <circle className="gl-glow" cx="200" cy="200" r="190" fill={`url(#${glow})`} />

            {/* twinkling stars */}
            {STARS.map((s, i) => (
                <circle
                    key={i}
                    className="gl-twinkle"
                    cx={s.x}
                    cy={s.y}
                    r={i % 3 === 0 ? 1.8 : 1.2}
                    fill="#ffffff"
                    opacity="0.5"
                    style={{ animationDelay: `${i * 0.45}s` }}
                />
            ))}

            {/* the sphere */}
            <circle cx="200" cy="200" r="140" fill={`url(#${sphere})`} />
            <circle cx="200" cy="200" r="140" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />

            {/* latitude lines */}
            <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="1">
                {LATITUDES.map((y) => {
                    const rx = Math.sqrt(140 * 140 - y * y);
                    return <ellipse key={y} cx="200" cy={200 + y} rx={rx.toFixed(1)} ry={(rx * 0.16).toFixed(1)} />;
                })}
            </g>

            {/* meridians: these "spin" the globe */}
            <g stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" fill="none">
                {STATIC_SCALE.map((scale, i) => (
                    <ellipse
                        key={i}
                        className="gl-meridian"
                        cx="200"
                        cy="200"
                        rx="140"
                        ry="140"
                        vectorEffect="non-scaling-stroke"
                        style={
                            {
                                "--s": scale,
                                animationDelay: `${-i * 4}s`,
                            } as React.CSSProperties
                        }
                    />
                ))}
            </g>

            {/* flowing connection arcs */}
            <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none">
                {ARCS.map((d, i) => (
                    <path
                        key={i}
                        className="gl-flow"
                        d={d}
                        strokeOpacity="0.85"
                        strokeDasharray="3 7"
                        style={{ animationDelay: `${i * -0.3}s` }}
                    />
                ))}
            </g>

            {/* city nodes */}
            {NODES.map((n, i) => (
                <g key={i}>
                    <circle
                        className="gl-ping"
                        cx={n.x}
                        cy={n.y}
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        style={{ animationDelay: `${i * 0.45}s` }}
                    />
                    <circle cx={n.x} cy={n.y} r="3.6" fill="currentColor" />
                    <circle cx={n.x - 0.9} cy={n.y - 0.9} r="1.1" fill="#fff" fillOpacity="0.85" />
                </g>
            ))}

            {/* data packets travelling along the arcs (hidden for reduced motion) */}
            <g className="gl-motion" fill="#ffffff">
                <circle r="2.4">
                    <animateMotion dur="3.2s" repeatCount="indefinite" path={ARCS[0]} />
                </circle>
                <circle r="2.4">
                    <animateMotion dur="3.8s" begin="1s" repeatCount="indefinite" path={ARCS[2]} />
                </circle>
                <circle r="2.4">
                    <animateMotion dur="3.4s" begin="0.5s" repeatCount="indefinite" path={ARCS[3]} />
                </circle>
                <circle r="2.4">
                    <animateMotion dur="4.2s" begin="1.6s" repeatCount="indefinite" path={ARCS[5]} />
                </circle>
            </g>

            {/* orbit ring + satellite */}
            <g transform="rotate(-18 200 200)">
                <ellipse
                    cx="200"
                    cy="200"
                    rx="176"
                    ry="58"
                    stroke="currentColor"
                    strokeOpacity="0.3"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                />
                <g className="gl-motion">
                    <circle r="9" fill="currentColor" fillOpacity="0.22">
                        <animateMotion
                            dur="14s"
                            repeatCount="indefinite"
                            path="M24 200 a176 58 0 1 1 352 0 a176 58 0 1 1 -352 0"
                        />
                    </circle>
                    <circle r="4" fill="currentColor">
                        <animateMotion
                            dur="14s"
                            repeatCount="indefinite"
                            path="M24 200 a176 58 0 1 1 352 0 a176 58 0 1 1 -352 0"
                        />
                    </circle>
                </g>
            </g>
        </svg>
    );
}
