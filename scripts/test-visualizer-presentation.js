"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const css = fs.readFileSync("src/visualizer/array-visualizer.css", "utf8");
const checks = [
  ["responsive visualizer heading", "#dsaVisualizer .panel-heading h2{font-size:clamp("],
  ["session controls layout", ".viz-session-bar{display:grid;"],
  ["larger operation cards", ".viz-operation-card{min-height:68px;"],
  ["readable array cells", ".visualizer-cell-value{height:62px;"],
  ["readable execution explanation", ".viz-explanation{min-height:64px;margin:15px 0;padding:15px 17px;font-size:14px;"],
  ["tablet breakpoint", "@media(max-width:900px)"],
  ["mobile breakpoint", "@media(max-width:640px)"],
  ["reduced-motion support", "@media(prefers-reduced-motion:reduce)"],
  ["keyboard focus treatment", "#dsaVisualizer button:focus-visible"],
  ["hidden operation fields remain hidden", ".viz-input-field[hidden]{display:none}"]
];
for (const [label, snippet] of checks) assert.ok(css.includes(snippet), "Missing visualizer presentation requirement: " + label);
console.log("Visualizer presentation checks passed (" + checks.length + " assertions).");
