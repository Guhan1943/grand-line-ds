/*
 * Canonical concept index for Grand Line DSA.
 *
 * This file intentionally does not copy lesson HTML, Java code, traces, or
 * problem content. Each entry points to the existing textbook section record
 * by sectionId. The existing lesson renderer remains the source of lesson
 * content.
 *
 * Initial granularity: one concept entry per textbook section. Sections can
 * later be split into multiple concept blocks when the UI needs that level of
 * granularity; existing lesson files do not need to be rewritten.
 *
 * Topic assignments are intentionally empty until the topic taxonomy is
 * defined and reviewed.
 */
(function (global) {
  "use strict";

  var chapters = global.GRAND_LINE_BOOK_CURRICULUM || [];
  var concepts = [];
  var byId = Object.create(null);
  var bySectionId = Object.create(null);

  chapters.forEach(function (chapter) {
    (chapter.sections || []).forEach(function (section, sectionIndex) {
      var sectionId = section[0];
      var conceptId = "section-" + String(sectionId).replace(/[^a-zA-Z0-9]+/g, "-");

      var concept = {
        id: conceptId,
        title: section[1],
        sectionId: sectionId,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        order: sectionIndex + 1,

        // Resolve this key against the existing lesson map at render time.
        lessonRef: sectionId,

        // Populate when the topic taxonomy is ready. One concept may have
        // multiple topic IDs; the lesson itself remains stored only once.
        topicIds: []
      };

      concepts.push(concept);
      byId[conceptId] = concept;
      bySectionId[sectionId] = concept;
    });
  });

  global.GRAND_LINE_CONCEPT_REGISTRY = concepts;
  global.GRAND_LINE_CONCEPTS_BY_ID = byId;
  global.GRAND_LINE_CONCEPTS_BY_SECTION = bySectionId;
})(window);
