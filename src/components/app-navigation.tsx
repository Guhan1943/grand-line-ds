"use client";

import { BookOpenText, Bookmark, CircleHelp, LayoutDashboard, LogIn, StickyNote } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/curriculum", label: "Curriculum", Icon: BookOpenText },
  { href: "/quizzes", label: "Quizzes", Icon: CircleHelp },
  { href: "/bookmarks", label: "Bookmarks", Icon: Bookmark },
  { href: "/notes", label: "Notes", Icon: StickyNote },
  { href: "/login", label: "Sign in", Icon: LogIn },
];

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="app-nav">
      {items.map(({ href, label, Icon }) => {
        const active = pathname === href || (href === "/curriculum" && (pathname.startsWith("/topics/") || pathname.startsWith("/learn/"))) || (href === "/quizzes" && pathname.startsWith("/quizzes/"));
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className="app-nav-link"
            href={href}
            key={href}
          >
            <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
