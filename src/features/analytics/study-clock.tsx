"use client";

import { useEffect } from "react";
import { recordStudyIntervalAction } from "./actions";
import { studyIdleMs, studyIntervalSeconds } from "./domain";

export function StudyClock() {
  useEffect(() => {
    let lastActivity = Date.now();
    let visibleSince = document.visibilityState === "visible" && document.hasFocus() ? lastActivity : Infinity;
    function activity() { lastActivity = Date.now(); }
    function viewChanged() {
      visibleSince = document.visibilityState === "visible" && document.hasFocus() ? Date.now() : Infinity;
      if (Number.isFinite(visibleSince)) activity();
    }

    const inputs = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    for (const type of inputs) window.addEventListener(type, activity, { passive: true });
    window.addEventListener("focus", viewChanged);
    window.addEventListener("blur", viewChanged);
    document.addEventListener("visibilitychange", viewChanged);

    const intervalMs = studyIntervalSeconds * 1000;
    let lastReported = 0;
    const timer = window.setInterval(() => {
      const now = Date.now();
      if (now - lastActivity >= studyIdleMs || now - Math.max(visibleSince, lastReported) < intervalMs) return;
      lastReported = now;
      void recordStudyIntervalAction().catch(() => undefined);
    }, 1000);

    return () => {
      window.clearInterval(timer);
      for (const type of inputs) window.removeEventListener(type, activity);
      window.removeEventListener("focus", viewChanged);
      window.removeEventListener("blur", viewChanged);
      document.removeEventListener("visibilitychange", viewChanged);
    };
  }, []);
  return null;
}
