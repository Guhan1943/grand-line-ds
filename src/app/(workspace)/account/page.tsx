import { Activity, ArrowRight, Bell, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AccountForms } from "@/features/workspace-services/account-forms";
import { getPreferences, getProfile } from "@/features/workspace-services/service";
import { requireCurrentUserId } from "@/lib/current-user";
import { readOptionalLearningData } from "@/lib/prisma";

export const metadata = { title: "Account · Grand Line DSA" };

export default async function AccountPage() {
  const userId = await requireCurrentUserId("/account");
  const [profile, preferences] = await Promise.all([readOptionalLearningData(() => getProfile(userId)), getPreferences(userId)]);
  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Account</h1>
        <p>Profile, theme and notification settings for this workspace.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          {profile ? <AccountForms profile={profile} preferences={preferences} /> : <p className="card card-note">Your account settings could not load. Reload to try again.</p>}
        </div>
        <aside aria-label="More settings" className="page-rail">
          <section aria-labelledby="more-heading" className="card">
            <header className="card-header"><h2 id="more-heading">More</h2></header>
            <ul className="tile-list">
              <li><Link className="tile" href="/notifications"><span aria-hidden="true" className="tile-icon"><Bell size={16} /></span><span className="tile-copy"><strong>Notifications</strong><small>Read and clear updates</small></span><ArrowRight aria-hidden="true" size={16} /></Link></li>
              <li><Link className="tile" href="/data-privacy"><span aria-hidden="true" className="tile-icon"><ShieldCheck size={16} /></span><span className="tile-copy"><strong>Data &amp; privacy</strong><small>Download or restore a backup</small></span><ArrowRight aria-hidden="true" size={16} /></Link></li>
              <li><Link className="tile" href="/activity"><span aria-hidden="true" className="tile-icon"><Activity size={16} /></span><span className="tile-copy"><strong>Learning activity</strong><small>Study time and mastery evidence</small></span><ArrowRight aria-hidden="true" size={16} /></Link></li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
