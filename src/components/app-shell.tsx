import { Compass } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppNavigation } from "@/components/app-navigation";
import { getCurrentUserId } from "@/lib/current-user";

export async function AppShell({ children }: { children: ReactNode }) {
  const signedIn = Boolean(await getCurrentUserId());
  return (
    <div className="app-frame">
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
          <AppNavigation signedIn={signedIn} />
        </div>
      </header>
      <main className="app-content" id="main-content" tabIndex={-1}>{children}</main>
    </div>
  );
}
