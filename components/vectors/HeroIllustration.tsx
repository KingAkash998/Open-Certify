import React from "react";

export const HeroIllustration: React.FC = () => {
  return (
    <div className="w-full max-w-xl mx-auto p-4 rounded-xl border border-border bg-surface shadow-sm">
      {" "}
      <svg
        viewBox="0 0 500 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto">
        {" "}
        {/* Grid Background Lines */}
        <pattern
          id="hero-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse">
          {" "}
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />{" "}
        </pattern>{" "}
        <rect width="500" height="240" fill="url(#hero-grid)" opacity="0.5" />{" "}
        {/* Input Layer Nodes */}
        <g id="input-nodes">
          {" "}
          <rect
            x="30"
            y="40"
            width="80"
            height="36"
            rx="6"
            fill="hsl(var(--surface-muted))"
            stroke="hsl(var(--border))"
            strokeWidth="1.5"
          />{" "}
          <text
            x="70"
            y="62"
            fill="hsl(var(--foreground))"
            fontSize="11"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            Vector [X]{" "}
          </text>{" "}
          <rect
            x="30"
            y="102"
            width="80"
            height="36"
            rx="6"
            fill="hsl(var(--surface-muted))"
            stroke="hsl(var(--border))"
            strokeWidth="1.5"
          />{" "}
          <text
            x="70"
            y="124"
            fill="hsl(var(--foreground))"
            fontSize="11"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            Matrix [W]{" "}
          </text>{" "}
          <rect
            x="30"
            y="164"
            width="80"
            height="36"
            rx="6"
            fill="hsl(var(--surface-muted))"
            stroke="hsl(var(--border))"
            strokeWidth="1.5"
          />{" "}
          <text
            x="70"
            y="186"
            fill="hsl(var(--foreground))"
            fontSize="11"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            Bias [b]{" "}
          </text>{" "}
        </g>{" "}
        {/* Connection Pipelines */}
        <path
          d="M 110 58 C 160 58, 160 120, 210 120"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />{" "}
        <path
          d="M 110 120 L 210 120"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
        />{" "}
        <path
          d="M 110 182 C 160 182, 160 120, 210 120"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />{" "}
        {/* Core Processing Node */}
        <g id="processing-node">
          {" "}
          <circle
            cx="240"
            cy="120"
            r="30"
            fill="hsl(var(--surface))"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
          />{" "}
          <path
            d="M 225 120 Q 232 105, 240 120 T 255 120"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            fill="none"
          />{" "}
          <text
            x="240"
            y="162"
            fill="hsl(var(--muted-foreground))"
            fontSize="10"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            f(Wx + b){" "}
          </text>{" "}
        </g>{" "}
        {/* Output Pipeline */}
        <path
          d="M 270 120 L 370 120"
          stroke="hsl(var(--success))"
          strokeWidth="2"
        />{" "}
        {/* Evaluation Panel */}
        <g id="output-node">
          {" "}
          <rect
            x="370"
            y="92"
            width="100"
            height="56"
            rx="6"
            fill="hsl(var(--surface-muted))"
            stroke="hsl(var(--success))"
            strokeWidth="1.5"
          />{" "}
          <text
            x="420"
            y="116"
            fill="hsl(var(--success))"
            fontSize="11"
            fontWeight="600"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            Output Target{" "}
          </text>{" "}
          <text
            x="420"
            y="134"
            fill="hsl(var(--foreground))"
            fontSize="10"
            fontFamily="sans-serif"
            textAnchor="middle">
            {" "}
            Loss: 0.0021{" "}
          </text>{" "}
        </g>{" "}
      </svg>{" "}
    </div>
  );
};
