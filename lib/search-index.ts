import { ALL_CERTIFICATIONS } from "@/data";

export type SearchItemType = "certification" | "module" | "lesson";

export interface SearchItem {
  type: SearchItemType;
  title: string;
  description: string;
  context: string;
  href: string;
  keywords: string;
}

// A small list of everything a visitor can search for. Built on the server,
// so the full lesson content never has to be sent to the browser.
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const cert of ALL_CERTIFICATIONS) {
    items.push({
      type: "certification",
      title: cert.title,
      description: cert.shortDescription,
      context: cert.category,
      href: cert.status === "available" ? `/certifications/${cert.slug}` : "/certifications",
      keywords: cert.fullDescription,
    });

    for (const mod of cert.modules) {
      items.push({
        type: "module",
        title: mod.title,
        description: mod.description,
        context: cert.title,
        href: `/certifications/${cert.slug}/${mod.slug}`,
        keywords: "",
      });

      for (const lesson of mod.lessons) {
        items.push({
          type: "lesson",
          title: lesson.title,
          description: lesson.overview ?? "",
          context: `${cert.title} · ${mod.title}`,
          href: `/certifications/${cert.slug}/${mod.slug}/${lesson.slug}`,
          keywords: (lesson.objectives ?? []).join(" "),
        });
      }
    }
  }

  return items;
}
