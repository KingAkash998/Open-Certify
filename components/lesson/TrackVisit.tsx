"use client";

import { useEffect } from "react";
import { setLastVisited } from "@/features/progress/progress";

// Remembers the last lesson that was opened, so the dashboard can offer "Continue".
export default function TrackVisit({
  certSlug,
  moduleSlug,
  lessonSlug,
}: {
  certSlug: string;
  moduleSlug: string;
  lessonSlug: string;
}) {
  useEffect(() => {
    setLastVisited(certSlug, moduleSlug, lessonSlug);
  }, [certSlug, moduleSlug, lessonSlug]);

  return null;
}
