"use client";

import { useState } from "react";
import Link from "next/link";
import type { PublicLab } from "@/types/learning";
import CodeEditor from "@/components/editor/CodeEditorLazy";
import { buttonClasses } from "@/components/ui/Button";
import { lessonKey, markComplete, useProgress } from "@/features/progress/progress";

interface LabViewProps {
  certSlug: string;
  moduleSlug: string;
  lab: PublicLab;
  nextHref: string;
  nextLabel: string;
}

// A mini project. The lab is complete only when every test passes.
export default function LabView({ certSlug, moduleSlug, lab, nextHref, nextLabel }: LabViewProps) {
  const key = lessonKey(certSlug, moduleSlug, lab.slug);
  const { completed, ready } = useProgress();
  const done = key in completed;

  const [hintsShown, setHintsShown] = useState(0);
  const [solution, setSolution] = useState<string | null>(null);
  const [solutionError, setSolutionError] = useState("");

  const hints = lab.hints ?? [];

  async function revealSolution() {
    const ok = window.confirm(
      "Are you sure? Trying a little longer helps you learn more. You can still view the solution afterwards.",
    );
    if (!ok) return;

    try {
      const query = new URLSearchParams({ cert: certSlug, module: moduleSlug, lab: lab.slug });
      const response = await fetch(`/api/lab/solution?${query}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSolution(data.solution);
    } catch {
      setSolutionError("The solution could not be loaded. Please try again.");
    }
  }

  return (
    <div className="space-y-5">
      {lab.scenario && (
        <section className="glass rounded-lg p-5 space-y-2">
          <h2 className="text-lg font-semibold">The situation</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{lab.scenario}</p>
        </section>
      )}

      <section className="glass rounded-lg p-5 space-y-2">
        <h2 className="text-lg font-semibold">What to build</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm">
          {lab.requirements.map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </ul>
      </section>

      <div className="rounded-lg">
        <CodeEditor
          language={lab.language}
          starterCode={lab.starterCode}
          storageKey={key}
          tests={lab.tests}
          height={420}
          onPassed={() => markComplete(key)}
        />
      </div>

      <section className="glass rounded-lg p-5 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          {hintsShown < hints.length && (
            <button
              type="button"
              onClick={() => setHintsShown((count) => count + 1)}
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              Show a hint ({hintsShown}/{hints.length})
            </button>
          )}
          {solution === null && (
            <button type="button" onClick={revealSolution} className={buttonClasses({ variant: "ghost", size: "sm" })}>
              View solution
            </button>
          )}
        </div>

        {hints.slice(0, hintsShown).map((hint, index) => (
          <p key={index} className="rounded-md border border-border bg-surface-muted p-3 text-sm">
            <strong>Hint {index + 1}:</strong> {hint}
          </p>
        ))}

        {solutionError && (
          <p role="alert" className="text-sm text-danger">
            {solutionError}
          </p>
        )}

        {solution !== null && (
          <pre className="overflow-x-auto rounded-md bg-code-background p-4 font-mono text-sm text-code-foreground">
            {solution}
          </pre>
        )}
      </section>

      <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-lg p-5">
        <div>
          <p className="font-semibold">{ready && done ? "Lab complete" : "Pass every test to complete this lab"}</p>
          <p className="text-sm text-muted-foreground">
            {ready && done ? "Nice work. Your progress is saved." : "Run your code, then use Check to test it."}
          </p>
        </div>
        {ready && done && (
          <Link href={nextHref} className={buttonClasses({ variant: "success" })}>
            {nextLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
