"use client";

import { useActionState } from "react";
import { savePreferencesAction, saveProfileAction } from "./actions";
import type { WorkspacePreferences } from "./preferences";
import styles from "@/app/(workspace)/practice/practice.module.css";

type Profile = { name: string | null; email: string };

export function AccountForms({ profile, preferences }: { profile: Profile; preferences: WorkspacePreferences }) {
  const [profileResult, profileAction, savingProfile] = useActionState(saveProfileAction, null);
  const [preferenceResult, preferenceAction, savingPreferences] = useActionState(savePreferencesAction, null);

  return (
    <div className="page-grid-even">
      <form className={`card ${styles.panel}`} action={profileAction} aria-labelledby="profile-heading">
        <h2 id="profile-heading">Profile</h2>
        <div className={styles.filters}>
          <label>Display name<input name="name" defaultValue={profile.name ?? ""} required maxLength={80} autoComplete="name" /></label>
        </div>
        <p className={styles.meta}>Sign-in email</p>
        <p>{profile.email}</p>
        <button className="button-secondary" type="submit" disabled={savingProfile}>Save profile</button>
        {profileResult && <p role="status">{profileResult.message}</p>}
      </form>

      <form className={`card ${styles.panel}`} action={preferenceAction} aria-labelledby="preferences-heading">
        <h2 id="preferences-heading">Preferences</h2>
        <div className={styles.filters}>
          <label>Theme<select name="theme" defaultValue={preferences.theme}>
            <option value="SYSTEM">Use device setting</option>
            <option value="LIGHT">Light</option>
            <option value="DARK">Dark</option>
          </select></label>
          <label>Default visualization speed<select name="playbackPercent" defaultValue={preferences.playbackPercent}>
            <option value={50}>0.5×</option>
            <option value={100}>1×</option>
            <option value={200}>2×</option>
          </select></label>
        </div>
        <label><input type="checkbox" name="reduceMotion" defaultChecked={preferences.reduceMotion} /> Reduce interface motion</label>
        <fieldset className={styles.stack}>
          <legend>In-app notifications</legend>
          <label><input type="checkbox" name="lessonNotices" defaultChecked={preferences.lessonNotices} /> Lesson completions</label>
          <label><input type="checkbox" name="quizNotices" defaultChecked={preferences.quizNotices} /> Quiz results</label>
          <label><input type="checkbox" name="challengeNotices" defaultChecked={preferences.challengeNotices} /> Accepted challenges</label>
        </fieldset>
        <button className="button-primary" type="submit" disabled={savingPreferences}>Save preferences</button>
        {preferenceResult && <p role="status">{preferenceResult.message}</p>}
      </form>
    </div>
  );
}
