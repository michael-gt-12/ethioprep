import { z } from "zod";

export const generateQuizSchema = z.object({
  subjectId: z.string().uuid().optional(),
  topicId: z.string().uuid().optional(),
  count: z.coerce.number().min(1).max(50).default(10),
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
});

export const submitAnswerItemSchema = z.object({
  questionId: z.string().uuid(),
  selectedOption: z.enum(["a", "b", "c", "d"]),
  timeSpentSeconds: z.number().min(0).default(0),
});

export const submitQuizSchema = z.object({
  sessionId: z.string().min(1),
  answers: z.array(submitAnswerItemSchema).min(1),
});

export type GenerateQuizInput = z.infer<typeof generateQuizSchema>;
export type SubmitQuizInput = z.infer<typeof submitQuizSchema>;
export type SubmitAnswerItem = z.infer<typeof submitAnswerItemSchema>;
