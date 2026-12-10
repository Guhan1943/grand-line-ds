"use client";

import { Clipboard, ClipboardCheck } from "lucide-react";
import { useState } from "react";

export function CopyLessonCode({ code }: { code: string }) {
  const [feedback, setFeedback] = useState<"ready" | "copied" | "failed">("ready");
  const Icon = feedback === "copied" ? ClipboardCheck : Clipboard;
  const message = feedback === "copied" ? "Code copied." : feedback === "failed" ? "Could not copy the code. Select and copy it manually." : "";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("copied");
    } catch {
      setFeedback("failed");
    }
  }

  return (
    <>
      <button aria-label="Copy Java code" className="java-code-copy" onClick={copyCode} type="button">
        <Icon aria-hidden="true" size={14} />
        {feedback === "copied" ? "Copied" : feedback === "failed" ? "Retry copy" : "Copy"}
      </button>
      <span className="sr-only" role="status">{message}</span>
    </>
  );
}
