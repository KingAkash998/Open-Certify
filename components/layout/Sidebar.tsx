"use client";

import Link from "next/link";

export interface SidebarLesson {
  id: string;
  slug: string;
  title: string;
}

export interface SidebarProps {
  certificationTitle: string;
  certificationSlug: string;
  moduleTitle: string;
  moduleSlug: string;
  lessons: SidebarLesson[];
  currentLessonSlug: string;
}

export function Sidebar({
  certificationTitle,
  certificationSlug,
  moduleTitle,
  moduleSlug,
  lessons,
  currentLessonSlug,
}: SidebarProps) {
  return (
    <aside className="w-full space-y-4">
      {/* Module Overview Card */}
      <div className="p-4 rounded-lg border border-border bg-surface text-xs space-y-1.5">
        <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider block">
          {certificationTitle}
        </span>
        <p className="font-semibold text-sm text-foreground leading-snug">
          {moduleTitle}
        </p>
      </div>

      {/* Lesson Links Navigation */}
      <nav className="space-y-1 text-sm">
        <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
          Module Lessons
        </span>
        {lessons.map((les, idx) => {
          const isActive = les.slug === currentLessonSlug;
          return (
            <Link
              key={les.id || idx}
              href={`/certifications/${certificationSlug}/${moduleSlug}/${les.slug}`}
              className={`block px-3 py-2 rounded text-xs transition-colors font-medium ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/30 font-semibold"
                  : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
              }`}>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] opacity-60">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span className="truncate">{les.title}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
