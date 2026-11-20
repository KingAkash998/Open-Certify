import { notFound, redirect } from "next/navigation";
import { getLessonContext } from "../lesson";
import ExerciseCard from "../exerciseCard";
import LabSummary from "../labSummary";
import styles from "../lesson.module.css";

/* ------------------------------------------------------------------
   lab/page.tsx  -  the hands-on part of the lesson

   Each coding exercise has its own editor. The progress card at the top
   counts the finished exercises and completes the lesson when all are done.
   A lesson without coding exercises has no lab, so we send it to Theory.
------------------------------------------------------------------- */

export default async function LabPage({
                                          params,
                                      }: {
    params: Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;
}) {
    const { slug, moduleSlug, lessonSlug } = await params;
    const ctx = getLessonContext(slug, moduleSlug, lessonSlug);
    if (!ctx) notFound();

    const { cert, module: currentModule, lesson, exercises, hasLab, base, nextHref, nextLabel } = ctx;
    if (!hasLab) redirect(`${base}/theory`);

    return (
        <div>
            <p className={styles.labIntro}>
                Apply what you learned. Write your code, run it, and use <strong>Check</strong> to test your
                solution. Hints are there if you get stuck.
            </p>

            <LabSummary
                certSlug={cert.slug}
                moduleSlug={currentModule.slug}
                lessonSlug={lesson.slug}
                exerciseIds={exercises.map((e) => e.id)}
                nextHref={nextHref}
                nextLabel={nextLabel}
            />

            <div className={styles.exercises}>
                {exercises.map((exercise, index) => (
                    <ExerciseCard
                        key={exercise.id}
                        certSlug={cert.slug}
                        moduleSlug={currentModule.slug}
                        lessonSlug={lesson.slug}
                        index={index}
                        exercise={exercise}
                    />
                ))}
            </div>
        </div>
    );
}