"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("workspace.css", "utf8");
const js = fs.readFileSync("workspace.js", "utf8");
const destinations = ["overview", "curriculum", "visualizer", "experiments", "templates", "challenges", "progress", "settings"];
for (const destination of destinations) {
  assert.match(html, new RegExp('data-workspace-target="' + destination + '"'), "missing navigation item: " + destination);
  assert.match(html, new RegExp('data-workspace-page="' + destination + '"'), "missing page shell: " + destination);
}
assert.equal((html.match(/id="visualizerPanel"/g) || []).length, 1, "visualizer must have exactly one mounted panel");
assert.equal((html.match(/id="roadmapPanel"/g) || []).length, 1, "curriculum roadmap must remain unique");
assert.match(html, /id="curriculumContent"/, "curriculum must have a dedicated mount point");
assert.match(html, /data-workspace-target="curriculum"/, "overview must link directly to curriculum");
assert.match(js, /curriculumContent\\.append\\(roadmap\\)/, "curriculum must retain and move the original roadmap panel");
assert.match(js, /workspacePageActions/, "page actions must not replace persistent global header controls");
assert.equal((html.match(/id="dsaVisualizer"/g) || []).length, 1, "visualizer root must be unique");
assert.match(html, /aria-label="Primary navigation"/);
assert.match(html, /aria-controls="workspaceSidebar"/);
assert.match(js, /prefers-color-scheme: light/, "first visit must respect OS theme");
assert.match(js, /grandLineDSA\\.workspace\\.theme\\.v1/, "theme preference must use its own key");
assert.match(js, /grandLineDSA\\.workspace\\.sidebar\\.v1/, "sidebar preference must use its own key");
assert.match(js, /hashchange/, "route changes must respond to browser hash navigation");
assert.match(js, /pushState/, "workspace navigation must add browser history entries");
assert.match(js, /popstate/, "browser back/forward must restore workspace destinations");
assert.match(js, /Escape/, "mobile drawer must close on Escape");
assert.match(js, /closeDrawer\\(\\)/, "destination selection must close mobile drawer");
assert.match(html, /aria-label="Overview" title="Overview"/, "collapsed navigation needs accessible tooltips");
assert.match(js, /confirm:function/, "shared accessible confirmation dialog primitive missing");
assert.match(js, /visualizerPage\\.append\\(visualizer\\)/, "visualizer must move without being recreated");
assert.match(css, /@media\\(max-width:900px\\)/, "mobile drawer breakpoint missing");
assert.match(css, /:focus-visible/, "visible keyboard focus styles missing");
assert.match(css, /prefers-reduced-motion:reduce/, "reduced motion baseline missing");

// Phase 2 lesson navigation and reading hierarchy.
assert.equal((html.match(/id="prevSection"/g) || []).length, 1, "previous lesson control must be unique");
assert.equal((html.match(/id="nextSection"/g) || []).length, 1, "next lesson control must be unique");
assert.ok(html.includes('class="lesson-sequence-track"') && html.includes('role="progressbar"'), "curriculum position needs an accessible progress indicator");
assert.ok(html.includes('id="lessonSequenceProgress"'), "curriculum position progress fill is missing");
assert.ok(html.includes('id="lessonSequenceLabel"'), "curriculum position label is missing");
assert.ok(js.includes("function getSectionPosition("), "lesson position calculation is missing");
assert.ok(js.includes("function adjacentSectionId("), "adjacent lesson lookup is missing");
assert.ok(js.includes("previousButton.disabled = !previous"), "previous navigation must disable at the start of the curriculum");
assert.ok(js.includes("nextButton.disabled = !next"), "next navigation must disable at the end of the curriculum");
assert.ok(css.includes("lesson-navigation-actions"), "lesson navigation layout styles are missing");
assert.ok(css.includes("lesson-sequence-track"), "curriculum position styles are missing");
console.log("Workspace shell checks passed: navigation, accessibility, responsive behavior, and Phase 2 lesson sequence.");
