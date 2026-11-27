import { getDb } from "@/lib/mongodb";
import { getYouTubeId } from "@/lib/video";
import type { ContentKind } from "@/lib/auth/db";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CATEGORIES = ["AI", "Backend", "Language", "Data Science", "Python", "Systems"];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const STATUSES = ["available", "coming-soon"];
const QUESTION_TYPES = ["multiple-choice", "short-answer", "code-output", "calculation", "coding", "debugging"];
const MAX_JSON_CHARS = 250_000;

export interface ChangeRequest {
  kind: ContentKind;
  action: "create" | "update" | "delete";
  certSlug: string;
  moduleSlug: string | null;
  slug: string | null;
  afterSlug: string | null;
  payload: Record<string, unknown> | null;
}

type Checked = { ok: true; doc: Record<string, unknown> } | { ok: false; error: string };
type Result = { ok: true } | { ok: false; error: string };

const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";
const isNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const isTextList = (value: unknown): value is string[] => Array.isArray(value) && value.every((v) => typeof v === "string");

function missing(p: Record<string, unknown>, fields: string[]) {
  return fields.find((field) => !isText(p[field]));
}

function pick(p: Record<string, unknown>, fields: string[]) {
  const doc: Record<string, unknown> = {};
  for (const field of fields) if (p[field] !== undefined) doc[field] = p[field];
  return doc;
}

function checkCertification(p: Record<string, unknown>): Checked {
  const bad = missing(p, ["id", "slug", "title", "shortDescription", "fullDescription", "iconName"]);
  if (bad) return fail(`"${bad}" is required and must be text.`);
  if (!SLUG.test(p.slug as string)) return fail('"slug" can only use lowercase letters, numbers, and dashes.');
  if (!CATEGORIES.includes(p.category as string)) return fail(`"category" must be one of: ${CATEGORIES.join(", ")}.`);
  if (!isNumber(p.estimatedHours) || p.estimatedHours < 0) return fail('"estimatedHours" must be a number.');
  if (!STATUSES.includes(p.status as string)) return fail('"status" must be "available" or "coming-soon".');

  return {
    ok: true,
    doc: pick(p, ["id", "slug", "title", "shortDescription", "fullDescription", "category", "estimatedHours", "status", "iconName"]),
  };
}

function checkModule(p: Record<string, unknown>): Checked {
  const bad = missing(p, ["id", "slug", "title", "description"]);
  if (bad) return fail(`"${bad}" is required and must be text.`);
  if (!SLUG.test(p.slug as string)) return fail('"slug" can only use lowercase letters, numbers, and dashes.');
  if (!isNumber(p.order)) return fail('"order" must be a number.');
  if (p.projectsCount !== undefined && !isNumber(p.projectsCount)) return fail('"projectsCount" must be a number.');

  const doc = pick(p, ["id", "slug", "certificationId", "title", "description", "order", "projectsCount"]);
  if (doc.projectsCount === undefined) doc.projectsCount = 0;
  if (doc.certificationId === undefined) doc.certificationId = "";
  return { ok: true, doc };
}

function checkQuestions(list: unknown): string | null {
  if (list === undefined) return null;
  if (!Array.isArray(list)) return '"quizQuestions" must be a list.';

  for (const [index, q] of list.entries()) {
    const label = `Question ${index + 1}`;
    if (!isObject(q)) return `${label} must be an object.`;
    if (!isText(q.id) || !isText(q.question) || !isText(q.answer) || !isText(q.explanation)) {
      return `${label} needs "id", "question", "answer", and "explanation" as text.`;
    }
    if (!QUESTION_TYPES.includes(q.type as string)) return `${label} has an unknown "type".`;
    if (q.type === "multiple-choice") {
      if (!isTextList(q.options) || q.options.length < 2) return `${label} needs at least two "options".`;
      if (!q.options.includes(q.answer as string)) return `${label}: "answer" must be exactly one of the options.`;
    }
    if (q.acceptedAnswers !== undefined && !isTextList(q.acceptedAnswers)) return `${label}: "acceptedAnswers" must be a list of text.`;
  }
  return null;
}

function checkLesson(p: Record<string, unknown>): Checked {
  const bad = missing(p, ["id", "slug", "title"]);
  if (bad) return fail(`"${bad}" is required and must be text.`);
  if (!SLUG.test(p.slug as string) || (p.slug as string).startsWith("lab-")) {
    return fail('"slug" can only use lowercase letters, numbers, and dashes, and a lesson slug cannot start with "lab-".');
  }
  if (!isNumber(p.durationMinutes) || p.durationMinutes <= 0) return fail('"durationMinutes" must be a number above 0.');
  if (!DIFFICULTIES.includes(p.difficulty as string)) return fail(`"difficulty" must be one of: ${DIFFICULTIES.join(", ")}.`);
  if (p.objectives !== undefined && !isTextList(p.objectives)) return fail('"objectives" must be a list of text.');
  if (p.videoUrl !== undefined && p.videoUrl !== "" && !getYouTubeId(p.videoUrl as string)) {
    return fail('"videoUrl" is not a valid YouTube link.');
  }

  if (p.theory !== undefined) {
    if (!Array.isArray(p.theory)) return fail('"theory" must be a list of sections.');
    for (const [index, section] of p.theory.entries()) {
      if (!isObject(section) || !isText(section.id) || !isText(section.title) || !isText(section.content)) {
        return fail(`Theory section ${index + 1} needs "id", "title", and "content" as text.`);
      }
    }
  }

  const questionError = checkQuestions(p.quizQuestions);
  if (questionError) return fail(questionError);

  const doc = pick(p, [
    "id", "slug", "title", "durationMinutes", "difficulty", "objectives", "overview", "videoUrl", "prerequisites",
    "partOf", "partIndex", "partCount", "theory", "quizQuestions", "keyTakeaways", "commonMistakes", "furtherLearning",
  ]);
  if (doc.objectives === undefined) doc.objectives = [];
  if (doc.videoUrl === "") delete doc.videoUrl;
  return { ok: true, doc };
}

function checkLab(p: Record<string, unknown>): Checked {
  const bad = missing(p, ["id", "slug", "title", "overview", "language", "starterCode"]);
  if (bad) return fail(`"${bad}" is required and must be text.`);
  if (!SLUG.test(p.slug as string) || !(p.slug as string).startsWith("lab-")) {
    return fail('A lab "slug" must start with "lab-" and use only lowercase letters, numbers, and dashes.');
  }
  if (!DIFFICULTIES.includes(p.difficulty as string)) return fail(`"difficulty" must be one of: ${DIFFICULTIES.join(", ")}.`);
  if (!isNumber(p.estimatedMinutes) || p.estimatedMinutes <= 0) return fail('"estimatedMinutes" must be a number above 0.');
  if (!isTextList(p.requirements) || p.requirements.length === 0) return fail('"requirements" must be a list with at least one item.');
  if (p.hints !== undefined && !isTextList(p.hints)) return fail('"hints" must be a list of text.');

  if (!Array.isArray(p.tests) || p.tests.length === 0) return fail('"tests" must be a list with at least one test.');
  for (const [index, test] of p.tests.entries()) {
    if (!isObject(test) || typeof test.expected !== "string" || test.expected === "") {
      return fail(`Test ${index + 1} needs "expected" as text.`);
    }
    if (test.stdin !== undefined && typeof test.stdin !== "string") return fail(`Test ${index + 1}: "stdin" must be text.`);
  }

  return {
    ok: true,
    doc: pick(p, [
      "id", "slug", "afterLesson", "title", "overview", "difficulty", "estimatedMinutes", "language", "scenario",
      "requirements", "starterCode", "hints", "solution", "tests",
    ]),
  };
}

// Checks a change before it is saved or sent to the owner, and returns a cleaned copy of the content.
export function validateChange(change: ChangeRequest): Checked {
  if (change.action === "delete") return { ok: true, doc: {} };
  if (!change.payload || !isObject(change.payload)) return fail("The content is missing.");
  if (JSON.stringify(change.payload).length > MAX_JSON_CHARS) return fail("The content is too large.");

  const checked =
    change.kind === "certification" ? checkCertification(change.payload)
    : change.kind === "module" ? checkModule(change.payload)
    : change.kind === "lesson" ? checkLesson(change.payload)
    : checkLab(change.payload);
  if (!checked.ok) return checked;

  if (change.action === "update" && checked.doc.slug !== change.slug) {
    return fail("The slug cannot be changed. Create a new item instead.");
  }
  return checked;
}

export function validateTarget(change: ChangeRequest): string | null {
  const parts = [change.certSlug, change.moduleSlug, change.slug, change.afterSlug];
  if (parts.some((part) => part !== null && part !== "" && !SLUG.test(part))) return "A slug in the request is not valid.";
  if (!SLUG.test(change.certSlug) && change.action !== "create") return "A certification is required.";
  if ((change.kind === "module" || change.kind === "lesson" || change.kind === "lab") && !SLUG.test(change.certSlug)) {
    return "Choose a certification first.";
  }
  if ((change.kind === "lesson" || change.kind === "lab") && !change.moduleSlug) return "Choose a module first.";
  if (change.action !== "create" && !change.slug) return "Choose what to change first.";
  return null;
}

async function rebuildItems(certSlug: string, moduleSlug: string) {
  const db = await getDb();
  const lessonFields = { _id: 0, id: 1, slug: 1, title: 1, difficulty: 1, durationMinutes: 1, overview: 1, videoUrl: 1, partIndex: 1, partCount: 1, order: 1 };
  const labFields = { _id: 0, id: 1, slug: 1, title: 1, difficulty: 1, estimatedMinutes: 1, overview: 1, order: 1 };

  const [lessons, labs] = await Promise.all([
    db.collection("lessons").find({ certSlug, moduleSlug }, { projection: lessonFields }).toArray(),
    db.collection("labs").find({ certSlug, moduleSlug }, { projection: labFields }).toArray(),
  ]);

  const entries = [
    ...lessons.map((l) => ({
      order: Number(l.order) || 0,
      item: {
        kind: "lesson",
        id: String(l.id),
        slug: l.slug,
        title: l.title,
        difficulty: String(l.difficulty),
        durationMinutes: Number(l.durationMinutes) || 0,
        overview: l.overview ?? "",
        hasVideo: Boolean(l.videoUrl),
        ...(l.partCount ? { partIndex: l.partIndex, partCount: l.partCount } : {}),
      },
    })),
    ...labs.map((l) => ({
      order: Number(l.order) || 0,
      item: {
        kind: "lab",
        id: String(l.id),
        slug: l.slug,
        title: l.title,
        difficulty: String(l.difficulty),
        durationMinutes: Number(l.estimatedMinutes) || 0,
        overview: l.overview ?? "",
        hasVideo: false,
      },
    })),
  ].sort((a, b) => a.order - b.order);

  await db
    .collection("modules")
    .updateOne({ certSlug, slug: moduleSlug }, { $set: { items: entries.map((e) => e.item), labsCount: labs.length } });
}

async function refreshModuleCount(certSlug: string) {
  const db = await getDb();
  const count = await db.collection("modules").countDocuments({ certSlug });
  await db.collection("certifications").updateOne({ slug: certSlug }, { $set: { totalModules: count } });
}

// Where a new lesson or lab goes: at the end, at the very start (afterSlug is ""), or right after another item.
async function placeAfter(certSlug: string, moduleSlug: string, afterSlug: string | null): Promise<number> {
  const db = await getDb();
  const filter = { certSlug, moduleSlug };
  const [lessons, labs] = await Promise.all([
    db.collection("lessons").find(filter, { projection: { _id: 0, slug: 1, order: 1 } }).toArray(),
    db.collection("labs").find(filter, { projection: { _id: 0, slug: 1, order: 1 } }).toArray(),
  ]);
  const all = [...lessons, ...labs].map((x) => ({ slug: x.slug as string, order: Number(x.order) || 0 })).sort((a, b) => a.order - b.order);

  if (all.length === 0) return 0;
  if (afterSlug === null) return all[all.length - 1].order + 1;
  if (afterSlug === "") return all[0].order - 1;

  const index = all.findIndex((x) => x.slug === afterSlug);
  if (index === -1) return all[all.length - 1].order + 1;
  const next = all[index + 1];
  return next ? (all[index].order + next.order) / 2 : all[index].order + 1;
}

// Saves a checked change to the database. Used when the owner saves directly and when the owner approves an admin's proposal.
export async function applyChange(change: ChangeRequest): Promise<Result> {
  const targetError = validateTarget(change);
  if (targetError) return fail(targetError);

  const checked = validateChange(change);
  if (!checked.ok) return checked;

  const db = await getDb();
  const { kind, action, certSlug, moduleSlug } = change;
  const doc = checked.doc;

  if (kind === "certification") {
    const certs = db.collection("certifications");
    if (action === "create") {
      if (await certs.findOne({ slug: doc.slug }, { projection: { _id: 1 } })) return fail("A certification with this slug already exists.");
      await certs.insertOne({ ...doc, totalModules: 0, order: await certs.countDocuments({}) });
    } else if (action === "update") {
      const result = await certs.updateOne({ slug: change.slug }, { $set: doc });
      if (result.matchedCount === 0) return fail("That certification no longer exists.");
    } else {
      await Promise.all(["lessons", "labs", "modules"].map((name) => db.collection(name).deleteMany({ certSlug: change.slug })));
      await certs.deleteOne({ slug: change.slug });
    }
    return { ok: true };
  }

  const cert = await db.collection("certifications").findOne({ slug: certSlug }, { projection: { _id: 1 } });
  if (!cert) return fail("That certification does not exist.");

  if (kind === "module") {
    const modules = db.collection("modules");
    if (action === "create") {
      if (await modules.findOne({ certSlug, slug: doc.slug }, { projection: { _id: 1 } })) return fail("A module with this slug already exists.");
      await modules.insertOne({ ...doc, certSlug, labsCount: 0, items: [] });
    } else if (action === "update") {
      const result = await modules.updateOne({ certSlug, slug: change.slug }, { $set: doc });
      if (result.matchedCount === 0) return fail("That module no longer exists.");
    } else {
      await Promise.all(["lessons", "labs"].map((name) => db.collection(name).deleteMany({ certSlug, moduleSlug: change.slug })));
      await modules.deleteOne({ certSlug, slug: change.slug });
    }
    await refreshModuleCount(certSlug);
    return { ok: true };
  }

  // Lessons and labs
  const parent = await db.collection("modules").findOne({ certSlug, slug: moduleSlug }, { projection: { _id: 1 } });
  if (!parent || !moduleSlug) return fail("That module does not exist.");

  const collection = db.collection(kind === "lesson" ? "lessons" : "labs");
  const key = { certSlug, moduleSlug };

  if (action === "create") {
    const taken =
      (await db.collection("lessons").findOne({ ...key, slug: doc.slug }, { projection: { _id: 1 } })) ||
      (await db.collection("labs").findOne({ ...key, slug: doc.slug }, { projection: { _id: 1 } }));
    if (taken) return fail("A lesson or lab with this slug already exists in this module.");

    await collection.insertOne({ ...doc, ...key, order: await placeAfter(certSlug, moduleSlug, change.afterSlug) });
  } else if (action === "update") {
    const existing = await collection.findOne({ ...key, slug: change.slug }, { projection: { _id: 0, order: 1 } });
    if (!existing) return fail("That item no longer exists.");
    await collection.replaceOne({ ...key, slug: change.slug }, { ...doc, ...key, order: existing.order });
  } else {
    await collection.deleteOne({ ...key, slug: change.slug });
  }

  await rebuildItems(certSlug, moduleSlug);
  return { ok: true };
}

// Reads one item so it can be edited. The helper fields are left out, because they are managed automatically.
export async function readContent(
  kind: ContentKind,
  certSlug: string,
  moduleSlug: string | null,
  slug: string,
): Promise<Record<string, unknown> | null> {
  const db = await getDb();

  if (kind === "certification") {
    const doc = await db.collection("certifications").findOne({ slug }, { projection: { _id: 0, order: 0, totalModules: 0 } });
    return doc;
  }
  if (kind === "module") {
    return db.collection("modules").findOne({ certSlug, slug }, { projection: { _id: 0, certSlug: 0, items: 0, labsCount: 0 } });
  }
  return db
    .collection(kind === "lesson" ? "lessons" : "labs")
    .findOne({ certSlug, moduleSlug, slug }, { projection: { _id: 0, certSlug: 0, moduleSlug: 0, order: 0 } });
}
