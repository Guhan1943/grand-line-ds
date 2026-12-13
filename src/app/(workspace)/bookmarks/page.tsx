import { ArrowRight, Bookmark, Plus } from "lucide-react";
import Link from "next/link";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { getBookmarkedTopics } from "@/features/progress/service";
import { requireCurrentUserId } from "@/lib/current-user";

export const metadata = { title: "Bookmarks · Grand Line DSA" };

export default async function BookmarksPage() {
  const userId = await requireCurrentUserId("/bookmarks");
  const topics = await getBookmarkedTopics(userId);

  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Bookmarks</h1>
        <p>Topics you saved for a closer look.</p>
      </header>
      {topics.length ? (
        <div className="page-grid">
          <div className="page-main">
            <section aria-labelledby="saved-topics" className="card">
              <header className="card-header"><h2 id="saved-topics">Saved topics</h2></header>
              <ol className="lesson-list">
                {topics.map((topic) => <li key={topic.id}>
                  <div className="student-list-card">
                    <Link className="lesson-row" href={`/topics/${topic.id}`}>
                      <Bookmark aria-hidden="true" fill="currentColor" size={17} />
                      <span className="lesson-row-copy"><strong>{topic.title}</strong><small>Saved {new Date(topic.createdAt).toLocaleDateString()}</small></span>
                    </Link>
                    <TopicLearningControls initialBookmarked signedIn topicId={topic.id} variant="bookmark" />
                  </div>
                </li>)}
              </ol>
            </section>
          </div>
          <aside aria-label="Bookmark summary" className="page-rail">
            <section aria-labelledby="bookmark-count" className="card">
              <header className="card-header">
                <h2 id="bookmark-count">Saved</h2>
                <Link aria-label="Browse curriculum" className="round-button" href="/curriculum"><Plus aria-hidden="true" size={16} /></Link>
              </header>
              <p className="big-figure"><span className="big-number">{topics.length}</span><span className="big-label">{topics.length === 1 ? "topic" : "topics"}<br />bookmarked</span></p>
              <p className="card-note">Bookmark a topic from its page. Remove one here once you are done with it.</p>
            </section>
          </aside>
        </div>
      ) : <section className="empty-state">
        <Bookmark aria-hidden="true" size={22} />
        <h2>No bookmarks yet</h2>
        <p>Save a topic from its page and it will be easy to find here.</p>
        <Link className="button-primary" href="/curriculum">Browse curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
