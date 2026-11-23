import { CheckCircle2 } from "lucide-react";

interface KeyTakeawaysProps {
  items?: string[];
}

export function KeyTakeaways({ items }: KeyTakeawaysProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-2">
      <div className="flex items-center space-x-2 text-emerald-400">
        <CheckCircle2 className="h-4 w-4" />
        <h3 className="text-xs font-semibold uppercase tracking-wider font-mono">
          Lesson Key Takeaways
        </h3>
      </div>
      <ul className="space-y-1.5 text-xs text-foreground/90 list-disc list-inside">
        {items.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
