import { z } from "zod";

export const quizIdSchema = z.string().trim().min(1).max(120);

export const quizSubmissionSchema = z.object({
  quizId: quizIdSchema,
  answers: z.array(z.object({
    questionId: z.string().trim().min(1).max(120),
    selectedAnswer: z.string().trim().min(1).max(32),
  })).min(1).max(30).refine((answers) => new Set(answers.map((answer) => answer.questionId)).size === answers.length, "Answers must be unique."),
});

export type QuizSubmission = z.infer<typeof quizSubmissionSchema>;
