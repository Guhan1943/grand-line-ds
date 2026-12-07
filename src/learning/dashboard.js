(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const progress = () => window.GrandLineLearningProgress;
  const learning = () => window.GrandLineLearning;
  function allSections() {
    return (learning()?.getCurriculum() || []).flatMap((chapter) => chapter.sections.map((section) => ({ id: section[0], title: section[1], chapter: chapter.title, chapterNumber: chapter.number })));
  }
  function statusLabel(status) { return ({ "not-started": "Not started", "in-progress": "In progress", studied: "Studied", mastered: "Mastered" })[status] || "Not started"; }
  function route(page) { window.GrandLineWorkspace?.navigate(page); }
  function openLesson(id) {
    route("overview");
    window.setTimeout(() => learning()?.selectSection(id, true), 0);
  }
  function formatWhen(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "";
    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
  }
  function renderResume(sections, snapshot) {
    const currentId = snapshot.current || learning()?.getCurrentSection() || sections[0]?.id;
    const current = sections.find((item) => item.id === currentId) || sections[0];
    if (!current) return;
    const status = learning()?.getStatus(current.id) || snapshot.sections?.[current.id] || "not-started";
    $("dashboardResumeLesson").textContent = `${current.id} · ${current.title}`;
    $("dashboardResumeChapter").textContent = `Module ${current.chapterNumber} · ${current.chapter}`;
    $("dashboardResumeMeta").textContent = `Lesson ${sections.findIndex((item) => item.id === current.id) + 1} of ${sections.length}`;
    $("dashboardResumeStatus").textContent = statusLabel(status);
    $("dashboardResumeStatus").dataset.status = status;
    const next = sections[Math.min(sections.findIndex((item) => item.id === current.id) + 1, sections.length - 1)];
    const recommendation = status === "mastered" ? next : current;
    $("dashboardRecommendationLesson").textContent = `${recommendation.id} · ${recommendation.title}`;
    $("dashboardRecommendationReason").textContent = status === "mastered" && recommendation.id !== current.id ? `You marked ${current.id} as mastered. The next lesson in the curriculum is ready.` : `Continue your current lesson, then mark your understanding when you are ready.`;
    $("dashboardNextSummary").textContent = status === "mastered" && recommendation.id !== current.id ? `You mastered ${current.title}. ${recommendation.title} is next in the curriculum.` : `Continue ${current.title} in ${current.chapter}.`;
    $("dashboardContinue").onclick = () => openLesson(current.id);
    $("dashboardOpenLesson").onclick = () => openLesson(current.id);
    $("dashboardRecommendationAction").onclick = () => openLesson(recommendation.id);
  }
  function renderProgress(sections, snapshot) {
    const statuses = snapshot.sections || {};
    const studied = Object.values(statuses).filter((status) => status === "studied" || status === "mastered").length;
    const mastered = Object.values(statuses).filter((status) => status === "mastered").length;
    const challengeCount = progress()?.stats()?.challengesCompleted || 0;
    $("dashboardStudied").textContent = studied;
    $("dashboardMastered").textContent = mastered;
    $("dashboardChallenges").textContent = challengeCount;
    const ratio = sections.length ? Math.min(1, studied / sections.length) : 0;
    const percent = Math.round(ratio * 100);
    $("dashboardProgressBar").setAttribute("aria-valuemax", String(sections.length));
    $("dashboardProgressBar").setAttribute("aria-valuenow", String(studied));
    $("dashboardProgressBar").setAttribute("aria-valuetext", `${studied} of ${sections.length} lessons studied or mastered`);
    $("dashboardProgressFill").style.width = `${percent}%`;
    $("dashboardProgressCaption").textContent = studied ? `${studied} of ${sections.length} lessons studied or mastered · ${percent}%` : "No lessons marked studied yet. Start with your current lesson when you are ready.";
  }
  function renderDomains(sections, snapshot) {
    const root = $("dashboardDomains");
    const domains = window.GRAND_LINE_DOMAINS || [];
    const topics = window.GRAND_LINE_TOPICS || [];
    const getTopics = window.GRAND_LINE_GET_TOPIC_IDS || (() => []);
    root.replaceChildren();
    domains.forEach((domain) => {
      const topicIds = new Set(topics.filter((topic) => topic.domainId === domain.id).map((topic) => topic.id));
      const ids = new Set();
      sections.forEach((section) => {
        if (getTopics(section.id, section.chapterNumber).some((id) => topicIds.has(id))) ids.add(section.id);
      });
      const done = [...ids].filter((id) => ["studied", "mastered"].includes(snapshot.sections?.[id])).length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dashboard-domain";
      button.innerHTML = `<span><strong></strong><small></small></span><span class="dashboard-domain-count"></span>`;
      button.querySelector("strong").textContent = domain.title;
      button.querySelector("small").textContent = `${done} of ${ids.size} lessons studied`;
      button.querySelector(".dashboard-domain-count").textContent = `${ids.size} lessons`;
      button.setAttribute("aria-label", `${domain.title}: ${done} of ${ids.size} lessons studied. Browse this domain.`);
      button.addEventListener("click", () => { route("curriculum"); const filter = $("topicDomainFilter"); if (filter) { filter.value = domain.id; filter.dispatchEvent(new Event("change", { bubbles: true })); } });
      root.append(button);
    });
  }
  function renderActivity(snapshot) {
    const root = $("dashboardActivityList");
    const rows = (snapshot.recentActivity || []).filter((item) => item && typeof item === "object").slice().sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0)).slice(0, 5);
    root.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("p"); empty.className = "dashboard-empty";
      empty.textContent = "Your challenge and visualizer activity will appear here as you use them.";
      root.append(empty); return;
    }
    rows.forEach((item) => {
      const row = document.createElement("div"); row.className = "dashboard-activity-row";
      const title = item.type === "challenge-attempt" ? `${item.correct ? "Solved" : "Attempted"}: ${item.title || "Challenge"}` : `Explored: ${item.operation || "Array operation"}`;
      const detail = item.type === "challenge-attempt" ? `${item.difficulty || "Challenge"} · ${item.hintsUsed || 0} hints used` : "Array visualizer";
      row.innerHTML = `<span class="dashboard-activity-mark" aria-hidden="true"></span><span class="dashboard-activity-copy"><strong></strong><small></small></span><time></time>`;
      row.querySelector("strong").textContent = title;
      row.querySelector("small").textContent = detail;
      const timestamp = Number(item.at || item.completedAt);
      const time = row.querySelector("time");
      if (Number.isFinite(timestamp) && timestamp > 0) {
        time.textContent = formatWhen(timestamp);
        time.dateTime = new Date(timestamp).toISOString();
      } else time.remove();
      root.append(row);
    });
  }
  function render() {
    const sections = allSections();
    const snapshot = progress()?.snapshot() || { current: learning()?.getCurrentSection(), sections: {}, recentActivity: [] };
    const profile = window.GrandLineProfile?.get();
    $("dashboardLearnerName").textContent = profile?.displayName || "Learner";
    renderResume(sections, snapshot);
    renderProgress(sections, snapshot);
    renderDomains(sections, snapshot);
    renderActivity(snapshot);
  }
  document.querySelectorAll("[data-dashboard-route]").forEach((button) => button.addEventListener("click", () => route(button.dataset.dashboardRoute)));
  document.addEventListener("grand-line:learning-progress-updated", render);
  document.addEventListener("grand-line:profile-updated", render);
  document.addEventListener("DOMContentLoaded", render);
  if (document.readyState !== "loading") render();
})();
