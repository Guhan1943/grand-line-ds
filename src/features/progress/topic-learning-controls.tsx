"use client";

import { Bookmark, Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { setTopicCompletionAction, toggleTopicBookmarkAction } from "@/features/progress/actions";

type TopicLearningControlsProps = {
  topicId: string;
  initialStatus: string | null;
  initialBookmarked: boolean;
  signedIn: boolean;
};

export function TopicLearningControls({ topicId, initialStatus, initialBookmarked, signedIn }: TopicLearningControlsProps) {
  const [studied, setStudied] = useState(initialStatus === "STUDIED" || initialStatus === "MASTERED");
  const mastered = initialStatus === "MASTERED";
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  if (!signedIn) {
    return <p className="student-feature-prompt"><Link href={`/login?callbackUrl=${encodeURIComponent(`/topics/${topicId}`)}`}>Sign in</Link> to track this topic, bookmark it, and keep private notes.</p>;
  }

  async function toggleStudied() {
    setPending(true);
    setMessage("");
    try {
      const nextValue = !studied;
      const result = await setTopicCompletionAction({ topicId, studied: nextValue });
      if (!result.ok) setMessage(result.message);
      else setStudied(nextValue);
    } catch {
      setMessage("Progress could not be saved. Try again.");
    } finally {
      setPending(false);
    }
  }

  async function toggleBookmark() {
    setPending(true);
    setMessage("");
    try {
      const result = await toggleTopicBookmarkAction(topicId);
      if (!result.ok) setMessage(result.message);
      else setBookmarked(Boolean(result.isBookmarked));
    } catch {
      setMessage("Bookmark could not be saved. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="student-topic-actions">
      <button className={studied ? "button-secondary" : "button-primary"} disabled={pending || mastered} onClick={toggleStudied} type="button">
        <Check aria-hidden="true" size={16} />{mastered ? "Mastered" : studied ? "Studied · reopen topic" : "Mark topic as studied"}
      </button>
      <button aria-pressed={bookmarked} className="button-secondary" disabled={pending} onClick={toggleBookmark} type="button">
        <Bookmark aria-hidden="true" fill={bookmarked ? "currentColor" : "none"} size={16} />{bookmarked ? "Bookmarked" : "Bookmark topic"}
      </button>
      {message && <p className="student-action-message" role="status">{message}</p>}
      {studied && <span className="student-status"><Check aria-hidden="true" size={14} /> {mastered ? "Topic mastered" : "Topic studied"}</span>}
      {initialStatus === "IN_PROGRESS" && !studied && <span className="student-status"><RotateCcw aria-hidden="true" size={14} /> In progress</span>}
    </div>
  );
}
