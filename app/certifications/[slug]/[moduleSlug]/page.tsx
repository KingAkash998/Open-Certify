import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {getOutline} from "@/lib/content";
import ModuleView from "@/components/module/ModuleView";
import type {ModuleViewData} from "@/components/module/ModuleView";

/*
   This page stays a SERVER component (it reads your data and handles
   "not found"). Everything that depends on the learner's progress lives
   in ModuleView.tsx, a client component, because progress is stored in
   the learner's browser.
*/
export const revalidate = 60;

type Params = Promise<{ slug: string; moduleSlug: string }>;

export async function generateMetadata({params}: { params: Params }): Promise<Metadata> {
    const {slug, moduleSlug} = await params;
    const cert = await getOutline(slug);
    const mod = cert?.modules?.find((m) => m.slug === moduleSlug);
    if (!cert || !mod) return {title: "Module not found"};
    return {
        title: `${mod.title} | ${cert.title}`,
        description: mod.description,
    };
}

export default async function ModulePage({params}: { params: Params }) {
    const {slug, moduleSlug} = await params;
    const cert = await getOutline(slug);

    if (!cert) notFound();

    const modules = cert.modules ?? [];
    const index = modules.findIndex((m) => m.slug === moduleSlug);

    if (index === -1) notFound();

    const currentModule = modules[index];
    const prev = modules[index - 1];
    const next = modules[index + 1];

    // only plain, serializable data is passed to the client component
    const data: ModuleViewData = {
        certSlug: cert.slug,
        certTitle: cert.title,
        moduleSlug: currentModule.slug,
        moduleOrder: currentModule.order,
        title: currentModule.title,
        description: currentModule.description,
        labsCount: Number(currentModule.labsCount) || 0,
        lessons: currentModule.lessons.map((lesson) => ({
            id: String(lesson.id),
            slug: lesson.slug,
            title: lesson.title,
            difficulty: String(lesson.difficulty),
            durationMinutes: Number(lesson.durationMinutes) || 0,
        })),
        prev: prev ? {slug: prev.slug, title: prev.title} : null,
        next: next ? {slug: next.slug, title: next.title} : null,
    };

    return (
        <>
            <ModuleView data={data}/>
        </>
    );
}