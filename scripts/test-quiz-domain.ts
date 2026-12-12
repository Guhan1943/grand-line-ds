import { guidedPractice } from "../src/features/curriculum/guided-practice/content";
import assert from "node:assert/strict";
import manifest from "../content/dsa/manifest.json";
import { buildQuizAnswerFeedback, gradeQuiz, isCompleteValidSubmission, type GradedQuestion } from "../src/features/quizzes/domain";
import { starterQuizzes } from "../src/features/quizzes/content";
import { quizSubmissionSchema } from "../src/features/quizzes/schemas";

const questions: GradedQuestion[] = [
  { id: "q1", prompt: "First?", lessonId: "3.4", options: [{ id: "a", text: "A" }, { id: "b", text: "B" }], correctAnswer: "a", explanation: "A is correct." },
  { id: "q2", prompt: "Second?", options: [{ id: "x", text: "X" }, { id: "y", text: "Y" }], correctAnswer: "y", explanation: null },
];
const answers = [{ questionId: "q1", selectedAnswer: "a" }, { questionId: "q2", selectedAnswer: "x" }];

assert.equal(isCompleteValidSubmission(questions, answers), true);
assert.equal(isCompleteValidSubmission(questions, answers.slice(0, 1)), false);
assert.equal(isCompleteValidSubmission(questions, [...answers, { questionId: "q3", selectedAnswer: "a" }]), false);
assert.deepEqual(gradeQuiz(questions, answers), {
  score: 1,
  totalQuestions: 2,
  answers: [
    { questionId: "q1", selectedAnswer: "a", correctAnswer: "a", isCorrect: true, explanation: "A is correct." },
    { questionId: "q2", selectedAnswer: "x", correctAnswer: "y", isCorrect: false, explanation: null },
  ],
});
assert.deepEqual(buildQuizAnswerFeedback(questions[0], { selectedAnswer: "a", isCorrect: true }), {
  questionId: "q1", prompt: "First?", lessonId: "3.4", selectedAnswer: "A", correctAnswer: "A", isCorrect: true, explanation: "A is correct.",
});
assert.equal(buildQuizAnswerFeedback(questions[0], { selectedAnswer: "b", isCorrect: false }).correctAnswer, "A");
assert.deepEqual(buildQuizAnswerFeedback(questions[0], { selectedAnswer: "a", isCorrect: false }), {
  questionId: "q1", prompt: "First?", lessonId: "3.4", selectedAnswer: "A", correctAnswer: null, isCorrect: false, explanation: null,
});
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers }).success, true);
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers: [answers[0], answers[0]] }).success, false);
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers: [] }).success, false);
assert.equal(isCompleteValidSubmission([{ ...questions[0], correctAnswer: "missing" }], [{ questionId: "q1", selectedAnswer: "a" }]), false);
const expectedQuestionCounts: Record<string, number> = {
  "algorithm-analysis": 4,
  arrays: 5,
  recursion: 3,
  sorting: 4,
  stacks: 4,
  greedy: 4,
  "divide-and-conquer": 4,
  graphs: 3,
  "graph-algorithms": 3,
  "dynamic-programming": 3,
};
assert.deepEqual(starterQuizzes.map(({ topicId }) => topicId).sort(), manifest.topics.map(({ id }) => id).sort());
assert.equal(new Set(starterQuizzes.map(({ id }) => id)).size, starterQuizzes.length);
const questionIds = new Set<string>();
for (const quiz of starterQuizzes) {
  const topic = manifest.topics.find(({ id }) => id === quiz.topicId);
  assert(topic, quiz.topicId);
  assert.equal(quiz.questions.length, expectedQuestionCounts[quiz.topicId] ?? 3, quiz.id);
  for (const question of quiz.questions) {
    assert(!questionIds.has(question.id), question.id);
    questionIds.add(question.id);
    assert(topic.coreLessonIds.includes(question.lessonId), `${question.id} must review a taught lesson`);
    assert.equal(new Set(question.options.map(({ text }) => text.trim())).size, question.options.length, question.id);
    assert(question.options.some((option) => option.id === question.correctAnswer), question.id);
  }
  const correctSubmission = quiz.questions.map(({ id, correctAnswer }) => ({ questionId: id, selectedAnswer: correctAnswer }));
  assert(isCompleteValidSubmission(quiz.questions, correctSubmission), quiz.id);
  assert.equal(gradeQuiz(quiz.questions, correctSubmission).score, quiz.questions.length, quiz.id);
}
const directReviewIds = new Set(starterQuizzes.flatMap(({ questions }) => questions.map(({ lessonId }) => lessonId)));
for (const lessonId of Object.keys(guidedPractice)) assert(directReviewIds.has(lessonId), "Missing knowledge check for " + lessonId);
const traversal = starterQuizzes.find(({ id }) => id === "graph-algorithms-check");
assert.deepEqual(traversal?.questions.slice(1).map(({ id }) => id), ["graphs-q2", "graphs-q3"]);
for (const changedId of ["analysis-q2", "arrays-q1"]) {
  const question = starterQuizzes.flatMap((quiz) => quiz.questions).find(({ id }) => id === changedId);
  assert(question);
  for (const oldOption of ["a", "b", "c", "d"]) {
    assert(!isCompleteValidSubmission([question], [{ questionId: changedId, selectedAnswer: oldOption }]));
  }
}

console.log("Quiz domain checks passed.");
