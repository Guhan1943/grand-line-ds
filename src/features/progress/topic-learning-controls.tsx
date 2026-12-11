"use client";

import { Bookmark, Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { setTopicCompletionAction, toggleTopicBookmarkAction } from "@/features/progress/actions";

type TopicLearningControlsProps = {
  variant?: "topic" | "completion" | "bookmark";
  returnTo?: string;
  topicId: string;
  initialStatus?: string | null;
  initialBookmarked?: boolean;
  signedIn: boolean;
};

export function TopicLearningControls({
  topicId,
  initialStatus = null,
  initialBookmarked = false,
  signedIn,
  variant = "topic",
  returnTo = `/topics/${topicId}`,
}: TopicLearningControlsProps) {
  const [status, setStatus] = useState(initialStatus);
  const mastered = status === "MASTERED";
  const studied = status === "STUDIED" || mastered;
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  if (!signedIn) {
    return (
      <p className="student-feature-prompt">
        <Link href={`/login?callbackUrl=${encodeURIComponent(returnTo)}`}>Sign in</Link>
        {variant === "completion" ? " to mark this topic as studied." : " to track this topic, bookmark it, and keep private notes."}
      </p>
    );
  }

  async function toggleStudied() {
    setPending(true);
    setMessage("");
    try {
      const nextValue = !studied;
      const result = await setTopicCompletionAction({ topicId, studied: nextValue });
      if (!result.ok) setMessage(result.message);
      else setStatus(nextValue ? "STUDIED" : "IN_PROGRESS");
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
      {variant !== "bookmark" && !mastered && (
        <button className={studied || variant === "completion" ? "button-secondary" : "button-primary"} disabled={pending} onClick={toggleStudied} type="button">
          <Check aria-hidden="true" size={16} />{studied ? "Mark as in progress" : "Mark topic as studied"}
        </button>
      )}
      {variant !== "completion" && (
        <button className="button-secondary" disabled={pending} onClick={toggleBookmark} type="button">
          <Bookmark aria-hidden="true" fill={bookmarked ? "currentColor" : "none"} size={16} />
          {bookmarked ? "Remove bookmark" : "Bookmark topic"}
        </button>
      )}
      {message && <p className="student-action-message" role="status">{message}</p>}
      {variant !== "bookmark" && <p className="student-feature-prompt">Use this topic status for your own tracking. Mark each core lesson complete on its lesson page.</p>}
      {variant !== "bookmark" && studied && <span className="student-status"><Check aria-hidden="true" size={14} /> {mastered ? "Topic mastered" : "Topic studied"}</span>}
      {variant !== "bookmark" && status === "IN_PROGRESS" && <span className="student-status"><RotateCcw aria-hidden="true" size={14} /> In progress</span>}
    </div>
  );
}
