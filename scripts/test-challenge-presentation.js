"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("src/learning/workspace-learning.js", "utf8");
const styles = fs.readFileSync("src/learning/learning-workspace.css", "utf8");
const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));

assert.doesNotThrow(() => new vm.Script(source), "challenge workspace script should parse");
for (const id of ["challengeSearch", "challengeOperation", "challengeDifficulty", "challengeStatus", "challengeSummary", "challengeResultsCount"]) {
  assert.ok(source.includes('id="' + id + '"'), "challenge workspace should render " + id);
}
assert.match(source, /addEventListener\("input", renderChallengeList\)/, "search should update results as the learner types");
assert.match(source, /matchesOperation/, "operation filter should participate in challenge filtering");
assert.match(source, /searchable\.includes\(query\)/, "search should match challenge text and metadata");
assert.match(source, /role="progressbar"/, "completion summary should expose an accessible progress bar");
assert.match(styles, /\.learning-summary-grid/, "challenge summary should have dedicated layout styles");
assert.match(styles, /@media\(max-width:520px\)/, "challenge filters should adapt to narrow screens");
assert.match(styles, /prefers-reduced-motion:reduce/, "progress animation should respect reduced motion");
assert.equal(packageJson.scripts["test:challenge-presentation"], "node scripts/test-challenge-presentation.js");
assert.match(packageJson.scripts.test, /test:challenge-presentation/, "full test suite should include challenge presentation checks");

console.log("Challenge presentation checks passed.");
