import React, { useId } from "react";

type LogoProps = {
    className?: string; // size of the icon (default: h-7 w-auto)
    showText?: boolean; // set false to show only the icon (footer, favicon, etc.)
};

/* ------------------------------------------------------------------
   All motion lives inside "no-preference", so people who turned on
   "reduce motion" get a calm, fully drawn logo with no animation.
------------------------------------------------------------------- */
const LOGO_CSS = `
.oc-dot, .oc-ping { transform-box: fill-box; transform-origin: center; }
.oc-ping { opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  /* 1) Draw-in on load: layers draw from the bottom up */
  .oc-draw { animation: oc-draw .7s ease-out backwards; }
  .oc-bottom .oc-draw { animation-delay: 0s; }
  .oc-middle .oc-draw { animation-delay: .12s; }
  .oc-top .oc-draw    { animation-delay: .24s; }
  .oc-fill { animation: oc-fade .5s ease-out .55s backwards; }
  .oc-dot  { animation: oc-pop .5s cubic-bezier(.34,1.56,.64,1) .65s backwards; }
  .oc-text { animation: oc-text-in .6s ease-out .3s backwards; }

  /* 2) Idle motion: a soft ping on the node and a rare tinted shine */
  .oc-ping  { animation: oc-ping 2.8s ease-out 1.4s infinite; }
  .oc-sheen { animation: oc-sheen 7s ease-in-out 2.5s infinite; }

  /* 3) Hover: layers spread apart, node grows */
  .oc-top, .oc-bottom, .oc-dot {
    transition: transform .35s cubic-bezier(.34,1.56,.64,1);
  }
  .oc-logo:hover .oc-top    { transform: translateY(-1.2px); }
  .oc-logo:hover .oc-bottom { transform: translateY(1.2px); }
  .oc-logo:hover .oc-dot    { transform: scale(1.25); }
}

@keyframes oc-draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0; }
  20%  { opacity: 1; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes oc-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes oc-pop {
  0%   { transform: scale(0); }
  60%  { transform: scale(1.35); }
  100% { transform: scale(1); }
}
@keyframes oc-ping {
  0%   { transform: scale(1);   opacity: .55; }
  70%  { transform: scale(2.8); opacity: 0; }
  100% { transform: scale(2.8); opacity: 0; }
}
@keyframes oc-sheen {
  0%, 55% { transform: translateX(0); }
  100%    { transform: translateX(58px); }
}
@keyframes oc-text-in {
  from { opacity: 0; transform: translateX(-6px); }
  to   { opacity: 1; transform: none; }
}
`;

export const Logo: React.FC<LogoProps> = ({
                                              className = "h-7 w-auto",
                                              showText = true,
                                          }) => {
    // Unique ids so several logos on one page (header + footer) never clash.
    const uid = useId().replace(/:/g, "");
    const glowId = `oc-glow-${uid}`;
    const tintId = `oc-tint-${uid}`;
    const topId = `oc-top-${uid}`;
    const sheenId = `oc-sheen-${uid}`;
    const clipId = `oc-clip-${uid}`;

    return (
        <div className="oc-logo flex items-center space-x-2.5">
            <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={className}
                {...(showText
                    ? { "aria-hidden": true }
                    : { role: "img", "aria-label": "OpenCertify.dev" })}
            >
                <style>{LOGO_CSS}</style>

                <defs>
                    {/* soft light behind the top layer */}
                    <radialGradient
                        id={glowId}
                        cx="16"
                        cy="12"
                        r="14"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.28" />
                        <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </radialGradient>

                    {/* faint top-down tint that gives the tile some depth */}
                    <linearGradient id={tintId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="hsl(var(--foreground))" stopOpacity="0.1" />
                        <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
                    </linearGradient>

                    {/* fill of the top diamond */}
                    <linearGradient id={topId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.55" />
                        <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0.12" />
                    </linearGradient>

                    {/* the shine band that crosses the tile now and then */}
                    <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0" />
                        <stop offset="0.5" stopColor="hsl(var(--primary))" stopOpacity="0.28" />
                        <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </linearGradient>

                    <clipPath id={clipId}>
                        <rect width="32" height="32" rx="6" />
                    </clipPath>
                </defs>

                {/* ---------- tile ---------- */}
                <rect width="32" height="32" rx="6" fill="hsl(var(--surface-muted))" />
                <rect width="32" height="32" rx="6" fill={`url(#${tintId})`} />
                <rect width="32" height="32" rx="6" fill={`url(#${glowId})`} />
                <rect
                    x="0.5"
                    y="0.5"
                    width="31"
                    height="31"
                    rx="5.5"
                    stroke="hsl(var(--foreground))"
                    strokeOpacity="0.12"
                />

                {/* shine (clipped so it never leaves the rounded tile) */}
                <g clipPath={`url(#${clipId})`}>
                    <g transform="rotate(20 16 16)">
                        <rect
                            className="oc-sheen"
                            x="-16"
                            y="-6"
                            width="8"
                            height="44"
                            fill={`url(#${sheenId})`}
                        />
                    </g>
                </g>

                {/* ---------- layers (bottom, middle, top) ---------- */}
                <g className="oc-bottom">
                    <path
                        className="oc-draw"
                        pathLength={1}
                        d="M8 22L16 27L24 22"
                        stroke="hsl(var(--primary))"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>

                <g className="oc-middle">
                    <path
                        className="oc-draw"
                        pathLength={1}
                        d="M8 17L16 22L24 17"
                        stroke="hsl(var(--foreground))"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeOpacity="0.4"
                    />
                </g>

                <g className="oc-top">
                    <path
                        className="oc-fill"
                        d="M8 12L16 7L24 12L16 17L8 12Z"
                        fill={`url(#${topId})`}
                    />
                    <path
                        className="oc-draw"
                        pathLength={1}
                        d="M8 12L16 7L24 12L16 17L8 12Z"
                        stroke="hsl(var(--primary))"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />

                    {/* the "verified node": ping ring + dot + tiny highlight */}
                    <circle
                        className="oc-ping"
                        cx="16"
                        cy="12"
                        r="2"
                        stroke="hsl(var(--primary))"
                        strokeWidth="1.2"
                    />
                    <circle className="oc-dot" cx="16" cy="12" r="2" fill="hsl(var(--primary))" />
                    <circle cx="15.4" cy="11.4" r="0.7" fill="#fff" fillOpacity="0.85" />
                </g>
            </svg>

            {showText && (
                <span className="oc-text inline-block font-bold text-base tracking-tight">
          OpenCertify<span className="text-primary">.dev</span>
        </span>
            )}
        </div>
    );
};

export default Logo;