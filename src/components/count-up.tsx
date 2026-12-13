"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the final number (server HTML, screen readers and no-JS all see it), then rolls the
 * visible digits up from zero once on mount. Skipped when motion is reduced.
 */
export function CountUp({ value, duration = 900 }: { value: number; duration?: number }) {
  const node = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || value <= 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || element.closest('.app-frame[data-reduce-motion="true"]') !== null;
    if (reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); element.textContent = String(value); };
  }, [value, duration]);
  return <span ref={node}>{value}</span>;
}
