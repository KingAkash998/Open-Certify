import type { LessonQuizQuestion } from "@/types/learning";

export interface QuestionResult {
  id: string;
  correct: boolean;
  // Shown only for a correct answer, so a wrong one never leaks the right one
  explanation?: string;
}

export interface QuizResult {
  results: QuestionResult[];
  allCorrect: boolean;
}

// Makes "True False", "true  false" and "True false." compare as equal
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.;:,!?]+$/, "")
    .trim();
}

function isCorrect(question: LessonQuizQuestion, given: string) {
  const accepted = [question.answer, ...(question.acceptedAnswers ?? [])].map(normalize);
  return accepted.includes(normalize(given));
}

// Checks every answer on the server, where the right answers are kept
export function gradeQuiz(questions: LessonQuizQuestion[], answers: Record<string, string>): QuizResult {
  const results = questions.map((question) => {
    const correct = isCorrect(question, answers[question.id] ?? "");
    return {
      id: question.id,
      correct,
      ...(correct ? { explanation: question.explanation } : {}),
    };
  });

  return { results, allCorrect: results.length > 0 && results.every((r) => r.correct) };
}
