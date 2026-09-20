'use client';

import Link from 'next/link';
import { Menu, X, BookOpen } from 'lucide-react';
import { SidebarLesson } from './Sidebar';
import { useState } from 'react';

interface MobileNavigationProps {
  certificationTitle: string;
  certificationSlug: string;
  moduleTitle: string;
  moduleSlug: string;
  lessons: SidebarLesson[];
  currentLessonSlug: string;
}

export function MobileNavigation({
  certificationTitle,
  certificationSlug,
  moduleTitle,
  moduleSlug,
  lessons,
  currentLessonSlug,
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const activeLesson = lessons.find((l) => l.slug === currentLessonSlug);

  return (
    <div className="md:hidden w-full border-b border-border bg-surface px-4 py-3">
      {/* Mobile Bar Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs truncate max-w-[80%]">
          <BookOpen className="h-4 w-4 text-primary shrink-0" />
          <span className="font-medium text-foreground truncate">
            {activeLesson?.title || 'Lesson Navigation'}
          </span>
        </div>

        <button
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          className="p-1.5 rounded hover:bg-surface-muted text-muted-foreground hover:text-foreground focus:outline-none"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="mt-3 pt-3 border-t border-border space-y-4">
          <div className="text-xs space-y-1">
            <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider block">
              {certificationTitle}
            </span>
            <p className="font-semibold text-sm text-foreground">{moduleTitle}</p>
          </div>

          <nav className="space-y-1 text-xs max-h-60 overflow-y-auto">
            {lessons.map((les, idx) => {
              const isActive = les.slug === currentLessonSlug;
              return (
                <Link
                  key={les.id || idx}
                  href={`/certifications/${certificationSlug}/${moduleSlug}/${les.slug}`}
                  onClick={closeMenu}
                  className={`block px-3 py-2 rounded transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold border border-primary/30'
                      : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
                  }`}
                >
                  {idx + 1}. {les.title}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}