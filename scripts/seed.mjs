// Copies the course files in data/ into MongoDB.
//
//   npm run seed            writes to the database
//   npm run seed -- --dry   only checks the files and prints what would be written
//
// While copying, the script also:
//   - splits long lessons into parts (a lesson with more than 3 theory sections)
//   - places each lab right after the lesson it belongs to
//   - stores a small list of a module's lessons and labs inside the module itself,
//     so menus and lists never have to load the lessons
//
// Running it again updates what is already there, and removes lessons, labs and
// modules that no longer exist in the files.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";
import { MongoClient } from "mongodb";

const require = createRequire(import.meta.url);
const root = process.cwd();
const dryRun = process.argv.includes("--dry");

const MAX_SECTIONS_PER_PART = 3;

// The course files are TypeScript, so each one is converted to plain JavaScript in memory first
const loaded = new Map();

function findFile(base) {
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  throw new Error(`Cannot find ${base}`);
}

function load(file) {
  if (loaded.has(file)) return loaded.get(file).exports;

  const source = fs.readFileSync(file, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: file,
  });

  const mod = { exports: {} };
  loaded.set(file, mod);

  const localRequire = (spec) => {
    if (spec.startsWith("@/")) return load(findFile(path.join(root, spec.slice(2))));
    if (spec.startsWith(".")) return load(findFile(path.resolve(path.dirname(file), spec)));
    return require(spec);
  };

  new Function("require", "module", "exports", outputText)(localRequire, mod, mod.exports);
  return mod.exports;
}

// Cuts a list into n pieces of nearly equal size, keeping the order
function chunk(list, n) {
  const base = Math.floor(list.length / n);
  const extra = list.length % n;
  const pieces = [];
  let start = 0;
  for (let i = 0; i < n; i++) {
    const size = base + (i < extra ? 1 : 0);
    pieces.push(list.slice(start, start + size));
    start += size;
  }
  return pieces;
}

function withoutPart(question) {
  const { part, ...rest } = question;
  return rest;
}

// Turns one lesson into one or more lessons. Short lessons stay as they are.
function splitLesson(lesson, warnings) {
  const sections = lesson.theory ?? [];
  const questions = lesson.quizQuestions ?? [];
  const partCount = Math.max(1, Math.ceil(sections.length / MAX_SECTIONS_PER_PART));

  if (partCount === 1) {
    return [{ ...lesson, quizQuestions: questions.map(withoutPart) }];
  }

  const sectionGroups = chunk(sections, partCount);
  const objectiveGroups = chunk(lesson.objectives ?? [], partCount);
  const totalChars = sections.reduce((sum, s) => sum + JSON.stringify(s).length, 0) || 1;

  return sectionGroups.map((group, i) => {
    const number = i + 1;
    const isFirst = number === 1;
    const isLast = number === partCount;
    const groupChars = group.reduce((sum, s) => sum + JSON.stringify(s).length, 0);

    const partQuestions = questions
      .filter((q, index) => {
        const target = q.part ?? Math.floor((index * partCount) / questions.length) + 1;
        return Math.min(Math.max(target, 1), partCount) === number;
      })
      .map(withoutPart);

    if (partQuestions.length === 0) {
      warnings.push(`${lesson.slug} part ${number} has no quiz questions`);
    }

    const part = {
      id: `${lesson.id}-p${number}`,
      slug: `${lesson.slug}-part-${number}`,
      title: `${lesson.title}: Part ${number} of ${partCount}`,
      durationMinutes: Math.max(5, Math.round((lesson.durationMinutes * groupChars) / totalChars / 5) * 5),
      difficulty: lesson.difficulty,
      objectives: objectiveGroups[i],
      overview: isFirst && lesson.overview ? lesson.overview : `Covers: ${group.map((s) => s.title).join("; ")}.`,
      partOf: lesson.slug,
      partIndex: number,
      partCount,
      theory: group,
      quizQuestions: partQuestions,
    };

    if (isFirst && lesson.videoUrl) part.videoUrl = lesson.videoUrl;
    if (isFirst && lesson.prerequisites) part.prerequisites = lesson.prerequisites;
    if (isLast) {
      if (lesson.keyTakeaways) part.keyTakeaways = lesson.keyTakeaways;
      if (lesson.commonMistakes) part.commonMistakes = lesson.commonMistakes;
      if (lesson.furtherLearning) part.furtherLearning = lesson.furtherLearning;
    }
    if (part.objectives.length === 0) delete part.objectives;
    return part;
  });
}

const { ALL_CERTIFICATIONS } = load(path.join(root, "data", "index.ts"));

const certDocs = [];
const moduleDocs = [];
const lessonDocs = [];
const labDocs = [];
const warnings = [];

ALL_CERTIFICATIONS.forEach((cert, certIndex) => {
  const { modules = [], ...certFields } = cert;
  certDocs.push({ ...certFields, order: certIndex });

  for (const mod of modules) {
    const { lessons = [], labs = [], ...moduleFields } = mod;
    const items = [];
    const usedLabs = new Set();

    for (const lesson of lessons) {
      for (const part of splitLesson(lesson, warnings)) {
        items.push({
          kind: "lesson",
          id: String(part.id),
          slug: part.slug,
          title: part.title,
          difficulty: String(part.difficulty),
          durationMinutes: Number(part.durationMinutes) || 0,
          overview: part.overview ?? "",
          hasVideo: Boolean(part.videoUrl),
          ...(part.partCount ? { partIndex: part.partIndex, partCount: part.partCount } : {}),
        });
        lessonDocs.push({ ...part, certSlug: cert.slug, moduleSlug: mod.slug, order: items.length - 1 });
      }

      for (const lab of labs.filter((l) => l.afterLesson === lesson.slug)) {
        usedLabs.add(lab.slug);
        items.push({
          kind: "lab",
          id: String(lab.id),
          slug: lab.slug,
          title: lab.title,
          difficulty: String(lab.difficulty),
          durationMinutes: Number(lab.estimatedMinutes) || 0,
          overview: lab.overview ?? "",
          hasVideo: false,
        });
        labDocs.push({ ...lab, certSlug: cert.slug, moduleSlug: mod.slug, order: items.length - 1 });
      }
    }

    for (const lab of labs) {
      if (!usedLabs.has(lab.slug)) {
        throw new Error(`Lab ${lab.slug} says it comes after "${lab.afterLesson}", but that lesson does not exist in ${mod.slug}`);
      }
    }

    moduleDocs.push({ ...moduleFields, labsCount: labs.length, certSlug: cert.slug, items });
  }
});

console.log(
  `Found ${certDocs.length} certifications, ${moduleDocs.length} modules, ${lessonDocs.length} lessons (after splitting), ${labDocs.length} labs.`,
);
for (const warning of warnings) console.warn(`Warning: ${warning}`);

if (dryRun) {
  const first = moduleDocs[0];
  if (first) {
    console.log(`\nOrder in ${first.slug}:`);
    first.items.forEach((item, i) => console.log(`  ${String(i + 1).padStart(2)}. [${item.kind}] ${item.title} (${item.durationMinutes} min)`));
  }
  console.log("\nDry run: nothing was written.");
  process.exit(0);
}

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is missing. Add it to .env.local and run: npm run seed");
  process.exit(1);
}

const client = new MongoClient(process.env.MONGODB_URI, { ignoreUndefined: true });

async function upsertAll(collection, docs, keyFields) {
  if (docs.length === 0) return;
  await collection.bulkWrite(
    docs.map((doc) => ({
      replaceOne: {
        filter: Object.fromEntries(keyFields.map((field) => [field, doc[field]])),
        replacement: doc,
        upsert: true,
      },
    })),
  );
}

try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB ?? "open-certify");

  const certifications = db.collection("certifications");
  const modules = db.collection("modules");
  const lessons = db.collection("lessons");
  const labs = db.collection("labs");

  await certifications.createIndex({ slug: 1 }, { unique: true });
  await modules.createIndex({ certSlug: 1, slug: 1 }, { unique: true });
  await lessons.createIndex({ certSlug: 1, moduleSlug: 1, slug: 1 }, { unique: true });
  await labs.createIndex({ certSlug: 1, moduleSlug: 1, slug: 1 }, { unique: true });

  await upsertAll(certifications, certDocs, ["slug"]);
  await upsertAll(modules, moduleDocs, ["certSlug", "slug"]);
  await upsertAll(lessons, lessonDocs, ["certSlug", "moduleSlug", "slug"]);
  await upsertAll(labs, labDocs, ["certSlug", "moduleSlug", "slug"]);

  // Remove anything that was deleted from the files, including the old whole lessons that are now split into parts
  for (const cert of certDocs) {
    const moduleSlugs = moduleDocs.filter((m) => m.certSlug === cert.slug).map((m) => m.slug);
    await modules.deleteMany({ certSlug: cert.slug, slug: { $nin: moduleSlugs } });

    for (const [collection, docs] of [[lessons, lessonDocs], [labs, labDocs]]) {
      for (const moduleSlug of moduleSlugs) {
        const slugs = docs.filter((d) => d.certSlug === cert.slug && d.moduleSlug === moduleSlug).map((d) => d.slug);
        await collection.deleteMany({ certSlug: cert.slug, moduleSlug, slug: { $nin: slugs } });
      }
      await collection.deleteMany({ certSlug: cert.slug, moduleSlug: { $nin: moduleSlugs } });
    }
  }

  console.log("Done. The database now matches the course files.");
} finally {
  await client.close();
}
