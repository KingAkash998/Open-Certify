/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

interface OutputConsoleProps {
  output: string | null;
  error?: string | null;
  isLoading?: boolean;
}

export function OutputConsole({
  output,
  error,
  isLoading,
}: OutputConsoleProps) {
  return (
    <div className="rounded-lg border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-200 h-full min-h-40 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2">
        <span className="text-[10px] uppercase tracking-wider text-zinc-400">
          Console Output
        </span>
        {isLoading && (
          <span className="text-[10px] text-amber-400 animate-pulse">
            Running...
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-1">
        {isLoading ? (
          <p className="text-zinc-500 italic">Executing script...</p>
        ) : error ? (
          <pre className="text-red-400 whitespace-pre-wrap">{error}</pre>
        ) : output ? (
          <pre className="text-emerald-400 whitespace-pre-wrap">{output}</pre>
        ) : (
          <p className="text-zinc-600">
            {/* Output will appear here after execution */}
            // Output will appear here
          </p>
        )}
      </div>
    </div>
  );
}
