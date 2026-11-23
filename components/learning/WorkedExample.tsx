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
        <p className="text-xs text-white/50 leading-relaxed font-mono bg-zinc-950 overflow-x-auto p-2.5 rounded whitespace-pre border border-white/30 ">
          {example.code}
        </p>
      </div>

      {/* Solution Block */}
      <div className="space-y-1 pt-1">
        <span className="text-[11px] font-semibold text-primary uppercase tracking-wider block">
          Expected Output
        </span>
        <pre className="p-3 bg-zinc-950 text-emerald-400 font-mono text-xs rounded border border-zinc-800 overflow-x-auto whitespace-pre-wrap">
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
