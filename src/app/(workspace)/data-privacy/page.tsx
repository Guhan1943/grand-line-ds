import Link from "next/link";
import { BackupControls } from "@/features/portability/backup-controls";
import { requireCurrentUserId } from "@/lib/current-user";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Data & privacy · Grand Line DSA" };

export default async function DataPrivacyPage() {
  await requireCurrentUserId("/data-privacy");
  return (
    <div className={"page-stack " + styles.page}>
      <header className="page-heading">
        <h1>Data &amp; privacy</h1>
        <Link className="text-link" href="/account">Back to account</Link>
      </header>
      <section className={styles.panel} aria-labelledby="download-heading">
        <h2 id="download-heading">Download your data</h2>
        <p>Download a JSON backup of your preferences, personal collections and recorded learning history. Keep it somewhere private.</p>
        <a className="button-primary" href="/api/data-portability" download>Download backup</a>
      </section>
      <BackupControls />
    </div>
  );
}
