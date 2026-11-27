import { cache } from "react";
import { getDb } from "@/lib/mongodb";
import type {
  Certification,
  CertificationOutline,
  Lab,
  Lesson,
  LessonOutline,
  Module,
  PublicLab,
  PublicLesson,
} from "@/types/learning";

// How the collections store the course content. A module keeps a small list of its
// lessons and labs (items). The full lesson or lab is its own document, so opening
// one never loads the rest of the course.
export type CertificationDoc = Omit<Certification, "modules"> & { order: number };
export type ModuleDoc = Omit<Module, "lessons" | "labs"> & { certSlug: string; items: LessonOutline[] };
export type LessonDoc = Lesson & { certSlug: string; moduleSlug: string; order: number };
export type LabDoc = Lab & { certSlug: string; moduleSlug: string; order: number };

const HIDE_ID = { _id: 0 } as const;

// Only the small fields a list or menu needs, never the lesson content
const LESSON_LIST_FIELDS = {
  _id: 0,
  id: 1,
  slug: 1,
  title: 1,
  difficulty: 1,
  durationMinutes: 1,
  overview: 1,
  videoUrl: 1,
  partIndex: 1,
  partCount: 1,
  certSlug: 1,
  moduleSlug: 1,
  order: 1,
} as const;

const LAB_LIST_FIELDS = {
  _id: 0,
  id: 1,
  slug: 1,
  title: 1,
  difficulty: 1,
  estimatedMinutes: 1,
  overview: 1,
  certSlug: 1,
  moduleSlug: 1,
  order: 1,
} as const;

function lessonToOutline(lesson: LessonDoc): LessonOutline {
  return {
    id: String(lesson.id),
    kind: "lesson",
    slug: lesson.slug,
    title: lesson.title,
    difficulty: String(lesson.difficulty),
    durationMinutes: Number(lesson.durationMinutes) || 0,
    overview: lesson.overview ?? "",
    hasVideo: Boolean(lesson.videoUrl),
    ...(lesson.partCount ? { partIndex: lesson.partIndex, partCount: lesson.partCount } : {}),
  };
}

function labToOutline(lab: LabDoc): LessonOutline {
  return {
    id: String(lab.id),
    kind: "lab",
    slug: lab.slug,
    title: lab.title,
    difficulty: String(lab.difficulty),
    durationMinutes: Number(lab.estimatedMinutes) || 0,
    overview: lab.overview ?? "",
    hasVideo: false,
  };
}

// A module normally carries its own list of lessons and labs (items). When it has none, for example
// because the database was filled by an older version of the seed, the list is built from the
// lessons and labs collections instead. Nothing in the database is changed.
async function loadMissingItems(modules: ModuleDoc[]): Promise<Map<string, LessonOutline[]>> {
  const result = new Map<string, LessonOutline[]>();
  const certSlugs = [...new Set(modules.filter((mod) => !mod.items || mod.items.length === 0).map((mod) => mod.certSlug))];
  if (certSlugs.length === 0) return result;

  const db = await getDb();
  const [lessons, labs] = await Promise.all([
    db.collection<LessonDoc>("lessons").find<LessonDoc>({ certSlug: { $in: certSlugs } }, { projection: LESSON_LIST_FIELDS }).toArray(),
    db.collection<LabDoc>("labs").find<LabDoc>({ certSlug: { $in: certSlugs } }, { projection: LAB_LIST_FIELDS }).toArray(),
  ]);

  const grouped = new Map<string, { order: number; item: LessonOutline }[]>();
  const add = (certSlug: string, moduleSlug: string, order: unknown, item: LessonOutline) => {
    const key = `${certSlug}/${moduleSlug}`;
    const list = grouped.get(key) ?? [];
    list.push({ order: Number(order) || 0, item });
    grouped.set(key, list);
  };

  for (const lesson of lessons) add(lesson.certSlug, lesson.moduleSlug, lesson.order, lessonToOutline(lesson));
  for (const lab of labs) add(lab.certSlug, lab.moduleSlug, lab.order, labToOutline(lab));

  for (const [key, list] of grouped) {
    result.set(key, list.sort((a, b) => a.order - b.order).map((entry) => entry.item));
  }
  return result;
}

async function loadOutlines(slug?: string): Promise<CertificationOutline[]> {
  const db = await getDb();
  const certFilter = slug ? { slug } : {};
  const childFilter = slug ? { certSlug: slug } : {};

  const [certs, modules] = await Promise.all([
    db
      .collection<CertificationDoc>("certifications")
      .find<CertificationDoc>(certFilter, { projection: HIDE_ID })
      .sort({ order: 1 })
      .toArray(),
    db
      .collection<ModuleDoc>("modules")
      .find<ModuleDoc>(childFilter, { projection: HIDE_ID })
      .sort({ order: 1 })
      .toArray(),
  ]);

  const fallback = await loadMissingItems(modules);

  return certs.map((cert) => ({
    id: cert.id,
    slug: cert.slug,
    title: cert.title,
    shortDescription: cert.shortDescription,
    fullDescription: cert.fullDescription,
    category: cert.category,
    estimatedHours: cert.estimatedHours,
    totalModules: cert.totalModules,
    status: cert.status,
    modules: modules
      .filter((mod) => mod.certSlug === cert.slug)
      .map((mod) => ({
        id: mod.id,
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        order: mod.order,
        labsCount: Number(mod.labsCount) || 0,
        lessons: mod.items?.length ? mod.items : (fallback.get(`${mod.certSlug}/${mod.slug}`) ?? []),
      })),
  }));
}

// The functions below are wrapped in cache(), so a page and its layout that
// both ask for the same thing only hit the database once per request.

export const getAllOutlines = cache(() => loadOutlines());

export const getOutline = cache(async (slug: string): Promise<CertificationOutline | null> => {
  const [outline] = await loadOutlines(slug);
  return outline ?? null;
});

export const getCertificationList = cache(async (): Promise<CertificationDoc[]> => {
  const db = await getDb();
  return db
    .collection<CertificationDoc>("certifications")
    .find<CertificationDoc>({}, { projection: HIDE_ID })
    .sort({ order: 1 })
    .toArray();
});

export const getLessonDoc = cache(
  async (certSlug: string, moduleSlug: string, lessonSlug: string): Promise<Lesson | null> => {
    const db = await getDb();
    const doc = await db
      .collection<LessonDoc>("lessons")
      .findOne<LessonDoc>({ certSlug, moduleSlug, slug: lessonSlug }, { projection: HIDE_ID });
    if (!doc) return null;

    const lesson: Partial<LessonDoc> = { ...doc };
    delete lesson.certSlug;
    delete lesson.moduleSlug;
    delete lesson.order;
    return lesson as Lesson;
  },
);

export const getLabDoc = cache(
  async (certSlug: string, moduleSlug: string, labSlug: string): Promise<Lab | null> => {
    const db = await getDb();
    const doc = await db
      .collection<LabDoc>("labs")
      .findOne<LabDoc>({ certSlug, moduleSlug, slug: labSlug }, { projection: HIDE_ID });
    if (!doc) return null;

    const lab: Partial<LabDoc> = { ...doc };
    delete lab.certSlug;
    delete lab.moduleSlug;
    delete lab.order;
    return lab as Lab;
  },
);

// What a browser may receive: the quiz questions without the answers
export async function getPublicLesson(
  certSlug: string,
  moduleSlug: string,
  lessonSlug: string,
): Promise<PublicLesson | null> {
  const lesson = await getLessonDoc(certSlug, moduleSlug, lessonSlug);
  if (!lesson) return null;

  const { quizQuestions = [], ...rest } = lesson;
  return {
    ...rest,
    quizQuestions: quizQuestions.map((q) => ({
      id: q.id,
      type: q.type,
      question: q.question,
      options: q.options,
    })),
  };
}

// The solution stays on the server until the learner asks for it
export async function getPublicLab(
  certSlug: string,
  moduleSlug: string,
  labSlug: string,
): Promise<PublicLab | null> {
  const lab = await getLabDoc(certSlug, moduleSlug, labSlug);
  if (!lab) return null;

  const rest: Partial<Lab> = { ...lab };
  delete rest.solution;
  return rest as PublicLab;
}
