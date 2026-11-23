
export interface FormulaData {
  name: string;
  expression: string;
  explanation?: string;
}

interface FormulaBlockProps {
  formula: FormulaData;
}

export function FormulaBlock({ formula }: FormulaBlockProps) {
  return (
    <div className="p-4 rounded-lg border border-border bg-surface space-y-2 font-mono">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-primary font-sans uppercase tracking-wider">
          {formula.name}
        </span>
      </div>

      <div className="p-3 bg-surface-muted rounded border border-border/50 text-sm font-bold text-foreground overflow-x-auto whitespace-pre">
        <code>{formula.expression}</code>
      </div>

      {formula.explanation && (
        <p className="text-xs font-sans text-muted-foreground leading-relaxed pt-1">
          {formula.explanation}
        </p>
      )}
    </div>
  );
}