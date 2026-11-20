"use client";

import {useState} from "react";
import CodeEditor from "@/components/CodeEditor/Codeeditorlazy";
import {exerciseKey, markComplete, markIncomplete, useProgress} from "./progress";
import type {ExerciseData} from "./lesson";
import styles from "./lesson.module.css";

/* ------------------------------------------------------------------
   ExerciseCard.tsx  -  one coding exercise in the Lab
   - the problem and requirements
   - the code editor (saves the learner's code, runs the tests)
   - hints that reveal one by one, and a solution behind a confirmation
   - completion is saved: automatically when every test passes, or with a
     button for exercises that have no tests
------------------------------------------------------------------- */

export default function ExerciseCard({
                                         certSlug,
                                         moduleSlug,
                                         lessonSlug,
                                         index,
                                         exercise,
                                     }: {
    certSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    index: number;
    exercise: ExerciseData;
}) {
    const key = exerciseKey(certSlug, moduleSlug, lessonSlug, exercise.id);
    const {completed, ready} = useProgress();
    const done = key in completed;
    const hasTests = exercise.tests.length > 0;

    const [hintsShown, setHintsShown] = useState(0);
    const [showSolution, setShowSolution] = useState(false);

    const revealSolution = () => {
        const ok = window.confirm(
            "Are you sure? Trying a little longer helps you learn more. You can still view the solution afterwards."
        );
        if (ok) setShowSolution(true);
    };

    return (
        <article className={`${styles.exercise} ${done ? styles.exerciseDone : ""}`}>
            <div className={styles.exHead}>
                <div>
                    <p className={styles.eyebrow}>Exercise {index + 1}</p>
                    <h3 className={styles.exTitle}>{exercise.title}</h3>
                </div>
                <span className={`${styles.exStatus} ${done ? styles.exStatusDone : ""}`}>
          {ready && done ? "Completed" : "To do"}
        </span>
            </div>

            {exercise.problem && <p className={styles.problem}>{exercise.problem}</p>}

            {exercise.requirements.length > 0 && (
                <div className={styles.reqs}>
                    <strong>Requirements</strong>
                    <ul>
                        {exercise.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div className={styles.editorBox}>
                <CodeEditor
                    language={exercise.language}
                    starterCode={exercise.starterCode}
                    storageKey={key}
                    tests={hasTests ? exercise.tests : undefined}
                    height={340}
                    onPassed={() => markComplete(key)}
                />
            </div>

            {/* exercises without tests cannot be checked automatically */}
            {!hasTests && (
                <div className={styles.exFooter}>
                    {done ? (
                        <>
              <span className={styles.doneBadge} role="status">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path pathLength={1} d="m5 12.5 4.5 4.5L19 7.5"/>
                </svg>
                Exercise complete
              </span>
                            <button type="button" className={styles.linkBtn} onClick={() => markIncomplete(key)}>
                                Undo
                            </button>
                        </>
                    ) : (
                        <button
                            type="button"
                            className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}
                            onClick={() => markComplete(key)}
                        >
                            Mark exercise complete
                        </button>
                    )}
                </div>
            )}

            {(exercise.hints.length > 0 || exercise.solution) && (
                <div className={styles.help}>
                    {hintsShown > 0 && (
                        <ul className={styles.hintList}>
                            {exercise.hints.slice(0, hintsShown).map((hint, i) => (
                                <li key={i} className={styles.hint}>
                                    <span className={styles.hintLabel}>Hint {i + 1}:</span>
                                    {hint}
                                </li>
                            ))}
                        </ul>
                    )}

                    <div className={styles.helpRow}>
                        {hintsShown < exercise.hints.length && (
                            <button
                                type="button"
                                className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}
                                onClick={() => setHintsShown((n) => n + 1)}
                            >
                                {hintsShown === 0 ? "Need a hint?" : "Show another hint"} ({hintsShown}/
                                {exercise.hints.length})
                            </button>
                        )}
                        {exercise.solution && !showSolution && (
                            <button
                                type="button"
                                className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}
                                onClick={revealSolution}
                            >
                                Show solution
                            </button>
                        )}
                    </div>

                    {exercise.solution && showSolution && (
                        <pre className={styles.solution}>
              <code>{exercise.solution}</code>
            </pre>
                    )}
                </div>
            )}
        </article>
    );
}
