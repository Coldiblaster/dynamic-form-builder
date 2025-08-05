import { Question } from "@/types/form";

import { AnswersMap } from "./use-form-answers";

export function shouldShowQuestion(q: Question, answers: AnswersMap) {
  if (!q.conditional || q.conditional.length === 0) return true;

  return q.conditional.some((cond) => {
    const parentAnswer = answers[cond.questionId];

    if (Array.isArray(parentAnswer)) {
      return parentAnswer.includes(cond.optionId);
    }

    return parentAnswer === cond.optionId;
  });
}
