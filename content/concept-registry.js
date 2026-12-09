/*
 * Canonical lesson concept index for Grand Line DSA.
 *
 * Lesson HTML, Java code, traces, and problem content remain in their
 * existing lesson/resource files. This registry indexes lessons and connects them to topic classifications.
 *
 * Initial granularity: one concept entry per lesson. Topic
 * classification is many-to-many; the canonical lesson remains in one place.
 */
(function (global) {
  "use strict";

  var chapters = global.GRAND_LINE_CURRICULUM || global.GRAND_LINE_BOOK_CURRICULUM || [];
  var getTopicIds = global.GRAND_LINE_GET_TOPIC_IDS || function () { return []; };
  var concepts = [];
  var byId = Object.create(null);
  var bySectionId = Object.create(null);
  var byTopicId = Object.create(null);

  (global.GRAND_LINE_TOPICS || []).forEach(function (topic) {
    byTopicId[topic.id] = [];
  });

  chapters.forEach(function (chapter) {
    (chapter.sections || []).forEach(function (section, sectionIndex) {
      var sectionId = section[0];
      var conceptId = "section-" + String(sectionId).replace(/[^a-zA-Z0-9]+/g, "-");
      var topicIds = getTopicIds(sectionId, chapter.number);

      var concept = {
        id: conceptId,
        title: section[1],
        sectionId: sectionId,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        order: sectionIndex + 1,
        lessonRef: sectionId,
        topicIds: topicIds
      };

      concepts.push(concept);
      byId[conceptId] = concept;
      bySectionId[sectionId] = concept;

      topicIds.forEach(function (topicId) {
        if (byTopicId[topicId]) byTopicId[topicId].push(concept);
      });
    });
  });

  (global.GRAND_LINE_TOPICS || []).forEach(function (topic) {
    if (!topic.entryLessonId) return;
    var entry = bySectionId[topic.entryLessonId];
    var items = byTopicId[topic.id];
    if (!entry || items.indexOf(entry) < 0 || items[0] === entry) return;
    byTopicId[topic.id] = [entry].concat(
      items.filter(function (item) { return item !== entry && item.chapterNumber === entry.chapterNumber; }),
      items.filter(function (item) { return item.chapterNumber !== entry.chapterNumber; })
    );
  });

  global.GRAND_LINE_CONCEPT_REGISTRY = concepts;
  global.GRAND_LINE_CONCEPTS_BY_ID = byId;
  global.GRAND_LINE_CONCEPTS_BY_SECTION = bySectionId;
  global.GRAND_LINE_CONCEPTS_BY_TOPIC = byTopicId;
})(window);
