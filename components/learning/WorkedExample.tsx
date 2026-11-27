export interface ExampleData {
  title: string;
  problem: string;
  solution: string;
  explanation: string;
  code?: string;
  expectedOutput?: string;
}

interface WorkExampleProps {
  example: ExampleData;
  exampleNumber?: number;
}

export function WorkExample({ example, exampleNumber }: WorkExampleProps) {
  return (
    <div className="p-5 rounded-lg border border-border bg-surface space-y-3">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-mono uppercase text-primary font-semibold tracking-wider">
          {exampleNumber ? `Worked Example ${exampleNumber}` : "Worked Example"}
        </span>
      </div>

      <h4 className="text-sm font-bold text-foreground">{example.title}</h4>

      {/* Problem Statement */}
      <div className="space-y-1">
        <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
          Problem
        </span>
        <p className="text-xs text-code-foreground leading-relaxed font-mono bg-code-background overflow-x-auto p-2.5 rounded whitespace-pre border border-border">
          {example.code}
        </p>
      </div>

      {/* Solution Block */}
      <div className="space-y-1 pt-1">
        <span className="text-[11px] font-semibold text-primary uppercase tracking-wider block">
          Expected Output
        </span>
        <pre className="p-3 bg-code-background text-code-foreground font-mono text-xs rounded border border-border overflow-x-auto whitespace-pre-wrap">
          <code>{example.expectedOutput}</code>
        </pre>
      </div>

      {/* Step-by-Step Explanation */}
      {example.explanation && (
        <div className="space-y-1 pt-1">
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
            Explanation
          </span>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {example.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
