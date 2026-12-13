"use client";

import { BookOpenText, Bookmark, ChartNoAxesColumn, ChevronDown, CircleHelp, CodeXml, LayoutDashboard, LogIn, LogOut, SquareTerminal, StickyNote } from "lucide-react";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { signOutAction } from "@/features/auth/actions";

const dashboard = { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard };
const signIn = { href: "/login", label: "Sign in", Icon: LogIn };
const practice = { href: "/practice", label: "Practice", Icon: CodeXml };
const learningLinks = [
  { href: "/curriculum", label: "Curriculum", Icon: BookOpenText },
  practice,
  { href: "/quizzes", label: "Quizzes", Icon: CircleHelp },
  { href: "/visualizer", label: "Java Lab", Icon: SquareTerminal },
];
const libraryLinks = [
  { href: "/visualizations", label: "Visualizations", Icon: ChartNoAxesColumn },
  { href: "/bookmarks", label: "Bookmarks", Icon: Bookmark },
  { href: "/notes", label: "Notes", Icon: StickyNote },
];

/**
 * The current-tab marker. Every tab renders one, and CSS fades and grows it on the tab that
 * becomes current while the old one fades out. It never travels across the other tabs, so no
 * label is ever covered mid-switch.
 */
function ActiveIndicator() {
  return <span aria-hidden="true" className="app-nav-indicator" />;
}

/** A soft pulse on the tab you clicked while its page is still loading. */
function PendingHint() {
  const { pending } = useLinkStatus();
  return <span aria-hidden="true" className="app-nav-pending" data-pending={pending || undefined} />;
}

function SignOutButton() {
  const { pending } = useFormStatus();
  return (
    <button className="app-nav-link app-nav-signout" disabled={pending} type="submit">
      <LogOut aria-hidden="true" size={18} strokeWidth={1.8} />
      <span>{pending ? "Signing out…" : "Sign out"}</span>
    </button>
  );
}

export function AppNavigation({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const moreButton = useRef<HTMLButtonElement>(null);

  function renderLink({ href, label, Icon }: (typeof learningLinks)[number]) {
    const active = pathname === href
      || (href === "/curriculum" && (pathname.startsWith("/topics/") || pathname.startsWith("/learn/")))
      || (href === "/quizzes" && pathname.startsWith("/quizzes/"))
      || (href === "/practice" && pathname.startsWith("/practice/"));

    return (
      <Link aria-current={active ? "page" : undefined} className="app-nav-link" href={href} key={href} onClick={() => setMenuOpen(false)}>
        <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
        <span>{label}</span>
        <ActiveIndicator />
        <PendingHint />
      </Link>
    );
  }

  return (
    <nav
      aria-label="Main navigation"
      className="app-nav"
      data-signed-in={signedIn}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          moreButton.current?.focus();
        }
      }}
    >
      <div className="app-nav-primary">
        {signedIn && renderLink(dashboard)}
        {learningLinks.map(renderLink)}
        {!signedIn && renderLink(signIn)}
      </div>
      {signedIn && <>
        <button
          aria-controls="secondary-navigation"
          aria-expanded={menuOpen}
          className="app-nav-more"
          onClick={() => setMenuOpen((open) => !open)}
          ref={moreButton}
          type="button"
        >
          More <ChevronDown aria-hidden="true" size={14} />
        </button>
        <div className="app-nav-secondary" data-expanded={menuOpen} id="secondary-navigation">
          {libraryLinks.map(renderLink)}
          <form action={signOutAction}>
            <SignOutButton />
          </form>
        </div>
      </>}
    </nav>
  );
}
