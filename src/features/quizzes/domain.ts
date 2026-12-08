export type QuizOption = { id: string; text: string };
export type GradedQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctAnswer: string;
  explanation: string | null;
};
export type SubmittedAnswer = { questionId: string; selectedAnswer: string };

export function gradeQuiz(questions: GradedQuestion[], submitted: SubmittedAnswer[]) {
  const answersByQuestion = new Map(submitted.map((answer) => [answer.questionId, answer.selectedAnswer]));
  const answers = questions.map((question) => {
    const selectedAnswer = answersByQuestion.get(question.id) ?? "";
    const isCorrect = selectedAnswer === question.correctAnswer;
    return {
      questionId: question.id,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      explanation: question.explanation,
    };
  });
  return { score: answers.filter((answer) => answer.isCorrect).length, totalQuestions: questions.length, answers };
}

export function isCompleteValidSubmission(questions: GradedQuestion[], submitted: SubmittedAnswer[]) {
  if (questions.length === 0 || submitted.length !== questions.length) return false;
  const optionsByQuestion = new Map(questions.map((question) => [question.id, new Set(question.options.map((option) => option.id))]));
  if (questions.some((question) => {
    const optionIds = optionsByQuestion.get(question.id);
    return !optionIds || optionIds.size !== question.options.length || !optionIds.has(question.correctAnswer);
  })) return false;
  return submitted.every((answer) => optionsByQuestion.get(answer.questionId)?.has(answer.selectedAnswer));
}
