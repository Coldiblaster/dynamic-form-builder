import { z } from "zod";

import { QuestionType } from "@/types/form";

export const answerOptionSchema = z.object({
  id: z.string(),
  label: z.string().min(1),
  hasOpenText: z.boolean(),
  isCorrect: z.boolean(),
});

export const questionSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  code: z.string().min(1, "Código é obrigatório"),
  responseHint: z.string().optional(),
  order: z.number().optional(),
  required: z.boolean(),
  isSubQuestion: z.boolean(),
  questionType: z.custom<QuestionType>(),
  options: z.array(answerOptionSchema).optional(),
  conditional: z
    .array(
      z.object({
        questionId: z.string(),
        optionId: z.string(),
      })
    )
    .optional(),
});

export type QuestionSchema = z.infer<typeof questionSchema>;
