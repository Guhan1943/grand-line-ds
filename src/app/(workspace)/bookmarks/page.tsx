import { ArrowRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { getBookmarkedTopics } from "@/features/progress/service";
import { requireCurrentUserId } from "@/lib/current-user";

export const metadata = { title: "Bookmarks · Grand Line DSA" };

export default async function BookmarksPage() {
  const userId = await requireCurrentUserId("/bookmarks");
  const topics = await getBookmarkedTopics(userId);

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="page-context">Your study library</p>
        <h1>Bookmarks</h1>
        <p>Topics you saved for a closer look.</p>
      </header>
      {topics.length ? <ol className="lesson-list">
        {topics.map((topic) => <li key={topic.id}>
          <div className="student-list-card">
            <Link className="lesson-row" href={`/topics/${topic.id}`}>
              <Bookmark aria-hidden="true" fill="currentColor" size={17} />
              <span className="lesson-row-copy"><strong>{topic.title}</strong><small>Saved {new Date(topic.createdAt).toLocaleDateString()}</small></span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <TopicLearningControls initialBookmarked initialStatus={null} signedIn topicId={topic.id} />
          </div>
        </li>)}
      </ol> : <section className="empty-state">
        <Bookmark aria-hidden="true" size={22} />
        <h2>No bookmarks yet</h2>
        <p>Save a topic from its page and it will be easy to find here.</p>
        <Link className="button-primary" href="/curriculum">Browse curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
