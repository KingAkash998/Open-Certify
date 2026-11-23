import { redirect } from "next/navigation";

/*
   /certifications/[slug]/[moduleSlug]/[lessonSlug]

   Every link in your site that points to a lesson (the module page, the
   certification page, the sidebar ...) keeps working: opening the lesson
   starts with its Theory tab.
*/
export default async function LessonIndexPage({
                                                  params,
                                              }: {
    params: Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;
}) {
    const { slug, moduleSlug, lessonSlug } = await params;
    redirect(`/certifications/${slug}/${moduleSlug}/${lessonSlug}/theory`);
}
