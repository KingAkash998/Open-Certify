/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/learning/Callout";
import VideoPlayer from "@/components/ui/VideoPlayer";
import { CommonMistakes } from "@/components/learning/CommonMistakes";
import { FormulaBlock } from "@/components/learning/FormulaBlock";
import { WorkExample } from "@/components/learning/WorkedExample";
import { MCQCard } from "@/components/learning/MCQCard";
import { getLessonContext } from "@/lib/lesson";
import CompleteLesson from "@/components/lesson/CompleteLesson";
import styles from "@/components/lesson/lesson.module.css";

/*
   theory/page.tsx  -  the reading part of the lesson
   Objectives, the theory sections, common mistakes, the summary and the
   practice questions. At the end it either sends the learner to the Lab,
   or (for lessons without a lab) lets them mark the lesson complete.
*/
const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;

export default async function TheoryPage({
                                             params,
                                         }: {
    params: Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;
}) {
    const { slug, moduleSlug, lessonSlug } = await params;
    const ctx = getLessonContext(slug, moduleSlug, lessonSlug);
    if (!ctx) notFound();

    const { cert, module: currentModule, lesson, hasLab, base, nextHref, nextLabel, exercises } = ctx;

    const sections: any[] = (lesson as any).theory ?? [];
    const questions: any[] = (lesson as any).quizQuestions ?? [];

    return (
        <div className={styles.stack}>
            {lesson.videoUrl && <VideoPlayer url={lesson.videoUrl} title={lesson.title} />}

            {/* Objectives section starts here */}
            {lesson.objectives && lesson.objectives.length > 0 && (
                <div className={styles.card}>
                    <h2 className={styles.cardTitle}>Learning Objectives</h2>
                    <ul className={styles.list}>
                        {lesson.objectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Contents section starts here */}
            {sections.length > 2 && (
                <nav aria-label="On this page">
                    <h2 className={styles.cardTitle}>On this page</h2>
                    <ul className={styles.toc}>
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a href={`#section-${section.id}`}>{section.title}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}

            {/* Theory sections start here */}
            {sections.map((section) => (
                <section key={section.id} id={`section-${section.id}`} className={styles.section}>
                    <h2 className={styles.h2}>{section.title}</h2>
                    <p className={styles.text}>{section.content}</p>

                    {section.keyPoints && (
                        <Callout title="Key Points" type="note">
                            <ul className={styles.list}>
                                {section.keyPoints.map((kp: any, idx: number) => (
                                    <li key={idx}>{kp}</li>
                                ))}
                            </ul>
                        </Callout>
                    )}

                    {section.formulas?.map((formula: any, fidx: number) => (
                        <FormulaBlock key={fidx} formula={formula} />
                    ))}

                    {section.codeExamples?.map((codeEx: any, cidx: number) => (
                        <WorkExample key={cidx} example={codeEx} />
                    ))}
                </section>
            ))}

            {/* Common mistakes section starts here */}
            <CommonMistakes mistakes={(lesson as any).commonMistakes} />

            {/* Summary section starts here */}
            {lesson.keyTakeaways && (
                <Callout type="tip" title="Lesson Summary">
                    <ul className={styles.list}>
                        {lesson.keyTakeaways.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </Callout>
            )}

            {/* Practice questions section starts here */}
            {questions.length > 0 && (
                <section className={styles.section}>
                    <h2 className={styles.h2}>Practice &amp; Assessment</h2>

                    <div className={styles.stack}>
                        {questions.map((q: any, idx: number) => {
                            if (q.type === "multiple-choice") {
                                return (
                                    <MCQCard
                                        key={q.id || idx}
                                        questionNumber={idx + 1}
                                        data={{
                                            id: q.id,
                                            question: q.question,
                                            options: q.options || [],
                                            correctAnswerIndex:
                                                q.options?.findIndex((opt: string) => opt === q.answer) ?? 0,
                                            explanation: q.explanation,
                                        }}
                                    />
                                );
                            }

                            // short-answer, calculation, debugging ...
                            return (
                                <div key={q.id || idx} className={styles.qCard}>
                                    <p className={styles.qLabel}>
                                        Question {idx + 1} • {q.type}
                                    </p>
                                    <p className={styles.qText}>{q.question}</p>
                                    <details className={styles.reveal}>
                                        <summary>Show Answer &amp; Explanation</summary>
                                        <div className={styles.answerBox}>
                                            <p>
                                                <strong>Answer:</strong> {q.answer}
                                            </p>
                                            <p>{q.explanation}</p>
                                        </div>
                                    </details>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* What is next section starts here */}
            {hasLab ? (
                <div className={styles.next}>
                    <div>
                        <p className={styles.nextTitle}>Ready for the lab?</p>
                        <p className={styles.nextText}>
                            Put it into practice with {exercises.length}{" "}
                            {exercises.length === 1 ? "coding exercise" : "coding exercises"}. Finishing the lab
                            completes this lesson.
                        </p>
                    </div>
                    <Link href={`${base}/lab`} className={`${styles.btn} ${styles.btnPrimary}`}>
                        Continue to Lab
                        <svg viewBox="0 0 24 24" aria-hidden="true">{ARROW}</svg>
                    </Link>
                </div>
            ) : (
                <CompleteLesson
                    certSlug={cert.slug}
                    moduleSlug={currentModule.slug}
                    lessonSlug={lesson.slug}
                    nextHref={nextHref}
                    nextLabel={nextLabel}
                />
            )}
        </div>
    );
}