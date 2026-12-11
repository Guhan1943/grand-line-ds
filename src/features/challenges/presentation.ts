export const verdictLabels = {
  RUNNING: "Running",
  ACCEPTED: "Accepted",
  WRONG_ANSWER: "Wrong answer",
  COMPILE_ERROR: "Compilation failed",
  RUNTIME_ERROR: "Runtime error",
  TIMED_OUT: "Time limit exceeded",
  SERVICE_ERROR: "Judge unavailable",
} as const;

export type AttemptStatus = keyof typeof verdictLabels;

export const outcomeMessages: Record<AttemptStatus, string> = {
  RUNNING: "This submission is still being graded. Check your attempt history shortly.",
  ACCEPTED: "Your program passed all grading cases.",
  WRONG_ANSWER: "Run a public example to compare the output. If it matches, try boundary cases such as an empty input where allowed, duplicates, or the first and last positions.",
  COMPILE_ERROR: "Check that your program declares class Main and a public static void main(String[] args) entry point.",
  RUNTIME_ERROR: "Check input parsing, array indexes, and unexpected output.",
  TIMED_OUT: "Check that loops terminate and that your approach fits the input limits.",
  SERVICE_ERROR: "The judge could not finish this run. You can retry.",
};

export const practiceStatuses = ["Not started", "Attempted", "Completed", "Mastered"] as const;
export type PracticeStatus = typeof practiceStatuses[number];
