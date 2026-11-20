/* eslint-disable @typescript-eslint/no-explicit-any */
import { getCertificationBySlug } from "@/data";

/* ------------------------------------------------------------------
   lib/lesson.ts
   One place that finds a lesson and prepares everything the layout,
   the Theory page and the Lab page need. Use it from server pages:

     const ctx = getLessonContext(slug, moduleSlug, lessonSlug);
     if (!ctx) notFound();
------------------------------------------------------------------- */

export interface ExerciseTest {
    name?: string;
    stdin?: string;
    expected: string;
    hidden?: boolean;
}

/** a plain, serializable exercise that can be sent to client components */
export interface ExerciseData {
    id: string;
    title: string;
    problem: string;
    requirements: string[];
    hints: string[];
    solution: string | null;
    starterCode: string;
    language: string;
    tests: ExerciseTest[];
}

const STARTERS: Record<string, string> = {
    python: "# Write your solution here\n",
    javascript: "// Write your solution here\n",
    typescript: "// Write your solution here\n",
    cpp: "#include <iostream>\n\nint main() {\n    // Write your solution here\n    return 0;\n}\n",
    c: "#include <stdio.h>\n\nint main(void) {\n    /* Write your solution here */\n    return 0;\n}\n",
    java: "public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}\n",
};

/**
 * Turns one raw coding exercise from your data into plain data for the editor.
 *
 * Optional fields you can add to an exercise in your data file:
 *   language:    "python" | "javascript" | "cpp" ...   (default "python")
 *   starterCode: the code the learner starts with
 *   tests:       [{ name, stdin, expected, hidden }]   (what the program must print)
 */
export function toExerciseData(ex: any, index: number, fallbackLanguage = "python"): ExerciseData {
    const language = typeof ex?.language === "string" ? ex.language : fallbackLanguage;
    const tests: ExerciseTest[] = Array.isArray(ex?.tests)
        ? ex.tests.map((t: any) => ({
            name: t?.name ? String(t.name) : undefined,
            stdin: t?.stdin !== undefined ? String(t.stdin) : undefined,
            expected: String(t?.expected ?? t?.output ?? ""),
            hidden: !!t?.hidden,
        }))
        : [];

    return {
        id: String(ex?.id ?? `exercise-${index + 1}`),
        title: String(ex?.title ?? `Exercise ${index + 1}`),
        problem: String(ex?.problem ?? ""),
        requirements: Array.isArray(ex?.requirements) ? ex.requirements.map(String) : [],
        hints: Array.isArray(ex?.hints) ? ex.hints.map(String) : [],
        solution: ex?.solution ? String(ex.solution) : null,
        starterCode:
            typeof ex?.starterCode === "string"
                ? ex.starterCode
                : (STARTERS[language.toLowerCase()] ?? "// Write your solution here\n"),
        language,
        tests,
    };
}

export function getLessonContext(slug: string, moduleSlug: string, lessonSlug: string) {
    const cert = getCertificationBySlug(slug);
    if (!cert) return null;

    const mod = cert.modules?.find((m) => m.slug === moduleSlug);
    if (!mod) return null;

    const index = mod.lessons.findIndex((l) => l.slug === lessonSlug);
    if (index === -1) return null;

    const lesson = mod.lessons[index];
    const prev = mod.lessons[index - 1] ?? null;
    const next = mod.lessons[index + 1] ?? null;

    const rawExercises: any[] = (lesson as any).codingExercises ?? [];
    const exercises = rawExercises.map((ex, i) => toExerciseData(ex, i));

    const base = `/certifications/${cert.slug}/${mod.slug}/${lesson.slug}`;

    return {
        cert,
        module: mod,
        lesson,
        index,
        prev,
        next,
        exercises,
        hasLab: exercises.length > 0,
        base,
        /** where the "continue" button goes when the lesson is finished */
        nextHref: next
            ? `/certifications/${cert.slug}/${mod.slug}/${next.slug}`
            : `/certifications/${cert.slug}/${mod.slug}`,
        nextLabel: next ? "Next lesson" : "Back to module",
    };
}