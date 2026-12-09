"use client";

import { useEffect, useTransition } from "react";
import { recordLessonViewAction } from "@/features/progress/actions";

export function RecordLessonView({ lessonId, topicId }: { lessonId: string; topicId?: string }) {
  const [, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      await recordLessonViewAction(lessonId, topicId).catch(() => undefined);
    });
  }, [lessonId, startTransition, topicId]);

  return null;
}
