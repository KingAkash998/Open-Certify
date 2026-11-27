/* eslint-disable @typescript-eslint/no-explicit-any */
import { Callout } from "@/components/learning/Callout";
import { CommonMistakes } from "@/components/learning/CommonMistakes";
import { FormulaBlock } from "@/components/learning/FormulaBlock";
import { WorkExample } from "@/components/learning/WorkedExample";
import VideoPlayer from "@/components/ui/VideoPlayer";
import Quiz from "@/components/lesson/Quiz";
import type { PublicLesson } from "@/types/learning";
import styles from "./lesson.module.css";

interface LessonContentProps {
  certSlug: string;
  moduleSlug: string;
  lesson: PublicLesson;
  nextHref: string;
  nextLabel: string;
}

// The reading part of a lesson: video, objectives, theory, summary, and the quiz at the end.
export default function LessonContent({ certSlug, moduleSlug, lesson, nextHref, nextLabel }: LessonContentProps) {
  const sections: any[] = lesson.theory ?? [];

  return (
    <div className={styles.stack}>
      {lesson.videoUrl && <VideoPlayer url={lesson.videoUrl} title={lesson.title} />}

      {sections.length === 0 && (
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Coming soon</h2>
          <p className={styles.text}>The content for this lesson is being prepared.</p>
        </div>
      )}

      {/* Objectives section starts here */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Learning Objectives</h2>
          <ul className={styles.list}>
            {lesson.objectives.map((objective, i) => (
              <li key={i}>{objective}</li>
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
                {section.keyPoints.map((point: string, idx: number) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </Callout>
          )}

          {section.formulas?.map((formula: any, idx: number) => (
            <FormulaBlock key={idx} formula={formula} />
          ))}

          {section.codeExamples?.map((example: any, idx: number) => (
            <WorkExample key={idx} example={example} />
          ))}
        </section>
      ))}

      {/* Common mistakes section starts here */}
      <CommonMistakes mistakes={lesson.commonMistakes} />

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

      {/* Quiz section starts here */}
      {sections.length > 0 && (
        <Quiz
          certSlug={certSlug}
          moduleSlug={moduleSlug}
          lessonSlug={lesson.slug}
          questions={lesson.quizQuestions}
          nextHref={nextHref}
          nextLabel={nextLabel}
        />
      )}
    </div>
  );
}
