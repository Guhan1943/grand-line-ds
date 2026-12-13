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
    <div className="page-stack">
      <header className="page-heading">
        <h1>Account</h1>
        <p>Profile, password, theme and notification settings for this workspace.</p>
        <div className="inline-actions">
          <Link className="text-link" href="/notifications">Open notifications</Link>
          <Link className="text-link" href="/data-privacy">Data &amp; privacy</Link>
        </div>
      </header>
      {profile ? <AccountForms profile={profile} preferences={preferences} /> : <p>Your account settings could not load. Reload to try again.</p>}
    </div>
  );
}
