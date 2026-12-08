"use client";

import { useEffect, useTransition } from "react";
import { recordLessonViewAction } from "@/features/progress/actions";

export function RecordLessonView({ lessonId }: { lessonId: string }) {
  const [, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      await recordLessonViewAction(lessonId).catch(() => undefined);
    });
  }, [lessonId, startTransition]);

  return null;
}
