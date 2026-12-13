import { Bell, BellOff, Settings } from "lucide-react";
import Link from "next/link";
import { NotificationControls } from "@/features/workspace-services/notification-controls";
import { getNotifications, unreadNotifications } from "@/features/workspace-services/service";
import { requireCurrentUserId } from "@/lib/current-user";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Notifications · Grand Line DSA" };
const format = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export default async function NotificationsPage() {
  const userId = await requireCurrentUserId("/notifications");
  const result = await readOptionalLearningData(() => Promise.all([getNotifications(userId), unreadNotifications(userId)]));
  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Notifications</h1>
        <p>Updates from lessons you complete, quizzes you submit and challenges you pass.</p>
      </header>
      {result ? (
        <div className="page-grid">
          <div className="page-main">
            <section aria-labelledby="recent-notifications" className="card">
              <header className="card-header"><h2 id="recent-notifications">Recent</h2></header>
              {result[0].length ? (
                <ul className="tile-list">
                  {result[0].map(({ id, title, href, readAt, createdAt }) => (
                    <li className={`tile ${styles.artifactTile}`} data-unread={!readAt || undefined} key={id}>
                      <span aria-hidden="true" className="tile-icon">{readAt ? <BellOff size={16} /> : <Bell size={16} />}</span>
                      <span className="tile-copy">
                        <strong><Link className="text-link" href={href}>{title}</Link></strong>
                        <small>{readAt ? "Read" : "Unread"} · <time dateTime={createdAt.toISOString()}>{format.format(createdAt)}</time></small>
                      </span>
                      <NotificationControls id={id} unread={!readAt} />
                    </li>
                  ))}
                </ul>
              ) : <p className="card-note">Updates will appear here after you complete a lesson, submit a quiz, or pass a challenge.</p>}
            </section>
          </div>
          <aside aria-label="Notification summary" className="page-rail">
            <section aria-labelledby="unread-heading" className="card">
              <header className="card-header">
                <h2 id="unread-heading">Inbox</h2>
                <Link aria-label="Notification preferences" className="round-button" href="/account"><Settings aria-hidden="true" size={16} /></Link>
              </header>
              <p className="big-figure"><span className="big-number">{result[1]}</span><span className="big-label">unread<br />{result[1] === 1 ? "update" : "updates"}</span></p>
              {result[1] > 0 && <NotificationControls />}
            </section>
          </aside>
        </div>
      ) : <p className="card card-note">Notifications could not load. Reload to try again.</p>}
    </div>
  );
}
