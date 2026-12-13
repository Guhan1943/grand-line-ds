"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, useLayoutEffect, useRef, type ReactNode } from "react";

// Order of the main sections, left to right as they sit in the navigation bar.
const sections = ["/", "/dashboard", "/curriculum", "/practice", "/quizzes", "/visualizer", "/visualizations", "/experiments", "/bookmarks", "/notes", "/activity", "/search", "/notifications", "/account"];
const sectionOf: Record<string, string> = { topics: "/curriculum", learn: "/curriculum" };

function place(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const root = parts[0] ? sectionOf[parts[0]] ?? "/" + parts[0] : "/";
  // Lessons sit one level under a topic, which sits under the curriculum.
  const depth = parts[0] === "learn" ? 2 : parts[0] === "topics" ? 1 : parts.length - (parts.length ? 1 : 0);
  return { section: sections.indexOf(root), depth };
}

/** Which way the page should move: deeper or rightward is forward, shallower or leftward is back. */
function lessonOrder(pathname: string) {
  const id = pathname.match(/^\/learn\/([\d.]+)/)?.[1];
  return id ? id.split(".").map(Number) : null;
}

function direction(from: string, to: string) {
  const x = lessonOrder(from), y = lessonOrder(to);
  if (x && y) return (y[0] - x[0] || (y[1] ?? 0) - (x[1] ?? 0)) < 0 ? "back" : "forward";
  const a = place(from), b = place(to);
  if (a.section === b.section && a.depth !== b.depth) return b.depth > a.depth ? "forward" : "back";
  if (a.section !== b.section && a.section >= 0 && b.section >= 0) return b.section > a.section ? "forward" : "back";
  return "forward";
}

/**
 * Animates the page body on every route change. Keyed by pathname so the old page exits and the
 * new one enters inside the navigation's view transition; search-param changes (live filters)
 * keep the same key and do not animate.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    // Runs inside the view transition's update callback, before the animation starts.
    document.documentElement.dataset.navDirection = direction(previous.current, pathname);
    previous.current = pathname;
  }, [pathname]);
  return (
    <ViewTransition default="none" enter="page-enter" exit="page-exit" key={pathname} update="none">
      {children}
    </ViewTransition>
  );
}
