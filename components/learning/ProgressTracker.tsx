"use client";

import { useEffect } from "react";

interface ProgressTrackerProps {
  certSlug: string;
  moduleSlug: string;
  lessonSlug: string;
}

export function ProgressTracker({
  certSlug,
  moduleSlug,
  lessonSlug,
}: ProgressTrackerProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("active_cert_slug", certSlug);
      localStorage.setItem(`last_module_${certSlug}`, moduleSlug);
      localStorage.setItem(`last_lesson_${certSlug}`, lessonSlug);
    }
  }, [certSlug, moduleSlug, lessonSlug]);

  return null; // This component renders nothing in the UI
}