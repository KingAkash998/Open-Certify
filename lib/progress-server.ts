import { authDb } from "@/lib/auth/db";
import { getDb } from "@/lib/mongodb";

const KEY_PART = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// A progress key looks like "python/core-fundamentals-memory-model/variables-types-object-model-part-1"
export function parseProgressKey(key: unknown): { certSlug: string; moduleSlug: string; slug: string } | null {
  if (typeof key !== "string") return null;
  const parts = key.split("/");
  if (parts.length !== 3 || !parts.every((part) => KEY_PART.test(part))) return null;
  return { certSlug: parts[0], moduleSlug: parts[1], slug: parts[2] };
}

export async function getServerProgress(userId: string): Promise<Record<string, string>> {
  const { progress } = await authDb();
  const doc = await progress.findOne({ userId }, { projection: { _id: 0 } });
  return doc?.completed ?? {};
}

// Keeps the first completion date: $min leaves an earlier date alone and fills in a missing one.
export async function recordCompletion(userId: string, key: string): Promise<void> {
  const { progress } = await authDb();
  await progress.updateOne(
    { userId },
    { $min: { [`completed.${key}`]: new Date().toISOString() }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function resetServerProgress(userId: string): Promise<void> {
  const { progress } = await authDb();
  await progress.deleteOne({ userId });
}

// Whether a learner may be given credit for this item.
// - A lesson with questions is only credited by the quiz route, after every answer was right.
// - A lesson without questions is credited when the learner says they read it.
// - A lab is credited when the learner reports that every test passed. The code runs in the
//   browser, so this one cannot be verified by the server.
export async function canClaimCompletion(key: string): Promise<"lesson-with-quiz" | "claimable" | "unknown"> {
  const parsed = parseProgressKey(key);
  if (!parsed) return "unknown";

  const db = await getDb();
  const where = { certSlug: parsed.certSlug, moduleSlug: parsed.moduleSlug, slug: parsed.slug };

  const lesson = await db.collection("lessons").findOne(where, { projection: { _id: 0, "quizQuestions.id": 1 } });
  if (lesson) {
    const questions = (lesson.quizQuestions as unknown[] | undefined) ?? [];
    return questions.length === 0 ? "claimable" : "lesson-with-quiz";
  }

  const lab = await db.collection("labs").findOne(where, { projection: { _id: 1 } });
  return lab ? "claimable" : "unknown";
}
