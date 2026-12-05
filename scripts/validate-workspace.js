"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("workspace.css", "utf8");
const js = fs.readFileSync("workspace.js", "utf8");
const destinations = ["overview", "visualizer", "experiments", "templates", "challenges", "progress", "settings"];
for (const destination of destinations) {
  assert.match(html, new RegExp('data-workspace-target="' + destination + '"'), "missing navigation item: " + destination);
  assert.match(html, new RegExp('data-workspace-page="' + destination + '"'), "missing page shell: " + destination);
}
assert.equal((html.match(/id="visualizerPanel"/g) || []).length, 1, "visualizer must have exactly one mounted panel");
assert.equal((html.match(/id="dsaVisualizer"/g) || []).length, 1, "visualizer root must be unique");
assert.match(html, /aria-label="Primary navigation"/);
assert.match(html, /aria-controls="workspaceSidebar"/);
assert.match(js, /prefers-color-scheme: light/, "first visit must respect OS theme");
assert.match(js, /grandLineDSA\.workspace\.theme\.v1/, "theme preference must use its own key");
assert.match(js, /grandLineDSA\.workspace\.sidebar\.v1/, "sidebar preference must use its own key");
assert.match(js, /hashchange/, "route changes must respond to browser hash navigation");
assert.match(js, /Escape/, "mobile drawer must close on Escape");
assert.match(js, /closeDrawer\(\)/, "destination selection must close mobile drawer");
assert.match(js, /visualizerPage\.append\(visualizer\)/, "visualizer must move without being recreated");
assert.match(css, /@media\(max-width:900px\)/, "mobile drawer breakpoint missing");
assert.match(css, /:focus-visible/, "visible keyboard focus styles missing");
assert.match(css, /prefers-reduced-motion:reduce/, "reduced motion baseline missing");
console.log("Workspace shell checks passed: 7 destinations, unique visualizer, navigation, theme, sidebar, accessibility, and responsive hooks.");
