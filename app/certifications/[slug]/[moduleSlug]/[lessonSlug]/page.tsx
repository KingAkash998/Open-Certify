import { notFound } from "next/navigation";
import { getLessonContext } from "@/lib/lesson";
import LessonContent from "@/components/lesson/LessonContent";
import LabView from "@/components/lesson/LabView";

type Params = Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;

// A lesson or a lab: both open at the same address, and the content decides which one is shown.
export default async function LessonPage({ params }: { params: Params }) {
  const { slug, moduleSlug, lessonSlug } = await params;
  const ctx = await getLessonContext(slug, moduleSlug, lessonSlug);
  if (!ctx) notFound();

  const { cert, module: currentModule, lesson, lab, nextHref, nextLabel } = ctx;

  if (lab) {
    return (
      <LabView
        certSlug={cert.slug}
        moduleSlug={currentModule.slug}
        lab={lab}
        nextHref={nextHref}
        nextLabel={nextLabel}
      />
    );
  }

  if (!lesson) notFound();

  return (
    <LessonContent
      certSlug={cert.slug}
      moduleSlug={currentModule.slug}
      lesson={lesson}
      nextHref={nextHref}
      nextLabel={nextLabel}
    />
  );
}
