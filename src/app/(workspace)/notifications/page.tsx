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
    <div className={"page-stack " + styles.page}>
      <header className="page-heading">
        <h1>Notifications</h1>
        <Link className="text-link" href="/account">Notification preferences</Link>
      </header>
      {result ? (
        <>
          <p className={styles.meta}>{result[1]} unread</p>
          {result[1] > 0 && <NotificationControls />}
          {result[0].length ? (
            <section aria-label="Recent notifications" className={styles.stack}>
              {result[0].map(({ id, title, href, readAt, createdAt }) => (
                <article className={styles.panel} key={id}>
                  <h2><Link className="text-link" href={href}>{title}</Link></h2>
                  <p className={styles.meta}>
                    {readAt ? "Read" : "Unread"} · <time dateTime={createdAt.toISOString()}>{format.format(createdAt)}</time>
                  </p>
                  <NotificationControls id={id} unread={!readAt} />
                </article>
              ))}
            </section>
          ) : <p>Updates will appear here after you complete a lesson, submit a quiz, or pass a challenge.</p>}
        </>
      ) : <p>Notifications could not load. Reload to try again.</p>}
    </div>
  );
}
