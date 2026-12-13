import { Bell, Compass, Search, UserRound } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppNavigation } from "@/components/app-navigation";
import { PageTransition } from "@/components/page-transition";
import { SearchShortcut } from "@/features/workspace-services/search-navigation";
import { defaultPreferences } from "@/features/workspace-services/preferences";
import { getPreferences, unreadNotifications } from "@/features/workspace-services/service";
import { readOptionalLearningData } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/current-user";

export async function AppShell({ children }: { children: ReactNode }) {
  const userId = await getCurrentUserId();
  const [preferences, unread] = userId ? await Promise.all([
    getPreferences(userId), readOptionalLearningData(() => unreadNotifications(userId)),
  ]) : [defaultPreferences, 0];
  return (
    <div className="app-frame" data-theme={preferences.theme.toLowerCase()} data-reduce-motion={preferences.reduceMotion}><SearchShortcut />
      <a className="app-skip-link" href="#main-content">Skip to content</a>
      <header className="app-header">
        <div className="app-header-inner">
          <Link aria-label="Grand Line DSA home" className="app-brand" href="/">
            <span className="app-brand-mark"><Compass aria-hidden="true" size={21} /></span>
            <span className="app-brand-copy">
              <strong>Grand Line DSA</strong>
              <span>Java learning workspace</span>
            </span>
          </Link>
          <AppNavigation signedIn={Boolean(userId)} />
          <div className="app-header-tools">
            <Link className="app-nav-link" href="/search" aria-label="Search" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl/⌘ K)">
              <Search size={18} aria-hidden="true" />
            </Link>
            {userId && <>
              <Link className="app-nav-link header-notifications" href="/notifications" aria-label={unread ? "Notifications, " + unread + " unread" : "Notifications"} title="Notifications">
                <Bell size={18} aria-hidden="true" />
                {Boolean(unread) && <span aria-hidden="true" />}
              </Link>
              <Link className="app-nav-link" href="/account" aria-label="Account" title="Account">
                <UserRound size={18} aria-hidden="true" />
              </Link>
            </>}
          </div>
        </div>
      </header>
      <main className="app-content" id="main-content" tabIndex={-1}><PageTransition>{children}</PageTransition></main>
    </div>
  );
}
