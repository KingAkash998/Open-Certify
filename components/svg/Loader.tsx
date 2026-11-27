// A small loading animation: three stacked layers light up one after another inside a spinning ring.
// The animation itself lives in app/globals.css, and it stops for visitors who prefer less motion.
export default function Loader({ size = 72, label = "Loading" }: { size?: number; label?: string }) {
  return (
    <span role="status" aria-live="polite" className="oc-loader">
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        <circle className="oc-loader-track" cx="32" cy="32" r="28" />
        <circle className="oc-loader-arc" cx="32" cy="32" r="28" />
        <path className="oc-loader-layer" d="M32 17 45 24 32 31 19 24Z" />
        <path className="oc-loader-layer" d="M19 32 32 39 45 32" />
        <path className="oc-loader-layer" d="M19 40 32 47 45 40" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
