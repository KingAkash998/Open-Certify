import { getDb } from "@/lib/mongodb";

export type SearchItemType = "certification" | "module" | "lesson";

export interface SearchItem {
  // Unique for every result, even when two results link to the same page
  id: string;
  type: SearchItemType;
  title: string;
  description: string;
  context: string;
  href: string;
  keywords: string;
}

interface CertRow {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  status: string;
}

interface ModuleRow {
  certSlug: string;
  slug: string;
  title: string;
  description: string;
}

interface LessonRow {
  certSlug: string;
  moduleSlug: string;
  slug: string;
  title: string;
  overview?: string;
  objectives?: string[];
}

// A small list of everything a visitor can search for. Built on the server,
// so the full lesson content never has to be sent to the browser.
export async function buildSearchIndex(): Promise<SearchItem[]> {
  const db = await getDb();

  const [certs, modules, lessons, labs] = await Promise.all([
    db
      .collection("certifications")
      .find<CertRow>({}, { projection: { _id: 0, slug: 1, title: 1, shortDescription: 1, fullDescription: 1, category: 1, status: 1 } })
      .sort({ order: 1 })
      .toArray(),
    db
      .collection("modules")
      .find<ModuleRow>({}, { projection: { _id: 0, certSlug: 1, slug: 1, title: 1, description: 1 } })
      .sort({ order: 1 })
      .toArray(),
    db
      .collection("lessons")
      .find<LessonRow>({}, { projection: { _id: 0, certSlug: 1, moduleSlug: 1, slug: 1, title: 1, overview: 1, objectives: 1 } })
      .sort({ order: 1 })
      .toArray(),
    db
      .collection("labs")
      .find<LessonRow>({}, { projection: { _id: 0, certSlug: 1, moduleSlug: 1, slug: 1, title: 1, overview: 1, scenario: 1 } })
      .sort({ order: 1 })
      .toArray(),
  ]);

  const certTitles = new Map<string, string>(certs.map((cert) => [cert.slug, cert.title]));
  const moduleTitles = new Map<string, string>(modules.map((mod) => [`${mod.certSlug}/${mod.slug}`, mod.title]));
  const items: SearchItem[] = [];

  for (const cert of certs) {
    items.push({
      id: `certification:${cert.slug}`,
      type: "certification",
      title: cert.title,
      description: cert.shortDescription,
      context: cert.category,
      href: cert.status === "available" ? `/certifications/${cert.slug}` : "/certifications",
      keywords: cert.fullDescription,
    });
  }

  for (const mod of modules) {
    items.push({
      id: `module:${mod.certSlug}/${mod.slug}`,
      type: "module",
      title: mod.title,
      description: mod.description,
      context: certTitles.get(mod.certSlug) ?? "",
      href: `/certifications/${mod.certSlug}/${mod.slug}`,
      keywords: "",
    });
  }

  for (const lesson of [...lessons, ...labs]) {
    const certTitle = certTitles.get(lesson.certSlug) ?? "";
    const moduleTitle = moduleTitles.get(`${lesson.certSlug}/${lesson.moduleSlug}`) ?? "";
    items.push({
      id: `lesson:${lesson.certSlug}/${lesson.moduleSlug}/${lesson.slug}`,
      type: "lesson",
      title: lesson.title,
      description: lesson.overview ?? "",
      context: `${certTitle} · ${moduleTitle}`,
      href: `/certifications/${lesson.certSlug}/${lesson.moduleSlug}/${lesson.slug}`,
      keywords: (lesson.objectives ?? []).join(" "),
    });
  }

  return items;
}
