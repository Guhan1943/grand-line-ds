"use client";

import { useEffect } from "react";

export function RecordLessonView({ lessonId, topicId }: { lessonId: string; topicId?: string }) {
  useEffect(() => {
    // Recording a visit is independent of the current fragment and reader position.
    void fetch("/api/lesson-view", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(topicId ? { lessonId, topicId } : { lessonId }),
      keepalive: true,
    }).catch(() => undefined);
  }, [lessonId, topicId]);

  return null;
}
