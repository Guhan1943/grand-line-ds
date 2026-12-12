// Removes template filler that carries no lesson-specific teaching content.
// A learner should only see a block when it says something about this lesson.

const GENERIC_BLOCKS = [
  /^Worked trace: use the Trace panel for the step-by-step example or guided dry run associated with this section\.$/,
  /^This section has no separate Java code sample\./,
  /^This is a conceptual or mathematical section; a standalone Java implementation is not required/,
  /^This section is explanatory or comparative\. No additional Java implementation is invented here/,
  /^The Java code panel (provides|accompanies) /,
  /^Before coding, test the smallest valid input, an ordinary case, and a boundary case\./,
  /^For the specific item in this section, name the input-size variable/,
  /^Write the assumptions before calculating\. Show the intermediate work/,
  /^Define the input size first\. Count the dominant operations as that input grows/,
  /^Use the trace panel below to count the work for a concrete input/,
  /^Continue when you can explain .{1,200} in your own words, identify its key assumption/,
  /^Continue when you can explain .{1,200}, restate its key definition or formula/,
  /^.{1,200} focuses on one part of .{1,120}\. Treat the section title as the question to answer/,
  /^Connect this section to the chapter's main model: /,
  /^What does .{1,200} mean, and what problem does it solve\?$/,
  /^What does .{1,200} contribute to the analysis of an algorithm\?$/,
  /^Which precondition, invariant or representation detail is essential when applying .{1,200}\?$/,
  /^Which definition, assumption or formula is essential in this section\?$/,
  /^What is the worst-case time and auxiliary-space cost for the method in this section, and why\?$/,
  /^How would you justify the result for a larger input rather than only the sample\?$/,
];

const GENERIC_SENTENCES = [
  / ?Trace each statement and identify how its state or result changes\./g,
];

const plain = (s) =>
  s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

export function isGenericBlock(innerHtml) {
  const text = plain(innerHtml);
  return GENERIC_BLOCKS.some((pattern) => pattern.test(text));
}

export function stripBoilerplate(html) {
  let out = html.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (whole, _tag, inner) => (isGenericBlock(inner) ? "" : whole));
  for (const sentence of GENERIC_SENTENCES) out = out.replace(sentence, "");
  // Lists that lost every item.
  out = out.replace(/<(ul|ol)>\s*<\/\1>/g, "");
  // Headings left with no body (next thing is another heading or the end of the section).
  let previous;
  do {
    previous = out;
    out = out.replace(/<h([23])>[^<]*<\/h\1>\s*(?=<h[1-6]>|<\/section>|$)/g, "");
  } while (out !== previous);
  // Renumber "N. Title" headings across the lesson so removed blocks leave no gaps.
  // Existing id attributes are left alone so anchors stay stable.
  let n = 0;
  out = out.replace(/<h([23])([^>]*)>\d+\. /g, (_m, level, attrs) => `<h${level}${attrs}>${++n}. `);
  return out.replace(/\n{3,}/g, "\n\n");
}
