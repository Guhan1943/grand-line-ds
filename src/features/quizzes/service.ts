import "server-only";
import { z } from "zod";
import { getPrisma } from "@/lib/prisma";
import { curriculumManifest, getLesson, getLessonHref } from "@/lib/curriculum";
import { buildQuizAnswerFeedback, isCompleteValidSubmission, gradeQuiz, type GradedQuestion, type QuizOption, type SubmittedAnswer } from "@/features/quizzes/domain";

const optionsSchema = z.array(z.object({ id: z.string().min(1), text: z.string().min(1) })).min(2)
  .refine((options) => new Set(options.map((option) => option.id)).size === options.length);

const feedbackSchema = z.array(z.object({
  questionId: z.string(),
  prompt: z.string(),
  lessonId: z.string().nullable().optional(),
  selectedAnswer: z.string().nullable(),
  correctAnswer: z.string().nullable(),
  isCorrect: z.boolean(),
  explanation: z.string().nullable(),
})).min(1);

const previousPrompts = new Map([
  ["arrays-q1", "In a zero-indexed array of length n, what is the final valid index?"],
  ["analysis-q2", "If an algorithm scans an array once, what is its time complexity in the array length n?"],
]);

const optionSchema = (value: unknown): QuizOption[] => {
  const parsed = optionsSchema.safeParse(value);
  return parsed.success ? parsed.data : [];
};

function topicTitle(topicId: string) {
  return curriculumManifest.topics.find((topic) => topic.id === topicId)?.title ?? topicId;
}

function reviewLesson(lessonId: string | null | undefined) {
  const lesson = lessonId ? getLesson(lessonId) : undefined;
  return lesson ? { href: getLessonHref(lesson.id), title: `${lesson.id} ${lesson.title}` } : null;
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
    where: { userId, quizId, completedAt: { not: null }, score: { not: null } },
    orderBy: [{ completedAt: "desc" }, { id: "desc" }],
    select: { id: true, score: true, totalQuestions: true, completedAt: true },
  });
}

export async function getDashboardQuizData(userId: string) {
  const where = { userId, completedAt: { not: null }, score: { not: null } };
  const [attemptCount, attempts] = await Promise.all([
    getPrisma().quizAttempt.count({ where }),
    getPrisma().quizAttempt.findMany({
      where,
      orderBy: [{ completedAt: "desc" }, { id: "desc" }],
      take: 4,
      select: {
        id: true, quizId: true, score: true, totalQuestions: true, completedAt: true,
        quiz: { select: { title: true } },
      },
    }),
  ]);
  const recent = attempts.flatMap((attempt) =>
    attempt.score === null || !attempt.completedAt
      ? []
      : [{ ...attempt, score: attempt.score, completedAt: attempt.completedAt }],
  );
  return { attemptCount, recent };
}

/** Best score and attempt count per quiz for one learner, keyed by quiz id. */
export async function getQuizBestScores(userId: string) {
  const rows = await getPrisma().quizAttempt.findMany({
    where: { userId, completedAt: { not: null }, score: { not: null } },
    select: { quizId: true, score: true, totalQuestions: true },
  });
  const best = new Map<string, { score: number; totalQuestions: number; attempts: number }>();
  for (const { quizId, score, totalQuestions } of rows) {
    const current = best.get(quizId);
    const value = score ?? 0;
    const ratio = totalQuestions > 0 ? value / totalQuestions : 0;
    const currentRatio = current && current.totalQuestions > 0 ? current.score / current.totalQuestions : -1;
    best.set(quizId, ratio > currentRatio
      ? { score: value, totalQuestions, attempts: (current?.attempts ?? 0) + 1 }
      : { ...current!, attempts: current!.attempts + 1 });
  }
  return best;
}

export async function getQuizAttemptFeedback(userId: string, quizId: string, attemptId: string) {
  const attempt = await getPrisma().quizAttempt.findFirst({
    where: { id: attemptId, userId, quizId, completedAt: { not: null }, score: { not: null } },
    select: {
      id: true,
      score: true,
      totalQuestions: true,
      completedAt: true,
      feedback: true,
      quiz: { select: { title: true } },
    },
  });
  if (!attempt || attempt.score === null || !attempt.completedAt) return null;

  const saved = feedbackSchema.safeParse(attempt.feedback);
  const summary = {
    score: attempt.score,
    totalQuestions: attempt.totalQuestions,
    completedAt: attempt.completedAt,
    quizTitle: attempt.quiz.title,
  };
  if (saved.success && saved.data.length === attempt.totalQuestions) {
    const missingLessonIds = saved.data.filter((answer) => !answer.lessonId).map((answer) => answer.questionId);
    const currentQuestions = missingLessonIds.length ? await getPrisma().quizQuestion.findMany({
      where: { id: { in: missingLessonIds } },
      select: { id: true, prompt: true, lessonId: true },
    }) : [];
    const questionById = new Map(currentQuestions.map((question) => [question.id, question]));
    const questions = saved.data.map((answer) => {
      const current = questionById.get(answer.questionId);
      const sameLesson = current && (current.prompt === answer.prompt || previousPrompts.get(answer.questionId) === answer.prompt);
      const lessonId = answer.lessonId ?? (sameLesson ? current.lessonId : null);
      return { ...answer, reviewLesson: reviewLesson(lessonId) };
    });
    return { ...summary, questions, fromOriginalAttempt: true };
  }

  // Earlier attempts have saved grades and answer IDs, with question text stored on the quiz.
  const answers = await getPrisma().quizAnswer.findMany({
    where: { attempt: { id: attempt.id, userId, quizId } },
    orderBy: { question: { order: "asc" } },
    select: {
      selectedAnswer: true,
      isCorrect: true,
      question: { select: { id: true, prompt: true, lessonId: true, options: true, correctAnswer: true, explanation: true } },
    },
  });
  const questions = answers.map(({ question, ...answer }) => ({
    ...buildQuizAnswerFeedback({ ...question, options: optionSchema(question.options) }, answer),
    reviewLesson: reviewLesson(question.lessonId),
  }));
  return { ...summary, questions, fromOriginalAttempt: false };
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
    select: { id: true, questions: { orderBy: { order: "asc" }, select: { id: true, prompt: true, lessonId: true, options: true, correctAnswer: true, explanation: true } } },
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
      feedback: questions.map((question, index) => buildQuizAnswerFeedback(question, graded.answers[index])),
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
    answers: graded.answers.map((answer, index) => ({
      ...answer,
      reviewLesson: reviewLesson(questions[index].lessonId),
    })),
  };
}
