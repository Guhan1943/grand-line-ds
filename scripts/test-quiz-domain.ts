import assert from "node:assert/strict";
import { gradeQuiz, isCompleteValidSubmission, type GradedQuestion } from "../src/features/quizzes/domain";
import { starterQuizzes } from "../src/features/quizzes/content";
import { quizSubmissionSchema } from "../src/features/quizzes/schemas";

const questions: GradedQuestion[] = [
  { id: "q1", prompt: "First?", options: [{ id: "a", text: "A" }, { id: "b", text: "B" }], correctAnswer: "a", explanation: "A is correct." },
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
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers }).success, true);
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers: [answers[0], answers[0]] }).success, false);
assert.equal(quizSubmissionSchema.safeParse({ quizId: "quiz", answers: [] }).success, false);
assert.equal(isCompleteValidSubmission([{ ...questions[0], correctAnswer: "missing" }], [{ questionId: "q1", selectedAnswer: "a" }]), false);
assert.equal(starterQuizzes.length, 5);
for (const quiz of starterQuizzes) {
  assert.equal(quiz.questions.length, 3);
  for (const question of quiz.questions) assert.ok(question.options.some((option) => option.id === question.correctAnswer));
}

console.log("Quiz domain checks passed.");
