import { getOutline, getPublicLab, getPublicLesson } from "@/lib/content";
import type { PublicLab, PublicLesson } from "@/types/learning";

// One place that finds a lesson or a lab and everything around it (the module,
// the previous and next item, the links). Use it from server pages:
//
//   const ctx = await getLessonContext(slug, moduleSlug, itemSlug);
//   if (!ctx) notFound();
export async function getLessonContext(slug: string, moduleSlug: string, itemSlug: string) {
  const cert = await getOutline(slug);
  if (!cert) return null;

  const mod = cert.modules.find((m) => m.slug === moduleSlug);
  if (!mod) return null;

  const index = mod.lessons.findIndex((l) => l.slug === itemSlug);
  if (index === -1) return null;

  const item = mod.lessons[index];
  let lesson: PublicLesson | null = null;
  let lab: PublicLab | null = null;

  if (item.kind === "lab") {
    lab = await getPublicLab(slug, moduleSlug, itemSlug);
    if (!lab) return null;
  } else {
    lesson = await getPublicLesson(slug, moduleSlug, itemSlug);
    if (!lesson) return null;
  }

  const prev = mod.lessons[index - 1] ?? null;
  const next = mod.lessons[index + 1] ?? null;
  const moduleHref = `/certifications/${cert.slug}/${mod.slug}`;

  return {
    cert,
    module: mod,
    item,
    lesson,
    lab,
    index,
    prev,
    next,
    base: `${moduleHref}/${item.slug}`,
    prevHref: prev ? `${moduleHref}/${prev.slug}` : null,
    nextHref: next ? `${moduleHref}/${next.slug}` : moduleHref,
    nextLabel: next ? (next.kind === "lab" ? "Next: lab" : "Next lesson") : "Back to module",
  };
}
