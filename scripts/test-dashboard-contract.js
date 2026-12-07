"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync("index.html", "utf8");
const routing = fs.readFileSync("src/workspace/workspace.js", "utf8");
const app = fs.readFileSync("src/workspace/workspace-app.js", "utf8");
const dashboard = fs.readFileSync("src/learning/dashboard.js", "utf8");
const styles = fs.readFileSync("src/learning/dashboard.css", "utf8");
const progress = fs.readFileSync("src/learning/learning-progress.js", "utf8");

assert.ok(html.includes('data-workspace-target="dashboard"'), "dashboard route must be available in primary navigation");
assert.ok(html.includes('data-workspace-page="dashboard"'), "dashboard route needs a page shell");
assert.ok(html.includes('src="./src/learning/dashboard.js'), "dashboard behavior script must load");
assert.ok(routing.includes('dashboard:"Dashboard"'), "dashboard route label missing");
assert.ok(routing.includes('requested==="overview"?"dashboard":requested'), "legacy #overview URLs should open the dashboard");
assert.ok(routing.includes('showPage(labels[initial]?initial:"dashboard",!labels[initial])'), "empty and invalid routes should open the dashboard");
assert.ok(html.includes('data-workspace-page="overview"') && html.includes('data-workspace-target="lesson"'), "the prior lesson workspace must remain available on its own route");
assert.ok(app.includes('["dashboard","Dashboard"]') && app.includes('["lesson","Learning"]'), "global search must index dashboard and lesson workspace");
for (const id of ["dashboardContinue", "dashboardOpenLesson", "dashboardRecommendationAction", "dashboardDomains", "dashboardActivityList", "dashboardProgressBar"]) {
  assert.ok(html.includes(`id="${id}"`), `dashboard hook missing: ${id}`);
}
assert.ok(dashboard.includes("GrandLineLearningProgress") && dashboard.includes("GrandLineLearning"), "dashboard must use persisted learning APIs");
assert.ok(dashboard.includes("GRAND_LINE_GET_TOPIC_IDS") && dashboard.includes("GRAND_LINE_DOMAINS"), "roadmap should derive from the real curriculum taxonomy");
assert.ok(dashboard.includes("grand-line:learning-progress-updated") && dashboard.includes("grand-line:profile-updated"), "dashboard should refresh when learner data changes");
assert.ok(progress.includes('document.dispatchEvent(new CustomEvent("grand-line:learning-progress-updated"))'), "progress writes must notify the dashboard");
assert.ok(styles.includes("@media(max-width:760px)") && styles.includes("@media(max-width:420px)"), "dashboard needs tablet and narrow mobile layouts");
assert.ok(dashboard.includes("dashboard-empty") && dashboard.includes("No lessons marked studied yet"), "new learner empty states must be explained");
console.log("Dashboard contract checks passed: routes, search, live data, refresh events, empty states, and responsive breakpoints.");
