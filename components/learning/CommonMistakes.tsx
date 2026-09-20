"use client";

export interface CommonMistake {
  mistake: string;
  whyItHappens: string;
  correctApproach: string;
}

interface CommonMistakesProps {
  mistakes?: CommonMistake[];
}

export function CommonMistakes({ mistakes }: CommonMistakesProps) {
  if (!mistakes || mistakes.length === 0) return null;

  return (
    <section className="space-y-4">
      <h3 className="text-base font-bold text-foreground flex items-center gap-2">
        <span>⚠️</span> Common Pitfalls & Anti-Patterns
      </h3>
      <div className="space-y-3">
        {mistakes.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg border border-red-500/20 bg-red-500/5 space-y-2">
            <p className="text-xs font-semibold text-red-400">
              ❌ {item.mistake}
            </p>
            <p className="text-xs text-muted-foreground">{item.whyItHappens}</p>
            <div className="p-2.5 rounded bg-surface border border-border text-xs font-mono text-emerald-400">
              <span className="text-muted-foreground font-sans block text-[10px] mb-1">
                ✓ Fix / Correct Approach:
              </span>
              {item.correctApproach}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
