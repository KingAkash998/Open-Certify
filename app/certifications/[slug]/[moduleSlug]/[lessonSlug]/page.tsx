// /* eslint-disable @typescript-eslint/no-explicit-any */
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { getCertificationBySlug } from "@/data";
// import { AppShell } from "@/components/layout/AppShell";
// import { Button } from "@/components/ui/Button";
// import { MCQCard } from "@/components/interactive/MCQsCard";
// import { Callout } from "@/components/learning/Callout";
// import { CommonMistakes } from "@/components/learning/CommonMistakes";
// import { FormulaBlock } from "@/components/interactive/FormulaBlock";
// import { MobileNavigation } from "@/components/layout/MobileNavigation";
// import { WorkExample } from "@/components/interactive/WorkedExample";
// import { ProgressTracker } from "@/components/learning/ProgressTracker";
// import CodeEditor from "@/components/CodeEditor/Codeeditorlazy";
// export default async function LessonPage({
//                                              params,
//                                          }: {
//     params: Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;
// }) {
//     const { slug, moduleSlug, lessonSlug } = await params;
//
//     // Retrieve track dynamic data
//     const cert = getCertificationBySlug(slug);
//     if (!cert) notFound();
//
//     const currentModule = cert.modules?.find((m) => m.slug === moduleSlug);
//     if (!currentModule) notFound();
//
//     const currentLesson = currentModule.lessons.find(
//         (l) => l.slug === lessonSlug,
//     );
//     if (!currentLesson) notFound();
//
//     // Index calculations for Next/Previous links
//     const currentIndex = currentModule.lessons.findIndex(
//         (l) => l.slug === lessonSlug,
//     );
//     const prevLesson = currentModule.lessons[currentIndex - 1];
//     const nextLesson = currentModule.lessons[currentIndex + 1];
//
//
//
//     // Extract primary multiple-choice and coding exercise from lesson data
//
//     return (
//         <AppShell>
//             {/* Mobile Navigation Drawer (Visible on small screens) */}
//             <MobileNavigation
//                 certificationTitle={cert.title}
//                 certificationSlug={cert.slug}
//                 moduleTitle={currentModule.title}
//                 moduleSlug={currentModule.slug}
//                 lessons={currentModule.lessons}
//                 currentLessonSlug={currentLesson.slug}
//             />
//
//             <ProgressTracker certSlug={cert.slug} moduleSlug={currentModule.slug} lessonSlug={currentLesson.slug}/>
//
//             <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
//                 {/* Module Lessons Sidebar */}
//                 <aside className="lg:col-span-1 fixed space-y-4 hidden md:block">
//                     <div className="p-4 rounded-lg border border-border bg-surface text-xs space-y-2">
//             <span className="text-muted-foreground uppercase font-mono tracking-wider block">
//               {cert.title}
//             </span>
//                         <p className="font-semibold text-sm">{currentModule.title}</p>
//                     </div>
//
//                     <nav className="space-y-1 text-sm">
//                         {currentModule.lessons.map((les) => {
//                             const isActive = les.slug === currentLesson.slug;
//                             return (
//                                 <Link
//                                     key={les.id}
//                                     href={`/certifications/${cert.slug}/${currentModule.slug}/${les.slug}`}
//                                     className={`block px-3 py-2 rounded text-xs transition-colors ${
//                                         isActive
//                                             ? "bg-primary/10 text-primary font-medium border border-primary/30"
//                                             : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
//                                     }`}>
//                                     {les.title}
//                                 </Link>
//                             );
//                         })}
//                     </nav>
//                 </aside>
//
//                 {/* Lesson Content Area */}
//                 <article className="lg:col-span-3 relative md:left-[50%] max-w-3xl space-y-10">
//                     {/* Header */}
//                     <div className="space-y-2">
//             <span className="text-xs font-semibold text-primary uppercase tracking-wider">
//               {cert.category} • {currentModule.title}
//             </span>
//                         <h1 className="text-3xl font-bold tracking-tight">
//                             {currentLesson.title}
//                         </h1>
//                         <div className="flex items-center space-x-3 text-xs text-muted-foreground">
//                             <span>Difficulty: {currentLesson.difficulty}</span>
//                             <span>•</span>
//                             <span>{currentLesson.durationMinutes} mins</span>
//                         </div>
//                     </div>
//
//                     {/* Overview */}
//                     {currentLesson.overview && (
//                         <p className="text-sm leading-relaxed text-foreground/90">
//                             {currentLesson.overview}
//                         </p>
//                     )}
//
//                     {/* Objectives */}
//                     {currentLesson.objectives && currentLesson.objectives.length > 0 && (
//                         <div className="p-4 rounded-lg bg-surface border border-border space-y-2">
//                             <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
//                                 Learning Objectives
//                             </h3>
//                             <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
//                                 {currentLesson.objectives.map((obj, i) => (
//                                     <li key={i}>{obj}</li>
//                                 ))}
//                             </ul>
//                         </div>
//                     )}
//
//                     {/* Theory Sections */}
//                     {currentLesson.theory?.map((section: any) => (
//                         <section key={section.id} className="space-y-4">
//                             <h2 className="text-xl font-bold text-foreground">
//                                 {section.title}
//                             </h2>
//                             <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">
//                                 {section.content}
//                             </p>
//
//                             {/* Key Point Card */}
//                             {section.keyPoints && (
//                                 <Callout title="Key Points" type="note">
//                                     <ul className="list-disc mt-2 list-inside space-y-1 text-muted-foreground">
//                                         {section.keyPoints.map((kp: any, idx: number) => (
//                                             <li key={idx}>{kp}</li>
//                                         ))}
//                                     </ul>
//                                 </Callout>
//                             )}
//                             {/* Formula Section */}
//                             {section.formulas?.map((formula: any, fidx: number) => (
//                                 <FormulaBlock key={fidx} formula={formula} />
//                             ))}
//                             {/* Code Exemples */}
//                             {section.codeExamples?.map((codeEx: any, cidx: number) => (
//                                 <WorkExample key={cidx} example={codeEx} />
//                             ))}
//                         </section>
//                     ))}
//
//                     {/* --- INSERT COMMON MISTAKES HERE --- */}
//                     <CommonMistakes mistakes={currentLesson.commonMistakes} />
//
//                     {/* Key Takeaways Card */}
//                     {currentLesson.keyTakeaways && (
//                         <Callout type="tip" title="Lesson Summary">
//                             <ul className="list-disc list-inside text-xs space-y-1 mt-2">
//                                 {currentLesson.keyTakeaways.map((item, idx) => (
//                                     <li key={idx}>{item}</li>
//                                 ))}
//                             </ul>
//                         </Callout>
//                     )}
//
//                     {/* Practice Questions Section */}
//                     {currentLesson.practiceQuestions &&
//                         currentLesson.practiceQuestions.length > 0 && (
//                             <section className="space-y-6">
//                                 <h2 className="text-xl font-bold">Practice & Assessment</h2>
//
//                                 <div className="space-y-6">
//                                     {currentLesson.practiceQuestions.map(
//                                         (q: any, idx: number) => {
//                                             // If it's a multiple choice question, render the interactive card
//                                             if (q.type === "multiple-choice") {
//                                                 return (
//                                                     <MCQCard
//                                                         key={q.id || idx}
//                                                         questionNumber={idx + 1}
//                                                         data={{
//                                                             id: q.id,
//                                                             question: q.question,
//                                                             options: q.options || [],
//                                                             correctAnswerIndex:
//                                                                 q.options?.findIndex(
//                                                                     (opt: string) => opt === q.answer,
//                                                                 ) ?? 0,
//                                                             explanation: q.explanation,
//                                                         }}
//                                                     />
//                                                 );
//                                             }
//
//                                             // For short-answer, calculation, debugging, etc., render structured cards
//                                             return (
//                                                 <div
//                                                     key={q.id || idx}
//                                                     className="p-4 rounded-lg border border-border bg-surface space-y-3">
//                                                     <div className="flex items-center justify-between">
//                             <span className="text-xs font-mono uppercase text-primary font-semibold">
//                               Question {idx + 1} • {q.type}
//                             </span>
//                                                     </div>
//                                                     <p className="text-sm font-medium text-foreground">
//                                                         {q.question}
//                                                     </p>
//
//                                                     <details className="text-xs space-y-2 pt-2 border-t border-border">
//                                                         <summary className="cursor-pointer text-primary font-medium hover:underline">
//                                                             Show Answer & Explanation
//                                                         </summary>
//                                                         <div className="p-3 bg-surface-muted rounded space-y-1 mt-2">
//                                                             <p className="font-semibold text-foreground">
//                                                                 Answer: {q.answer}
//                                                             </p>
//                                                             <p className="text-muted-foreground">
//                                                                 {q.explanation}
//                                                             </p>
//                                                         </div>
//                                                     </details>
//                                                 </div>
//                                             );
//                                         },
//                                     )}
//                                 </div>
//                             </section>
//                         )}
//
//                     {/* Coding Exercises Section */}
//                     {currentLesson.codingExercises &&
//                         currentLesson.codingExercises.length > 0 && (
//                             <section className="space-y-6">
//                                 <h2 className="text-xl font-bold text-foreground">
//                                     Coding Exercises
//                                 </h2>
//
//                                 {currentLesson.codingExercises.map((ex: any, idx: number) => (
//                                     <div
//                                         key={ex.id || idx}
//                                         className="p-5 rounded-lg border border-border bg-surface space-y-4">
//                                         {/* Exercise Header */}
//                                         <div className="space-y-1">
//                       <span className="text-xs font-mono uppercase text-primary font-semibold">
//                         Exercise {idx + 1}
//                       </span>
//                                             <h3 className="text-lg font-bold">{ex.title}</h3>
//                                             <p className="text-xs text-muted-foreground leading-relaxed">
//                                                 {ex.problem}
//                                             </p>
//                                         </div>
//
//                                         {/* Requirements Bullet List */}
//                                         {ex.requirements && ex.requirements.length > 0 && (
//                                             <div className="p-3 bg-surface-muted rounded border border-white/30 space-y-1.5">
//                         <span className="text-xs font-semibold text-foreground block">
//                           Requirements:
//                         </span>
//                                                 <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
//                                                     {ex.requirements.map((req: string, rIdx: number) => (
//                                                         <li key={rIdx}>{req}</li>
//                                                     ))}
//                                                 </ul>
//                                             </div>
//                                         )}
//
//                                         {/*Code Editor Component*/}
//
//                                         <CodeEditor
//                                             language="python"
//                                             tests={[{ name: "prints Hello", expected: "Hello" }]}
//                                         />
//
//                                         {/* Collapsible Hints & Solution */}
//                                         {(ex.hints || ex.solution) && (
//                                             <details className="text-xs text-muted-foreground pt-2">
//                                                 <summary className="cursor-pointer font-medium text-primary hover:underline">
//                                                     Need a Hint or Solution?
//                                                 </summary>
//                                                 <div className="mt-2 p-3 bg-surface-muted rounded space-y-2 font-mono">
//                                                     {ex.hints?.map((hint: string, hIdx: number) => (
//                                                         <p key={hIdx} className="text-amber-400">
//                                                             💡 Hint: {hint}
//                                                         </p>
//                                                     ))}
//                                                     {ex.solution && (
//                                                         <pre className="p-2 bg-zinc-950 text-zinc-200 rounded text-[11px] overflow-x-auto whitespace-pre">
//                               <code>{ex.solution}</code>
//                             </pre>
//                                                     )}
//                                                 </div>
//                                             </details>
//                                         )}
//                                     </div>
//                                 ))}
//                             </section>
//                         )}
//
//                     {/* Navigation Controls */}
//                     <div className="pt-6 border-t border-border flex justify-between items-center">
//                         {prevLesson ? (
//                             <Link
//                                 href={`/certifications/${cert.slug}/${currentModule.slug}/${prevLesson.slug}`}>
//                                 <Button variant="secondary" size="sm">
//                                     ← Previous Lesson
//                                 </Button>
//                             </Link>
//                         ) : (
//                             <div />
//                         )}
//
//                         {nextLesson ? (
//                             <Link
//                                 href={`/certifications/${cert.slug}/${currentModule.slug}/${nextLesson.slug}`}>
//                                 <Button variant="success" size="sm">
//                                     Next Lesson →
//                                 </Button>
//                             </Link>
//                         ) : (
//                             <Link href={`/certifications/${cert.slug}/${currentModule.slug}`}>
//                                 <Button variant="primary" size="sm">
//                                     Complete Module ✓
//                                 </Button>
//                             </Link>
//                         )}
//                     </div>
//                 </article>
//             </div>
//         </AppShell>
//     );
// }
import { redirect } from "next/navigation";

/* ------------------------------------------------------------------
   /certifications/[slug]/[moduleSlug]/[lessonSlug]

   Every link in your site that points to a lesson (the module page, the
   certification page, the sidebar ...) keeps working: opening the lesson
   starts with its Theory tab.
------------------------------------------------------------------- */

export default async function LessonIndexPage({
                                                  params,
                                              }: {
    params: Promise<{ slug: string; moduleSlug: string; lessonSlug: string }>;
}) {
    const { slug, moduleSlug, lessonSlug } = await params;
    redirect(`/certifications/${slug}/${moduleSlug}/${lessonSlug}/theory`);
}
