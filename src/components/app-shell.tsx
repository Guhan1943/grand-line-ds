import { Compass } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppNavigation } from "@/components/app-navigation";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-frame">
      <aside className="app-sidebar">
        <Link aria-label="Grand Line DSA home" className="app-brand" href="/">
          <span className="app-brand-mark"><Compass aria-hidden="true" size={21} /></span>
          <span className="app-brand-copy">
            <strong>Grand Line DSA</strong>
            <span>Java learning workspace</span>
          </span>
        </Link>
        <AppNavigation />
        <p className="app-sidebar-note">A clear route through data structures and algorithms.</p>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <span>THE ALGORITHM NAVIGATOR</span>
          <span>Structured Java self-study</span>
        </header>
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
