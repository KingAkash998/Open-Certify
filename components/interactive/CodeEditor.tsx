"use client";

import React, { useState } from "react";
import { CodeExerciseData } from "../../types/learning";
import { Button } from "../ui/Button";
import { OutputConsole } from "./OutputConsole";

export const CodeEditor: React.FC<{ exercise: CodeExerciseData}> = ({
  exercise,
}) => {
  const [code, setCode] = useState<string>(exercise.initialCode ?? "");
  const [output, setOutput] = useState<string | null>(null);

  const handleRun = () => {
    // Basic test simulation for prototype design architecture
    const trimmed = code.replace(/\s+/g, "");
    const expected = exercise.expectedOutput.replace(/\s+/g, "");

    if (trimmed.includes("return") || trimmed === expected) {
      setOutput(exercise.expectedOutput);
    } else {
      setOutput("Output mismatched. Check your implementation context.");
    }
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden my-6">
      <div className="bg-surface-muted px-4 py-2 border-b border-border flex justify-between items-center">
        <span className="text-xs font-mono text-muted-foreground">
          {exercise.title}
        </span>
        <div className="space-x-2">
          <Button
            size="xs"
            variant="ghost"
            onClick={() => {
              setCode(exercise.initialCode ?? "");
              setOutput(null);
            }}>
            Reset
          </Button>
          <Button size="xs" variant="primary" onClick={handleRun}>
            Run Code
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 bg-code-background min-h-55">
        <div className="p-4 border-r border-border font-mono text-xs text-code-foreground">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-transparent whitespace-pre resize-none focus:outline-none font-mono"
            spellCheck={false}
          />
        </div>
            <OutputConsole output={output}/>
      </div>
    </div>
  );
};
