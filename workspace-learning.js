(function () {
  "use strict";
  const Engine = window.GrandLineChallengeEngine;
  const Progress = window.GrandLineLearningProgress;
  if (!Engine || !Progress) return;
  const challengePage = document.querySelector('[data-workspace-page="challenges"]');
  const progressPage = document.querySelector('[data-workspace-page="progress"]');
  if (!challengePage || !progressPage) return;

  let selectedId = "";
  let selectedAnswer = "";
  let hintsShown = 0;
  let feedback = null;
  let lessonContext = null;
  const sectionOperations = {
    "3.4": { operation: "traverse", inputs: { values: "4, 8, 12", argument: "", value: "" } },
    "11.4": { operation: "linearSearch", inputs: { values: "4, 7, 9", argument: "7", value: "" } },
    "11.6": { operation: "binarySearch", inputs: { values: "1, 3, 5, 7, 9", argument: "7", value: "" } }
  };
  const $ = (selector, root) => (root || document).querySelector(selector);
  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const snapshot = () => Progress.snapshot();
  const recordFor = id => snapshot().challenges[id] || { status: "not-started", attempts: [], correctCount: 0, hintsUsed: 0 };
  const statusLabel = status => ({
    "not-started": "Not started", "in-progress": "In progress",
    completed: "Completed", mastered: "Mastered"
  }[status] || "Not started");

  function challengeMarkup(item) {
    const record = recordFor(item.id);
    return '<article class="learning-card"><div class="learning-card-top"><span class="learning-tag">' + escapeHtml(item.difficulty) +
      '</span><span class="learning-status" data-status="' + escapeHtml(record.status) + '">' + statusLabel(record.status) +
      '</span></div><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.prompt) +
      '</p><div class="learning-card-meta">' + escapeHtml(item.operationLabel) + ' · ' + record.attempts.length +
      ' attempt(s)</div><button class="workspace-action workspace-action-primary" data-open-challenge="' + escapeHtml(item.id) +
      '" type="button">' + (record.attempts.length ? "Continue challenge" : "Start challenge") + '</button></article>';
  }
  function renderChallengeSummary() {
    const root = $("#challengeSummary");
    if (!root) return;
    const items = Engine.list();
    const records = snapshot().challenges;
    const completed = items.filter(item => {
      const status = records[item.id] ? records[item.id].status : "not-started";
      return status === "completed" || status === "mastered";
    }).length;
    const mastered = items.filter(item => records[item.id] && records[item.id].status === "mastered").length;
    const attempts = items.reduce((total, item) => total + (records[item.id] ? records[item.id].attempts.length : 0), 0);
    const percent = items.length ? Math.round(completed / items.length * 100) : 0;
    root.innerHTML = '<div class="learning-summary-grid" aria-label="Challenge progress summary">' +
      '<div class="learning-summary-card"><span>Completed</span><strong>' + completed + '<small> / ' + items.length + '</small></strong><div class="learning-summary-track" role="progressbar" aria-label="Challenges completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '"><i style="width:' + percent + '%"></i></div></div>' +
      '<div class="learning-summary-card"><span>Mastered</span><strong>' + mastered + '<small> / ' + items.length + '</small></strong><p>Challenges solved confidently</p></div>' +
      '<div class="learning-summary-card"><span>Attempts</span><strong>' + attempts + '</strong><p>Practice attempts recorded</p></div></div>';
  }
  function renderChallengeList() {
    const root = $("#challengeList");
    if (!root) return;
    const difficulty = $("#challengeDifficulty").value;
    const status = $("#challengeStatus").value;
    const operation = $("#challengeOperation").value;
    const query = $("#challengeSearch").value.trim().toLowerCase();
    const records = snapshot().challenges;
    const items = Engine.list({ difficulty: difficulty });
    const filtered = items.filter(item => {
      const recordStatus = records[item.id] ? records[item.id].status : "not-started";
      const matchesStatus = status === "all" || recordStatus === status;
      const matchesOperation = operation === "all" || item.operation === operation;
      const searchable = [item.title, item.prompt, item.operationLabel, item.difficulty].join(" ").toLowerCase();
      return matchesStatus && matchesOperation && (!query || searchable.includes(query));
    });
    const count = $("#challengeResultsCount");
    if (count) count.textContent = "Showing " + filtered.length + " of " + items.length + " challenges";
    root.innerHTML = filtered.length ? filtered.map(challengeMarkup).join("")
      : '<div class="learning-empty">No challenges match these filters. Try another search or clear a filter.</div>';
  }
  function renderChallengeDetail() {
    const root = $("#challengeDetail");
    if (!root) return;
    const item = Engine.get(selectedId);
    if (!item) { root.hidden = true; return; }
    root.hidden = false;
    const record = recordFor(item.id);
    const options = item.options.map(option =>
      '<label class="learning-answer"><input type="radio" name="challengeAnswer" value="' + escapeHtml(option) +
      '"' + (selectedAnswer === option ? " checked" : "") + '><span>' + escapeHtml(option) + '</span></label>'
    ).join("");
    const hints = item.hints.slice(0, hintsShown).map((hint, index) =>
      '<li><strong>' + ["Observation", "Direction", "Strong clue"][index] + ':</strong> ' + escapeHtml(hint) + '</li>'
    ).join("");
    const result = feedback ? '<div class="learning-feedback" data-correct="' + feedback.correct +
      '" role="status"><strong>' + (feedback.correct ? "Correct" : "Try again") + '</strong><p>' +
      escapeHtml(feedback.feedback) + '</p><p>' + escapeHtml(feedback.explanation) + '</p>' +
      (feedback.correct ? "" : '<p class="learning-misconception">' + escapeHtml(item.misconception) + '</p>') +
      '<button class="subtle-button" data-retry-challenge type="button">Try another attempt</button></div>' : "";
    root.innerHTML = '<div class="learning-detail-heading"><div><span class="learning-tag">' + escapeHtml(item.difficulty) +
      '</span><h2>' + escapeHtml(item.title) + '</h2><p>' + escapeHtml(item.description) +
      '</p></div><button class="subtle-button" data-close-detail type="button">Back to challenges</button></div>' +
      '<div class="learning-prompt"><div class="eyebrow">Your task</div><p>' + escapeHtml(item.prompt) + '</p></div>' +
      '<fieldset class="learning-answers"><legend>Choose your answer</legend>' + options + '</fieldset>' +
      '<div class="learning-actions"><button class="workspace-action workspace-action-primary" data-submit-answer type="button">Check answer</button>' +
      '<button class="workspace-action" data-reveal-hint type="button"' + (hintsShown >= 3 ? " disabled" : "") +
      '>Reveal hint (' + hintsShown + '/3)</button><button class="subtle-button" data-visualize-challenge type="button">Open example in visualizer</button></div>' +
      (hints ? '<ol class="learning-hints">' + hints + '</ol>' : "") + result +
      '<div class="learning-attempt-meta">Status: ' + statusLabel(record.status) + ' · Attempts: ' + record.attempts.length +
      ' · Hints revealed in this attempt: ' + hintsShown + '</div>';
  }
  function selectChallenge(id) {
    selectedId = id;
    selectedAnswer = "";
    hintsShown = 0;
    feedback = null;
    renderChallengeDetail();
    $("#challengeDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function syncSectionStatuses(challenge, result, hintsUsed) {
    if (!result.correct) return;
    challenge.sectionIds.forEach(id => {
      const target = Progress.getSectionStatus(id);
      if (window.GrandLineLearning && window.GrandLineLearning.getStatus && window.GrandLineLearning.getStatus(id) !== target) {
        window.GrandLineLearning.setStatus(id, target);
      }
    });
  }
  function renderRecommendation() {
    const root = $("#challengeRecommendation");
    if (!root) return;
    const next = Progress.recommendation(Engine);
    if (!next) { root.innerHTML = ""; return; }
    root.innerHTML = '<div class="learning-recommendation"><div><div class="eyebrow">Recommended next</div><strong>' +
      escapeHtml(next.challenge.title) + '</strong><p>' + escapeHtml(next.reason) +
      '</p></div><button class="workspace-action workspace-action-primary" data-open-challenge="' +
      escapeHtml(next.challenge.id) + '" type="button">Start recommended challenge</button></div>';
  }
  function renderGuidedLearning() {
    const panel = $("#guidedLearningPath");
    if (!panel || !window.GrandLineLearning) return;
    const sectionId = window.GrandLineLearning.getCurrentSection();
    const status = window.GrandLineLearning.getStatus(sectionId);
    const title = $("#lessonTitle");
    const lessonName = title ? title.textContent.replace(/^[\\d.]+\\s*·\\s*/, "") : "your current lesson";
    const config = sectionOperations[sectionId];
    const prediction = Engine.list({ sectionId: sectionId, difficulty: "beginner" })[0] || null;
    const practice = Engine.list({ sectionId: sectionId, difficulty: "intermediate" })[0] || null;
    const stage = panel.querySelector('[data-guided-stage="learn"]');
    const learnButton = panel.querySelector('[data-guided-action="learn"]');
    const visualizeButton = panel.querySelector('[data-guided-action="visualize"]');
    const predictButton = panel.querySelector('[data-guided-action="predict"]');
    const practiceButton = panel.querySelector('[data-guided-action="practice"]');
    const current = $("#guidedLearningCurrent");
    const description = $("#guidedLearningDescription");
    if (current) current.textContent = sectionId + " · " + lessonName;
    if (description) description.textContent = status === "mastered"
      ? "You have marked this lesson as mastered. Revisit the example or practise a related challenge to keep the concept fresh."
      : status === "studied"
        ? "You have studied this lesson. Use the visualizer and a challenge to check that you can apply the idea independently."
        : "Start with the current lesson, inspect a worked example, then test your understanding with a challenge.";
    if (stage) {
      stage.dataset.state = status === "mastered" || status === "studied" ? "complete" : "current";
      stage.setAttribute("aria-current", status === "mastered" || status === "studied" ? "false" : "step");
    }
    if (learnButton) learnButton.textContent = status === "not-started" ? "Start current lesson" : "Continue current lesson";
    if (visualizeButton) {
      visualizeButton.disabled = false;
      visualizeButton.textContent = config ? "Open lesson example" : "Explore visualizer";
      visualizeButton.setAttribute("aria-describedby", "guidedLearningDescription");
    }
    if (predictButton) {
      predictButton.disabled = false;
      predictButton.textContent = prediction ? "Predict this result" : "Explore predictions";
      predictButton.title = prediction ? "Predict the result of a related beginner challenge" : "Browse the available prediction challenges";
    }
    if (practiceButton) {
      practiceButton.disabled = false;
      practiceButton.textContent = practice ? "Try an intermediate task" : "Browse practice tasks";
      practiceButton.title = practice ? "Practise a related task independently" : "Browse the available practice challenges";
    }
    const visualStage = panel.querySelector('[data-guided-stage="visualize"]');
    const predictStage = panel.querySelector('[data-guided-stage="predict"]');
    const practiceStage = panel.querySelector('[data-guided-stage="practice"]');
    if (visualStage) visualStage.dataset.state = config ? "available" : "explore";
    if (predictStage) predictStage.dataset.state = prediction ? "available" : "explore";
    if (practiceStage) practiceStage.dataset.state = practice ? "available" : "explore";
  }
  function runGuidedAction(action) {
    const sectionId = window.GrandLineLearning && window.GrandLineLearning.getCurrentSection();
    if (action === "learn") {
      const lesson = $("#lessonPanel");
      if (lesson) lesson.scrollIntoView({ behavior: "smooth", block: "start" });
      const heading = $("#lessonTitle");
      if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
      return;
    }
    if (action === "visualize") {
      const config = sectionOperations[sectionId];
      if (config) openVisualizer({
        lessonId: sectionId,
        label: sectionId + " · " + ($("#lessonTitle") ? $("#lessonTitle").textContent.split("·").slice(1).join("·").trim() : "Current lesson"),
        operation: config.operation, inputs: config.inputs, scrollY: window.scrollY
      });
      else if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("visualizer");
      return;
    }
    if (action === "predict" || action === "practice") {
      const difficulty = action === "predict" ? "beginner" : "intermediate";
      const item = Engine.list({ sectionId: sectionId, difficulty: difficulty })[0] || Engine.list({ difficulty: difficulty })[0];
      if (!item) return;
      selectChallenge(item.id);
      if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("challenges");
    }
  }
  function renderStorageNotices() {
    const html = Progress.isHealthy() ? "" : '<div class="learning-storage-warning" role="alert">Learning progress storage is unavailable or contains an unsupported record. Existing data has been preserved; progress changes may not survive reload.</div>';
    const challengeNotice = $("#challengeStorageNotice");
    const progressNotice = $("#progressStorageNotice");
    if (challengeNotice) challengeNotice.innerHTML = html;
    if (progressNotice) progressNotice.innerHTML = html;
  }
  function renderChallenges() {
    renderStorageNotices();
    renderRecommendation();
    renderChallengeSummary();
    renderChallengeList();
    renderChallengeDetail();
  }
  function renderProgress() {
    renderStorageNotices();
    const root = $("#progressDashboard");
    if (!root) return;
    const stats = Progress.stats();
    const overallPercent = Math.round(stats.challengesCompleted / Engine.list().length * 100);
    const nextActivity = Progress.recommendation(Engine);
    const state = snapshot();
    const difficulties = Engine.difficulties.map(difficulty => {
      const items = Engine.list({ difficulty: difficulty });
      const mastered = items.filter(item => recordFor(item.id).status === "mastered").length;
      const completed = items.filter(item => ["completed", "mastered"].includes(recordFor(item.id).status)).length;
      return '<div class="learning-breakdown-row"><span>' + escapeHtml(difficulty) + '</span><span>' +
        completed + ' completed · ' + mastered + ' mastered of ' + items.length + '</span></div>';
    }).join("");
    const activity = state.recentActivity.slice().reverse().slice(0, 8).map(item => {
      const title = item.title || (item.operation ? item.operation + " explored" : "Learning activity");
      const detail = item.type === "challenge-attempt"
        ? (item.correct ? "Correct" : "Incorrect") + " · " + item.difficulty + " · " + item.hintsUsed + " hint(s)"
        : "Visualizer operation completed";
      return '<li><strong>' + escapeHtml(title) + '</strong><span>' + escapeHtml(detail) + '</span></li>';
    }).join("");
    const sectionStatuses = state.sections;
    const progressDifficulty = $("#progressDifficultyFilter") ? $("#progressDifficultyFilter").value : "all";
    const progressMastery = $("#progressMasteryFilter") ? $("#progressMasteryFilter").value : "all";
    const challengeRows = Engine.list({ difficulty: progressDifficulty }).filter(item => progressMastery === "all" || recordFor(item.id).status === progressMastery).map(item => {
      const record = recordFor(item.id);
      return '<div class="learning-breakdown-row"><span>' + escapeHtml(item.title) + '</span><span>' + statusLabel(record.status) + " · " + record.attempts.length + " attempt(s)" + '</span></div>';
    }).join("");
    const sectionCounts = Object.values(sectionStatuses).reduce((acc, value) => {
      acc[value] = (acc[value] || 0) + 1; return acc;
    }, {});
    root.innerHTML = '<div class="learning-stats-grid">' +
      '<div class="learning-stat"><strong>' + stats.challengesStarted + '</strong><span>Challenges started</span></div>' +
      '<div class="learning-stat"><strong>' + stats.challengesCompleted + '</strong><span>Challenges completed</span></div>' +
      '<div class="learning-stat"><strong>' + stats.challengesMastered + '</strong><span>Challenges mastered</span></div>' +
      '<div class="learning-stat"><strong>' + stats.operationsExplored + '/7</strong><span>Array operations explored</span></div>' +
      '<div class="learning-stat"><strong>' + overallPercent + '%</strong><span>Overall challenge completion</span></div></div>' +
      '<div class="learning-progress-grid"><section class="learning-panel"><h3>Progress by structure</h3><div class="learning-breakdown-row"><strong>Array</strong><span>' +
      stats.operationsExplored + ' of 7 operations explored</span></div><div class="learning-breakdown-row"><span>Lessons studied</span><span>' +
      (sectionCounts.studied || 0) + '</span></div><div class="learning-breakdown-row"><span>Lessons mastered</span><span>' +
      (sectionCounts.mastered || 0) + '</span></div></section><section class="learning-panel"><h3>Difficulty breakdown</h3>' +
      difficulties + '</section></div><section class="learning-panel"><div class="learning-panel-heading"><h3>Challenge mastery</h3><div class="learning-filters"><label>Difficulty<select id="progressDifficultyFilter"><option value="all">All</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="interview">Interview</option></select></label><label>Mastery<select id="progressMasteryFilter"><option value="all">All statuses</option><option value="not-started">Not started</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="mastered">Mastered</option></select></label></div></div>' +
      (challengeRows || '<p class="learning-empty">No challenges match these filters.</p>') + '</section><section class="learning-panel"><h3>Recent activity</h3>' +
      (activity ? '<ul class="learning-activity">' + activity + '</ul>' : '<p class="learning-empty">Your challenge and visualizer activity will appear here.</p>') +
      '</section><section class="learning-panel"><h3>Next activity</h3><strong>' + escapeHtml(nextActivity ? nextActivity.challenge.title : "No challenge available") + '</strong><p>' + escapeHtml(nextActivity ? nextActivity.reason : "All available challenges are mastered.") + '</p>' +
      '<button class="workspace-action workspace-action-primary" data-go-recommendation type="button"' + (nextActivity ? "" : " disabled") + '>Open recommendation</button></section>';
    if ($("#progressDifficultyFilter")) $("#progressDifficultyFilter").value = progressDifficulty;
    if ($("#progressMasteryFilter")) $("#progressMasteryFilter").value = progressMastery;
  }
  function withExperimentSaveGuard(action) {
    if (!window.GrandLineExperiments || !window.GrandLineExperiments.flushSave || window.GrandLineExperiments.flushSave()) { action(); return; }
    if (window.GrandLineWorkspace && window.GrandLineWorkspace.confirm) {
      window.GrandLineWorkspace.confirm("The latest experiment changes could not be saved. Your in-memory work remains in this tab, but continuing may risk losing it. Continue?", "Unsaved experiment changes").then(function (confirmed) { if (confirmed) action(); });
    } else if (window.GrandLineWorkspace) window.GrandLineWorkspace.toast("The experiment could not be saved. Navigation was stopped to protect your work.");
  }
  function openVisualizer(config) {
    withExperimentSaveGuard(function () {
    lessonContext = config;
    if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("visualizer");
    let attempts = 0;
    const start = function () {
      if (!$("#vizBuild")) {
        attempts++;
        if (attempts < 40) window.setTimeout(start, 50);
        else if (window.GrandLineWorkspace) window.GrandLineWorkspace.toast("The visualizer is still loading. Try again in a moment.");
        return;
      }
      const opButton = document.querySelector('[data-operation="' + config.operation + '"]');
      if (window.GrandLineExperiments && window.GrandLineExperiments.startNew) {
        const started = window.GrandLineExperiments.startNew({ operation: config.operation, inputs: config.inputs });
        if (!started) return;
      } else if (opButton) opButton.click();
      const values = $("#vizValues"), argument = $("#vizArgument"), value = $("#vizValue");
      if (!values || !argument || !value) return;
      values.value = config.inputs.values;
      argument.value = config.inputs.argument;
      value.value = config.inputs.value;
      [values, argument, value].forEach(node => node.dispatchEvent(new Event("input", { bubbles: true })));
      $("#vizBuild").click();
      renderLessonContext();
    };
    start();
    });
  }
  function renderLessonContext() {
    const root = $("#dsaVisualizer");
    if (!root || !lessonContext) return;
    let banner = $("#lessonContextBanner", root);
    if (!banner) {
      banner = document.createElement("section");
      banner.id = "lessonContextBanner";
      banner.className = "lesson-context-banner";
      root.insertBefore(banner, root.firstChild);
    }
    banner.innerHTML = '<div><div class="eyebrow">' + (lessonContext.lessonId ? "Lesson context" : "Challenge context") + '</div><strong>' + escapeHtml(lessonContext.label) +
      '</strong><p>The ' + (lessonContext.lessonId ? "lesson" : "challenge") + ' example is loaded into a separate experiment. Your previous experiment remains saved.</p></div>' +
      '<div class="lesson-context-actions"><button class="subtle-button" data-reset-lesson-example type="button">Reset to source example</button>' +
      '<button class="subtle-button" data-start-fresh type="button">Start fresh</button>' +
      '<button class="workspace-action workspace-action-primary" data-return-lesson type="button">Return to ' + (lessonContext.sourcePage === "challenges" ? "challenges" : "lesson") + '</button></div>';
  }
  function returnToLesson() {
    withExperimentSaveGuard(function () {
      const context = lessonContext;
      lessonContext = null;
      const banner = $("#lessonContextBanner");
      if (banner) banner.remove();
      if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate(context && context.sourcePage ? context.sourcePage : "overview");
      if (context && context.lessonId && window.GrandLineLearning) window.GrandLineLearning.selectSection(context.lessonId, false);
      window.setTimeout(function () {
        if (context && Number.isFinite(context.scrollY)) window.scrollTo(0, context.scrollY);
        else if ($("#lessonPanel")) $("#lessonPanel").scrollIntoView({ block: "start" });
      }, 0);
    });
  }
  function resetLessonExample() {
    if (!lessonContext) return;
    const values = $("#vizValues"), argument = $("#vizArgument"), value = $("#vizValue");
    values.value = lessonContext.inputs.values;
    argument.value = lessonContext.inputs.argument;
    value.value = lessonContext.inputs.value;
    [values, argument, value].forEach(node => node.dispatchEvent(new Event("input", { bubbles: true })));
    $("#vizBuild").click();
  }
  function renderLessonActions() {
    const title = $("#lessonTitle");
    const footer = $("#lessonPanel .lesson-footer");
    if (!title || !footer) return;
    const match = title.textContent.match(/^([\d.]+)\s*·/);
    const sectionId = match && match[1];
    let actions = $("#lessonLearningActions");
    if (actions) actions.remove();
    const config = sectionOperations[sectionId];
    if (!config) return;
    actions = document.createElement("span");
    actions.id = "lessonLearningActions";
    actions.className = "lesson-learning-actions";
    const practice = document.createElement("button");
    practice.type = "button";
    practice.className = "subtle-button";
    practice.textContent = "Practice related challenge";
    practice.addEventListener("click", function () {
      const item = Engine.list({ sectionId: sectionId, difficulty: "beginner" })[0] ||
        Engine.list({ sectionId: sectionId })[0];
      if (!item) return;
      selectChallenge(item.id);
      if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("challenges");
    });
    const visualize = document.createElement("button");
    visualize.type = "button";
    visualize.className = "subtle-button";
    visualize.textContent = "Open in Array visualizer";
    visualize.addEventListener("click", function () {
      openVisualizer({
        lessonId: sectionId, label: sectionId + " · " + title.textContent.split("·").slice(1).join("·").trim(),
        operation: config.operation, inputs: config.inputs, scrollY: window.scrollY
      });
    });
    actions.append(practice, visualize);
    footer.insertBefore(actions, $("#nextSection", footer));
  }
  challengePage.innerHTML = '<div class="learning-workspace"><div class="learning-page-heading"><div><div class="eyebrow">Learning</div><h2>Challenges</h2><p>Practice the Array operations with curated tasks and deterministic variations. Hints are optional; retries are unlimited.</p></div></div>' +
    '<div id="challengeStorageNotice"></div><div id="challengeRecommendation"></div><div id="challengeSummary"></div><div class="learning-filters challenge-filters">' +
    '<label class="learning-filter-search">Search challenges<input id="challengeSearch" type="search" placeholder="Search by title, task, or operation…" autocomplete="off"></label>' +
    '<label>Operation<select id="challengeOperation"><option value="all">All operations</option><option value="traverse">Traversal</option><option value="access">Access</option><option value="update">Update</option><option value="insert">Insertion</option><option value="delete">Deletion</option><option value="linearSearch">Linear search</option><option value="binarySearch">Binary search</option></select></label>' +
    '<label>Difficulty<select id="challengeDifficulty"><option value="all">All difficulties</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="interview">Interview</option></select></label>' +
    '<label>Status<select id="challengeStatus"><option value="all">All statuses</option><option value="not-started">Not started</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="mastered">Mastered</option></select></label></div>' +
    '<div class="learning-results-line"><span id="challengeResultsCount" role="status" aria-live="polite">Showing all challenges</span></div><div id="challengeList" class="learning-card-grid"></div><section id="challengeDetail" class="learning-detail" hidden></section></div>';
  progressPage.innerHTML = '<div class="learning-workspace"><div class="learning-page-heading"><div><div class="eyebrow">Learning</div><h2>Progress</h2><p>Challenge mastery, explored Array operations, curriculum status, and recent activity.</p></div></div><div id="progressStorageNotice"></div><div id="progressDashboard"></div></div>';
  $("#challengeSearch").addEventListener("input", renderChallengeList);
  $("#challengeOperation").addEventListener("change", renderChallengeList);
  $("#challengeDifficulty").addEventListener("change", renderChallengeList);
  $("#challengeStatus").addEventListener("change", renderChallengeList);
  progressPage.addEventListener("change", function (event) { if (event.target.id === "progressDifficultyFilter" || event.target.id === "progressMasteryFilter") renderProgress(); });
  progressPage.addEventListener("click", function (event) {
    if (!event.target.closest("[data-go-recommendation]")) return;
    const next = Progress.recommendation(Engine);
    if (!next) return;
    if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("challenges");
    selectChallenge(next.challenge.id);
  });
  const guidedPath = $("#guidedLearningPath");
  if (guidedPath) guidedPath.addEventListener("click", function (event) {
    const button = event.target.closest("[data-guided-action]");
    if (button && !button.disabled) runGuidedAction(button.dataset.guidedAction);
  });
  challengePage.addEventListener("change", function (event) {
    if (event.target.matches('input[name="challengeAnswer"]')) selectedAnswer = event.target.value;
  });
  challengePage.addEventListener("click", function (event) {
    const open = event.target.closest("[data-open-challenge]");
    if (open) { selectChallenge(open.dataset.openChallenge); return; }
    if (event.target.closest("[data-close-detail]")) { selectedId = ""; renderChallengeDetail(); return; }
    if (event.target.closest("[data-retry-challenge]")) { selectedAnswer = ""; hintsShown = 0; feedback = null; renderChallengeDetail(); return; }
    if (event.target.closest("[data-reveal-hint]")) {
      if (hintsShown < 3) hintsShown++;
      renderChallengeDetail(); return;
    }
    if (event.target.closest("[data-submit-answer]")) {
      const item = Engine.get(selectedId);
      const checked = $('input[name="challengeAnswer"]:checked', $("#challengeDetail"));
      if (!checked) { window.GrandLineWorkspace.toast("Choose an answer before checking it."); return; }
      selectedAnswer = checked.value;
      const result = Engine.evaluate(selectedId, selectedAnswer);
      const previousRecord = Progress.snapshot().challenges[selectedId];
      Progress.recordAttempt(item, { correct: result.correct, hintsUsed: hintsShown, answer: selectedAnswer });
      if (result.correct && (!previousRecord || previousRecord.status === "not-started" || previousRecord.status === "in-progress" || previousRecord.status === "completed" && hintsShown < 3)) {
        document.dispatchEvent(new CustomEvent("grand-line:challenge-completed", { detail: { title: "Challenge " + (hintsShown === 3 ? "completed" : "mastered"), message: item.title + " · " + item.difficulty + " · " + (hintsShown === 3 ? "Completed" : "Mastered") } }));
      }
      syncSectionStatuses(item, result, hintsShown);
      feedback = result;
      renderChallengeDetail(); renderChallengeList(); renderRecommendation(); renderProgress();
      if (!Progress.isHealthy()) { document.dispatchEvent(new CustomEvent("grand-line:storage-error", { detail: { title: "Learning progress save failed", message: "Learning progress could not be saved. Existing data was preserved." } })); if (window.GrandLineWorkspace) window.GrandLineWorkspace.toast("Progress could not be saved. Your current tab still has the result."); }
      else if (result.correct && window.GrandLineWorkspace) window.GrandLineWorkspace.toast("Challenge progress saved.");
      return;
    }
    if (event.target.closest("[data-visualize-challenge]")) {
      const item = Engine.get(selectedId);
      openVisualizer({
        lessonId: null, sourcePage: "challenges", label: item.title,
        operation: item.operation, inputs: item.inputs, scrollY: 0
      });
      return;
    }
    if (event.target.closest("[data-go-recommendation]")) {
      const next = Progress.recommendation(Engine);
      if (next) { selectChallenge(next.challenge.id); if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("challenges"); }
    }
  });
  function attachCompletionObserver() {
    const completion = $("#vizCompletion");
    if (!completion || completion.dataset.learningProgressObserved === "true" || typeof MutationObserver === "undefined") return;
    completion.dataset.learningProgressObserved = "true";
    const observer = new MutationObserver(function () {
      if (!completion.hidden) {
        const operationTitle = $("#vizOperationTitle");
        const labels = { "Traverse": "traverse", "Access by index": "access", "Update value": "update", "Insert at index": "insert", "Delete at index": "delete", "Linear search": "linearSearch", "Binary search": "binarySearch" };
        const operation = operationTitle && labels[operationTitle.textContent];
        if (operation) {
          const firstCompletion = Progress.recordOperationExplored(operation);
          if (firstCompletion && Progress.stats().operationsExplored === 7) document.dispatchEvent(new CustomEvent("grand-line:progress-milestone", { detail: { title: "Array exploration complete", message: "All seven Array operations have been explored." } }));
          const sectionId = ({ traverse: "3.4", access: "3.4", update: "3.4", insert: "3.4", delete: "3.4", linearSearch: "11.4", binarySearch: "11.6" })[operation];
          if (firstCompletion && sectionId && Progress.getSectionStatus(sectionId) !== "mastered" && Progress.getSectionStatus(sectionId) !== "studied") {
            Progress.setSectionStatus(sectionId, "studied");
            if (window.GrandLineLearning && window.GrandLineLearning.getStatus(sectionId) !== "mastered") window.GrandLineLearning.setStatus(sectionId, "studied");
          }
          if (!Progress.isHealthy() && window.GrandLineWorkspace) window.GrandLineWorkspace.toast("Progress could not be saved. Your current tab still has the result.");
          renderProgress();
        }
      }
    });
    observer.observe(completion, { attributes: true, attributeFilter: ["hidden"] });
  }
  const visualizerMount = $("#dsaVisualizer");
  if (visualizerMount && typeof MutationObserver !== "undefined") {
    new MutationObserver(attachCompletionObserver).observe(visualizerMount, { childList: true, subtree: true });
  }
  attachCompletionObserver();
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-reset-lesson-example]")) resetLessonExample();
    else if (event.target.closest("[data-return-lesson]")) returnToLesson();
    else if (event.target.closest("[data-start-fresh]")) {
      lessonContext = null;
      const banner = $("#lessonContextBanner");
      if (banner) banner.remove();
      const fresh = $("#vizNewExperiment");
      if (fresh) fresh.click();
      const restore = $("#vizRestore");
      if (restore) restore.click();
      const build = $("#vizBuild");
      if (build) build.click();
    }
  });
  const lessonTitle = $("#lessonTitle");
  if (lessonTitle && typeof MutationObserver !== "undefined") {
    new MutationObserver(function () { renderLessonActions(); renderGuidedLearning(); }).observe(lessonTitle, { childList: true, characterData: true, subtree: true });
  }
  if (window.GrandLineLearning && window.GrandLineLearning.setStatus) {
    const originalSetStatus = window.GrandLineLearning.setStatus;
    const originalSelectSection = window.GrandLineLearning.selectSection;
    window.GrandLineLearning.setStatus = function (id, status) {
      Progress.setSectionStatus(id, status);
      originalSetStatus(id, status);
    };
    window.GrandLineLearning.selectSection = function (id, scroll) {
      const result = originalSelectSection(id, scroll);
      Progress.setCurrentSection(id);
      return result;
    };
  }
  renderLessonActions();
  renderGuidedLearning();
  renderChallenges();
  renderProgress();
  document.addEventListener("change", function (event) {
    let sectionId = "";
    if (event.target.id === "currentStatus" && window.GrandLineLearning) sectionId = window.GrandLineLearning.getCurrentSection();
    else if (event.target.classList && event.target.classList.contains("section-select")) {
      const match = String(event.target.getAttribute("aria-label") || "").match(/^Learning status for ([\d.]+)/);
      sectionId = match ? match[1] : "";
    }
    if (sectionId && ["not-started", "in-progress", "studied", "mastered"].includes(event.target.value)) {
      Progress.setSectionStatus(sectionId, event.target.value);
      renderProgress();
    }
  });
  document.addEventListener("grand-line:learning-progress-updated", function () {
    renderChallenges(); renderProgress(); renderGuidedLearning();
  });
})();
