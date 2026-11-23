import { ALL_CERTIFICATIONS, getCertificationBySlug } from "@/data";
import type {
  Certification,
  CertificationOutline,
  ModuleOutline,
} from "@/types/learning";

// Turns a full certification into the small version that client components can receive.
export function toOutline(cert: Certification): CertificationOutline {
  const modules: ModuleOutline[] = (cert.modules ?? []).map((mod) => ({
    id: mod.id,
    slug: mod.slug,
    title: mod.title,
    description: mod.description,
    order: mod.order,
    labsCount: Number(mod.labsCount) || 0,
    lessons: mod.lessons.map((lesson) => ({
      id: String(lesson.id),
      slug: lesson.slug,
      title: lesson.title,
      difficulty: String(lesson.difficulty),
      durationMinutes: Number(lesson.durationMinutes) || 0,
      overview: lesson.overview ?? "",
      hasVideo: Boolean(lesson.videoUrl),
    })),
  }));

  return {
    id: cert.id,
    slug: cert.slug,
    title: cert.title,
    shortDescription: cert.shortDescription,
    fullDescription: cert.fullDescription,
    category: cert.category,
    estimatedHours: cert.estimatedHours,
    totalModules: cert.totalModules,
    status: cert.status,
    modules,
  };
}

export function getAllOutlines(): CertificationOutline[] {
  return ALL_CERTIFICATIONS.map(toOutline);
}

export function getOutlineBySlug(slug: string): CertificationOutline | null {
  const cert = getCertificationBySlug(slug);
  return cert ? toOutline(cert) : null;
}
