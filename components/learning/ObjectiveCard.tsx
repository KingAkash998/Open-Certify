import React from "react";
import { Target } from "lucide-react";

interface ObjectivesCardProps {
  objectives?: string[];
}

export function ObjectivesCard({ objectives }: ObjectivesCardProps) {
  if (!objectives || objectives.length === 0) return null;

  return (
    <div className="p-4 rounded-lg bg-surface border border-border space-y-2">
      <div className="flex items-center space-x-2 text-primary">
        <Target className="h-4 w-4" />
        <h3 className="text-xs font-semibold uppercase tracking-wider font-mono">
          Learning Objectives
        </h3>
      </div>
      <ul className="space-y-1.5 text-xs text-foreground/90 list-disc list-inside">
        {objectives.map((obj, i) => (
          <li key={i} className="leading-relaxed">
            {obj}
          </li>
        ))}
      </ul>
    </div>
  );
}
