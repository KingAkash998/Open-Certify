"use client";

import { useState } from "react";
import Link from "next/link";
import type { FormEvent } from "react";
import type { PublicQuizQuestion } from "@/types/learning";
import { buttonClasses } from "@/components/ui/Button";
import { lessonKey, markComplete, useProgress } from "@/features/progress/progress";

interface QuestionResult {
  id: string;
  correct: boolean;
  explanation?: string;
}

interface QuizProps {
  certSlug: string;
  moduleSlug: string;
  lessonSlug: string;
  questions: PublicQuizQuestion[];
  nextHref: string;
  nextLabel: string;
}

// The questions at the end of a lesson. The answers are checked on the server, and the
// lesson only counts as complete when every answer is right.
export default function Quiz({ certSlug, moduleSlug, lessonSlug, questions, nextHref, nextLabel }: QuizProps) {
  const key = lessonKey(certSlug, moduleSlug, lessonSlug);
  const { completed, ready } = useProgress();
  const done = key in completed;

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, QuestionResult>>({});
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");

  const answeredAll = questions.every((q) => (answers[q.id] ?? "").trim() !== "");
  const wrongCount = (Object.values(results) as QuestionResult[]).filter((r) => !r.correct).length;

  function setAnswer(id: string, value: string) {
    setAnswers((current) => ({ ...current, [id]: value }));
    // An answer that changes is no longer marked right or wrong
    setResults((current) => {
      if (!current[id]) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answeredAll || checking) return;

    setChecking(true);
    setMessage("");

    try {
      const response = await fetch("/api/quiz/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ certSlug, moduleSlug, lessonSlug, answers }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error ?? "The answers could not be checked. Please try again.");
        return;
      }

      const byId: Record<string, QuestionResult> = {};
      for (const result of data.results as QuestionResult[]) byId[result.id] = result;
      setResults(byId);

      if (data.allCorrect) {
        markComplete(key);
      } else {
        setMessage("Some answers are not right yet. Read the lesson again and fix the ones marked.");
      }
    } catch {
      setMessage("The answers could not be checked. Check your connection and try again.");
    } finally {
      setChecking(false);
    }
  }

  if (questions.length === 0) {
    return (
      <section className="glass rounded-lg p-5 space-y-3">
        <h2 className="text-xl font-semibold">Finished reading?</h2>
        <p className="text-sm text-muted-foreground">This lesson has no questions yet, so reading it is enough.</p>
        {ready && done ? (
          <Link href={nextHref} className={buttonClasses({ variant: "success" })}>
            {nextLabel}
          </Link>
        ) : (
          <button type="button" onClick={() => markComplete(key)} className={buttonClasses({ variant: "primary" })}>
            Mark as read
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-4" aria-labelledby="quiz-title">
      <div>
        <h2 id="quiz-title" className="text-xl font-semibold">
          Check your understanding
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Answer every question correctly to complete this lesson.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {questions.map((question, index) => {
          const result = results[question.id];
          const border = result ? (result.correct ? "border-success" : "border-danger") : "border-transparent";

          return (
            <fieldset key={question.id} className={`glass rounded-lg border-2 p-5 space-y-3 ${border}`}>
              <legend className="sr-only">Question {index + 1}</legend>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Question {index + 1}</p>
              <p className="whitespace-pre-wrap text-sm font-medium">{question.question}</p>

              {question.type === "multiple-choice" && question.options ? (
                <div className="space-y-2">
                  {question.options.map((option) => {
                    const checked = answers[question.id] === option;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors ${
                          checked ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={option}
                          checked={checked}
                          onChange={() => setAnswer(question.id, option)}
                          className="mt-1"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  value={answers[question.id] ?? ""}
                  onChange={(event) => setAnswer(question.id, event.target.value)}
                  rows={2}
                  placeholder="Type your answer"
                  aria-label={`Answer to question ${index + 1}`}
                  className="w-full rounded-md border border-border bg-transparent p-3 font-mono text-sm outline-none focus:border-primary"
                />
              )}

              {result && (
                <p role="status" className={`text-sm ${result.correct ? "text-success" : "text-danger"}`}>
                  {result.correct ? "Correct. " + (result.explanation ?? "") : "Not correct yet. Try again."}
                </p>
              )}
            </fieldset>
          );
        })}

        {message && (
          <p role="alert" className="text-sm text-danger">
            {message}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {ready && done ? (
            <>
              <span role="status" className="rounded-md bg-success/15 px-3 py-2 text-sm font-semibold text-success">
                Lesson complete
              </span>
              <Link href={nextHref} className={buttonClasses({ variant: "success" })}>
                {nextLabel}
              </Link>
            </>
          ) : (
            <>
              <button
                type="submit"
                disabled={!answeredAll || checking}
                className={buttonClasses({ variant: "primary" })}
              >
                {checking ? "Checking…" : "Check answers"}
              </button>
              {!answeredAll && <span className="text-xs text-muted-foreground">Answer every question to continue.</span>}
              {wrongCount > 0 && answeredAll && (
                <span className="text-xs text-muted-foreground">
                  {wrongCount} {wrongCount === 1 ? "answer needs" : "answers need"} another try.
                </span>
              )}
            </>
          )}
        </div>
      </form>
    </section>
  );
}
