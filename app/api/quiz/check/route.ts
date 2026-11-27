import { NextResponse } from "next/server";
import { getLessonDoc } from "@/lib/content";
import { gradeQuiz } from "@/lib/quiz";
import { getCurrentUser } from "@/lib/auth/session";
import { recordCompletion } from "@/lib/progress-server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The request could not be read." }, { status: 400 });
  }

  const { certSlug, moduleSlug, lessonSlug, answers } = body;
  if (
    typeof certSlug !== "string" ||
    typeof moduleSlug !== "string" ||
    typeof lessonSlug !== "string" ||
    typeof answers !== "object" ||
    answers === null
  ) {
    return NextResponse.json({ error: "Missing information." }, { status: 400 });
  }

  // Keep only short text answers
  const given: Record<string, string> = {};
  for (const [id, value] of Object.entries(answers as Record<string, unknown>)) {
    if (typeof value === "string") given[id] = value.slice(0, 500);
  }

  try {
    const lesson = await getLessonDoc(certSlug, moduleSlug, lessonSlug);
    if (!lesson) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

    const result = gradeQuiz(lesson.quizQuestions ?? [], given);

    // For a signed-in learner, the server itself saves the completion, because it saw every answer being right
    if (result.allCorrect) {
      const user = await getCurrentUser();
      if (user) await recordCompletion(user.id, `${certSlug}/${moduleSlug}/${lessonSlug}`);
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "The answers could not be checked right now." }, { status: 500 });
  }
}
