// Adds "Check your answer" reveals after a lesson's Try-it paragraph and at the end of its Practice section.

const reveal = (answer) => `<details><summary>Check your answer</summary><p>${answer}</p></details>`;

export function applyPracticeAnswers(html, id, spec) {
  let out = html;
  if (spec.try !== undefined) {
    const prompt = out.match(/<p><strong>Try it\.<\/strong>[\s\S]*?<\/p>/);
    if (!prompt) throw new Error(`Lesson ${id} has a Try-it answer but no Try-it prompt`);
    const end = prompt.index + prompt[0].length;
    out = out.slice(0, end) + reveal(spec.try) + out.slice(end);
  }
  if (spec.practice !== undefined) {
    const heading = out.match(/<h([23])[^>]*>\d+\. Practice<\/h\1>/);
    if (!heading) throw new Error(`Lesson ${id} has a Practice answer but no Practice section`);
    const from = heading.index + heading[0].length;
    const next = out.slice(from).search(/<h[23][\s>]|<\/section>/);
    const end = next < 0 ? out.length : from + next;
    out = out.slice(0, end) + reveal(spec.practice) + out.slice(end);
  }
  return out;
}
