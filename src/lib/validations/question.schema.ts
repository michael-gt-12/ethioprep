import { z } from "zod";

export const createQuestionSchema = z.object({
  topicId: z.string().min(1, "Topic is required"),
  year: z.coerce.number().min(2000).max(2030),
  stem: z.string().min(5, "Question stem must be at least 5 characters"),
  optionA: z.string().min(1, "Option A is required"),
  optionB: z.string().min(1, "Option B is required"),
  optionC: z.string().min(1, "Option C is required"),
  optionD: z.string().min(1, "Option D is required"),
  correctOption: z.enum(["a", "b", "c", "d"], {
    errorMap: () => ({ message: "Correct option must be one of: a, b, c, d" }),
  }),
  explanation: z.string().min(5, "Explanation must be at least 5 characters"),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
  imageUrl: z.string().url().nullable().optional(),
});

export const updateQuestionSchema = createQuestionSchema.partial();

export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;
export type UpdateQuestionInput = z.infer<typeof updateQuestionSchema>;
