/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";

const PROGRESS_STORAGE_KEY = "open_certify_progress_v1";

export interface UserProgress {
  completedLessons: string[]; // lesson IDs
  completedLabs: string[]; // lab/exercise IDs
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    completedLabs: [],
  });

  useEffect(() => {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      try {
        setProgress(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse user progress", e);
      }
    }
  }, []);

  const saveProgress = (updated: UserProgress) => {
    setProgress(updated);
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
  };

  const markLessonComplete = (lessonId: string) => {
    if (progress.completedLessons.includes(lessonId)) return;
    const updated = {
      ...progress,
      completedLessons: [...progress.completedLessons, lessonId],
    };
    saveProgress(updated);
  };

  const markLabComplete = (labId: string) => {
    if (progress.completedLabs.includes(labId)) return;
    const updated = {
      ...progress,
      completedLabs: [...progress.completedLabs, labId],
    };
    saveProgress(updated);
  };

  const isLessonCompleted = (lessonId: string) =>
    progress.completedLessons.includes(lessonId);

  return {
    progress,
    markLessonComplete,
    markLabComplete,
    isLessonCompleted,
  };
}
