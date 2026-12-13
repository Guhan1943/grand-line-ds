import { Download } from "lucide-react";
import Link from "next/link";
import { BackupControls } from "@/features/portability/backup-controls";
import { requireCurrentUserId } from "@/lib/current-user";

export const metadata = { title: "Data & privacy · Grand Line DSA" };

export default async function DataPrivacyPage() {
  await requireCurrentUserId("/data-privacy");
  return (
    <div className="page-stack page-wide">
      <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/account">Account</Link><span aria-hidden="true">/</span><span>Data &amp; privacy</span></nav>
      <header className="page-heading">
        <h1>Data &amp; privacy</h1>
        <p>Take a copy of everything you have recorded here, or restore one.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <BackupControls />
        </div>
        <aside aria-label="Download" className="page-rail">
          <section className="card" aria-labelledby="download-heading">
            <header className="card-header">
              <h2 id="download-heading">Download your data</h2>
              <span aria-hidden="true" className="tile-icon"><Download size={16} /></span>
            </header>
            <p className="card-note">A JSON backup of your preferences, personal collections and recorded learning history. Keep it somewhere private.</p>
            <a className="button-primary" href="/api/data-portability" download>Download backup</a>
          </section>
        </aside>
      </div>
    </div>
  );
}
