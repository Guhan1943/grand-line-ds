import foundations from "./foundations.json";
import structures from "./structures.json";
import sorting from "./sorting.json";
import hashingAndStrings from "./hashing-and-strings.json";
import algorithmDesign from "./algorithm-design.json";
import earlyHints from "./early-hints.json";
import laterHints from "./later-hints.json";

type Review = {
  kind: string;
  prerequisite?: string;
  prompt: string;
  reasoning: string;
  transfer: string;
};

export const algorithmHintBatches = [earlyHints, laterHints];
export const algorithmHints: Readonly<Partial<Record<string, readonly string[]>>> = { ...earlyHints, ...laterHints };

export const lessonReviewBatches = [foundations, structures, sorting, hashingAndStrings, algorithmDesign];

export const lessonReviews: Readonly<Partial<Record<string, Review>>> = {
  ...foundations,
  ...structures,
  ...sorting,
  ...hashingAndStrings,
  ...algorithmDesign,
};
