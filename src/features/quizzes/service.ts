import "server-only";
import { z } from "zod";
import { getPrisma } from "@/lib/prisma";
import { curriculumManifest } from "@/lib/curriculum";
import { isCompleteValidSubmission, gradeQuiz, type GradedQuestion, type QuizOption, type SubmittedAnswer } from "@/features/quizzes/domain";

const optionsSchema = z.array(z.object({ id: z.string().min(1), text: z.string().min(1) })).min(2)
  .refine((options) => new Set(options.map((option) => option.id)).size === options.length);

const optionSchema = (value: unknown): QuizOption[] => {
  const parsed = optionsSchema.safeParse(value);
  return parsed.success ? parsed.data : [];
};

function topicTitle(topicId: string) {
  return curriculumManifest.topics.find((topic) => topic.id === topicId)?.title ?? topicId;
}

export async function getQuizCatalog() {
  const quizzes = await getPrisma().quiz.findMany({
    orderBy: [{ topicId: "asc" }, { title: "asc" }],
    select: { id: true, topicId: true, title: true, description: true, _count: { select: { questions: true } } },
  });
  return quizzes.flatMap((quiz) => {
    if (!curriculumManifest.topics.some((topic) => topic.id === quiz.topicId)) return [];
    return [{ id: quiz.id, topicId: quiz.topicId, topicTitle: topicTitle(quiz.topicId), title: quiz.title, description: quiz.description, questionCount: quiz._count.questions }];
  });
}

export async function getQuizForTaking(quizId: string) {
  const quiz = await getPrisma().quiz.findUnique({
    where: { id: quizId },
    select: {
      id: true, topicId: true, title: true, description: true,
      questions: { orderBy: { order: "asc" }, select: { id: true, prompt: true, options: true, order: true } },
    },
  });
  if (!quiz || !curriculumManifest.topics.some((topic) => topic.id === quiz.topicId)) return null;
  const questions = quiz.questions.map((question) => ({ ...question, options: optionSchema(question.options) }));
  if (questions.some((question) => question.options.length < 2)) return null;
  return { id: quiz.id, topicId: quiz.topicId, topicTitle: topicTitle(quiz.topicId), title: quiz.title, description: quiz.description, questions };
}

export async function getQuizHistory(userId: string, quizId: string) {
  return getPrisma().quizAttempt.findMany({
    where: { userId, quizId },
    orderBy: { completedAt: "desc" },
    take: 5,
    select: { id: true, score: true, totalQuestions: true, completedAt: true },
  });
}

export async function getQuizzesForTopic(topicId: string) {
  const quizzes = await getPrisma().quiz.findMany({
    where: { topicId },
    orderBy: { title: "asc" },
    select: { id: true, title: true, description: true, _count: { select: { questions: true } } },
  });
  return quizzes.map((quiz) => ({ ...quiz, questionCount: quiz._count.questions }));
}

export async function submitQuizAttempt(userId: string, quizId: string, submitted: SubmittedAnswer[]) {
  const quiz = await getPrisma().quiz.findUnique({
    where: { id: quizId },
    select: { id: true, questions: { orderBy: { order: "asc" }, select: { id: true, prompt: true, options: true, correctAnswer: true, explanation: true } } },
  });
  if (!quiz) return null;
  const questions: GradedQuestion[] = quiz.questions.map((question) => ({ ...question, options: optionSchema(question.options) }));
  if (!isCompleteValidSubmission(questions, submitted)) return null;
  const graded = gradeQuiz(questions, submitted);
  const attempt = await getPrisma().quizAttempt.create({
    data: {
      userId,
      quizId,
      score: graded.score,
      totalQuestions: graded.totalQuestions,
      completedAt: new Date(),
      answers: {
        create: graded.answers.map((answer) => ({
          questionId: answer.questionId,
          selectedAnswer: answer.selectedAnswer,
          isCorrect: answer.isCorrect,
        })),
      },
    },
    select: { id: true, score: true, totalQuestions: true, completedAt: true },
  });
  return {
    attempt,
    answers: graded.answers.map((answer) => ({
      questionId: answer.questionId,
      selectedAnswer: answer.selectedAnswer,
      correctAnswer: answer.correctAnswer,
      isCorrect: answer.isCorrect,
      explanation: answer.explanation,
    })),
  };
}
