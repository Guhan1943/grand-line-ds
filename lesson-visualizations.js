(function (global) {
  "use strict";

  const examples = {
    "3.4": {
      type: "array",
      title: "Array memory and index access",
      intro: "An array stores elements in indexed positions. The example shows how an index identifies one value.",
      values: [12, 7, 19, 4],
      steps: [
        { active: 0, explanation: "Start at index 0. The first element is 12.", prediction: "inspect" },
        { active: 1, explanation: "Index 1 refers directly to the second element: 7.", prediction: "inspect" },
        { active: 2, explanation: "Index 2 refers to 19. No traversal through earlier elements is required.", prediction: "inspect" },
        { active: 3, explanation: "Index 3 refers to 4. The array keeps each value at its indexed position.", prediction: "finish" }
      ]
    },
    "11.4": {
      type: "search",
      title: "Linear search",
      intro: "Linear search checks elements from left to right until it finds the target or reaches the end.",
      values: [4, 7, 9, 12],
      target: 9,
      steps: [
        { active: 0, explanation: "Compare 4 with target 9. They are different, so continue to the next index.", prediction: "continue" },
        { active: 1, explanation: "Compare 7 with target 9. They are different, so continue.", prediction: "continue" },
        { active: 2, explanation: "Compare 9 with target 9. The target is found at index 2.", prediction: "found" }
      ]
    },
    "11.6": {
      type: "binary",
      title: "Binary search",
      intro: "Binary search requires sorted data. Each comparison removes the half that cannot contain the target.",
      values: [1, 3, 5, 7, 9],
      target: 7,
      steps: [
        { low: 0, high: 4, mid: 2, active: 2, eliminated: [], explanation: "low = 0, high = 4. mid = 2, so array[mid] is 5. Since 7 is greater than 5, discard indices 0 through 2.", prediction: "right" },
        { low: 3, high: 4, mid: 3, active: 3, eliminated: [0,1,2], explanation: "Search the remaining right half. mid = 3 and array[3] is 7, so the target is found.", prediction: "found" }
      ]
    },
    "2.2": {
      type: "recursion",
      title: "Recursive calls and the base case",
      intro: "Each call works with its own parameter. The call stack keeps unfinished calls until the base case returns.",
      steps: [
        { stack: ["printDown(3)"], explanation: "printDown(3) prints 3, then calls printDown(2).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)"], explanation: "A new frame is added for printDown(2). It prints 2 and calls printDown(1).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)"], explanation: "printDown(1) prints 1 and calls printDown(0).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)", "printDown(0)"], explanation: "printDown(0) reaches the base case and returns without another recursive call.", prediction: "return" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)"], explanation: "The printDown(0) frame is removed. Control returns to printDown(1).", prediction: "return" },
        { stack: ["printDown(3)", "printDown(2)"], explanation: "printDown(1) finishes and its frame is removed. The caller printDown(2) resumes.", prediction: "return" },
        { stack: ["printDown(3)"], explanation: "printDown(2) finishes. The final active frame is printDown(3).", prediction: "return" },
        { stack: [], explanation: "printDown(3) finishes. The call stack is empty. Output was 3, 2, 1.", prediction: "finish" }
      ]
    },
    "2.4": {
      type: "recursion",
      title: "Base case and recursive case",
      intro: "A recursive method needs a stopping condition and a recursive step that makes progress toward it.",
      steps: [
        { stack: ["factorial(4)"], explanation: "factorial(4) is not the base case. It delegates to factorial(3).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) delegates to factorial(2).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) delegates to factorial(1).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], explanation: "factorial(1) matches the base case and returns 1.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) resumes and returns 2 × 1 = 2.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) resumes and returns 3 × 2 = 6.", prediction: "return" },
        { stack: ["factorial(4)"], explanation: "factorial(4) resumes and returns 4 × 6 = 24.", prediction: "finish" }
      ]
    },
    "2.5": {
      type: "recursion",
      title: "Recursion and call-stack memory",
      intro: "Every active recursive call owns a separate stack frame. Frames are removed in last-in, first-out order.",
      steps: [
        { stack: ["factorial(4)"], explanation: "The first call creates a frame for factorial(4).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) gets its own frame. factorial(4) remains active.", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) is added above the earlier frames.", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], explanation: "factorial(1) is the top frame and reaches the base case.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(1) returns and its frame is removed first.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(2) returns next. The stack shrinks from the top.", prediction: "return" },
        { stack: ["factorial(4)"], explanation: "factorial(3) returns. Only factorial(4) remains.", prediction: "return" },
        { stack: [], explanation: "factorial(4) returns. All frames have been removed.", prediction: "finish" }
      ]
    }
  };

  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  let current = null;
  let stepIndex = 0;

  function visualMarkup(config, step) {
    if (config.type === "recursion") {
      return '<div class="lesson-stack" aria-label="Call stack, top to bottom">' +
        (step.stack.length ? step.stack.slice().reverse().map((frame, index) => '<div class="lesson-stack-frame"><span>Frame ' + (index + 1) + '</span><strong>' + escapeHtml(frame) + '</strong></div>').join("") : '<p class="lesson-viz-empty">The call stack is empty.</p>') +
        '</div><p class="lesson-viz-note">Top of stack: ' + (step.stack.length ? escapeHtml(step.stack[step.stack.length - 1]) : "none") + '</p>';
    }
    const cells = config.values.map((value, index) => {
      const active = step.active === index || step.mid === index;
      const eliminated = (step.eliminated || []).includes(index);
      return '<div class="lesson-array-cell' + (active ? ' is-active' : '') + (eliminated ? ' is-eliminated' : '') + '"><strong>' + value + '</strong><span>index ' + index + '</span></div>';
    }).join("");
    let note = "";
    if (config.type === "binary") note = '<p class="lesson-viz-note">low = ' + step.low + ' · mid = ' + step.mid + ' · high = ' + step.high + ' · target = ' + config.target + '</p>';
    else if (config.type === "search") note = '<p class="lesson-viz-note">Target = ' + config.target + ' · current index = ' + step.active + '</p>';
    else note = '<p class="lesson-viz-note">Direct access: array[' + step.active + '] = ' + config.values[step.active] + '</p>';
    return '<div class="lesson-array-visual" aria-label="Array values by index">' + cells + '</div>' + note;
  }

  const predictionLabels = {
    call: "Another recursive call is added",
    return: "The most recent call returns",
    inspect: "The next array index is inspected",
    continue: "Continue to the next element",
    right: "Search the right half",
    found: "The target is found",
    finish: "The operation finishes"
  };

  function predictionChoices(config) {
    const choices = config.type === "array" ? ["inspect", "finish"]
      : config.type === "search" ? ["continue", "found"]
      : config.type === "binary" ? ["right", "found"]
      : ["call", "return", "finish"];
    return choices.map(value => '<option value="' + value + '">' + predictionLabels[value] + '</option>').join("");
  }

  function render() {
    const root = document.getElementById("lessonVisualization");
    if (!root || !current) return;
    const step = current.steps[stepIndex];
    root.hidden = false;
    root.innerHTML = '<div class="lesson-viz-heading"><div><div class="eyebrow">Concept visualization</div><h3>' + escapeHtml(current.title) + '</h3><p>' + escapeHtml(current.intro) + '</p></div><span class="lesson-viz-counter">Step ' + (stepIndex + 1) + ' of ' + current.steps.length + '</span></div>' +
      '<div class="lesson-viz-stage">' + visualMarkup(current, step) + '</div>' +
      '<p class="lesson-viz-explanation" aria-live="polite">' + escapeHtml(step.explanation) + '</p>' +
      '<details class="lesson-viz-predict" ' + (stepIndex === current.steps.length - 1 ? 'hidden' : '') + '><summary>Pause and predict the next step</summary><div class="lesson-viz-predict-body"><label for="lessonVizPrediction">What do you expect next?</label><select id="lessonVizPrediction"><option value="">Choose a prediction</option>' + predictionChoices(current) + '</select><button type="button" class="subtle-button" data-lesson-viz-check>Check prediction</button><p id="lessonVizFeedback" role="status" aria-live="polite"></p></div></details>' +
      '<div class="lesson-viz-controls"><button type="button" class="subtle-button" data-lesson-viz-reset>Reset</button><div><button type="button" class="subtle-button" data-lesson-viz-prev ' + (stepIndex === 0 ? 'disabled' : '') + '>← Previous</button> <button type="button" class="workspace-action workspace-action-primary" data-lesson-viz-next ' + (stepIndex === current.steps.length - 1 ? 'disabled' : '') + '>Next step →</button></div></div>';
  }

  function show(sectionId) {
    const root = document.getElementById("lessonVisualization");
    const config = examples[sectionId];
    current = config || null;
    stepIndex = 0;
    if (!root) return;
    if (!config) { root.hidden = true; root.innerHTML = ""; return; }
    render();
  }

  document.addEventListener("grand-line:lesson-rendered", event => show(event.detail && event.detail.sectionId));
  document.addEventListener("click", event => {
    const root = document.getElementById("lessonVisualization");
    if (!root || !current) return;
    if (event.target.closest("[data-lesson-viz-reset]")) { stepIndex = 0; render(); return; }
    if (event.target.closest("[data-lesson-viz-prev]") && stepIndex > 0) { stepIndex--; render(); return; }
    if (event.target.closest("[data-lesson-viz-next]") && stepIndex < current.steps.length - 1) { stepIndex++; render(); return; }
    if (event.target.closest("[data-lesson-viz-check]")) {
      const select = root.querySelector("#lessonVizPrediction");
      const feedback = root.querySelector("#lessonVizFeedback");
      if (!select || !feedback || !select.value) { if (feedback) feedback.textContent = "Choose a prediction first."; return; }
      const expected = current.steps[stepIndex].prediction;
      feedback.textContent = select.value === expected
        ? "Correct. " + current.steps[Math.min(stepIndex + 1, current.steps.length - 1)].explanation
        : "Not quite. Think about the current state and the next operation, then try again.";
    }
  });

  global.GrandLineLessonVisualizations = { show: show, has: sectionId => Boolean(examples[sectionId]) };
})(window);
