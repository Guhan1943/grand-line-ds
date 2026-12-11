export const studyIntervalSeconds = 30;
export const studyIdleMs = 120_000;
export const analyticsWindowDays = 30;

export function studyIntervalStart(at: Date) {
  const intervalMs = studyIntervalSeconds * 1000;
  return new Date(Math.floor(at.getTime() / intervalMs) * intervalMs);
}

export function countStudySessions(starts: Date[]) {
  const slots = Array.from(new Set(starts.map((date) => date.getTime()))).sort((a, b) => a - b);
  return slots.filter((slot, index) => index === 0 || slot - slots[index - 1] > studyIdleMs).length;
}

export function windowStart(now: Date) {
  return new Date(now.getTime() - analyticsWindowDays * 86_400_000);
}

export function hasPassedCheck(score: number, total: number) {
  return total > 0 && score >= 0 && score <= total && score * 5 >= total * 4;
}

export function topicEvidence(lessons: number, completed: number, hasQuiz: boolean, passed: boolean, challenges: number, mastered: number) {
  if (completed < lessons || lessons === 0) return "Keep learning";
  if (!hasQuiz && challenges === 0) return "Lessons complete · assessment unavailable";
  if ((hasQuiz && !passed) || mastered < challenges) return "Ready to verify";
  return "Mastered";
}
