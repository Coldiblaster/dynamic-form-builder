import { useMemo, useState } from "react";

import { useFormStore } from "@/store/form-store";
import { Form, Question } from "@/types/form";

export type AnswersMap = Record<string, AnswerValue>;
export type AnswerValue = string | string[] | number | boolean | null;

export interface FormAnswer {
  questionId: string;
  value: AnswerValue;
}

export interface FormAnswerSubmission {
  formId: string;
  answers: FormAnswer[];
}

function getVisibleQuestions(form: Form, answers: AnswersMap): Question[] {
  return form.questions.filter((q) => {
    if (!q.conditional || q.conditional.length === 0) return true;
    // Verifica se TODAS as condições batem (padrão AND)
    return q.conditional.every((cond) => {
      const parentValue = answers[cond.questionId];
      return Array.isArray(parentValue)
        ? parentValue.includes(cond.optionId)
        : parentValue === cond.optionId;
    });
  });
}

export function useFormAnswers(form: Form) {
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const visibleQuestions = useMemo(() => getVisibleQuestions(form, answers), [form, answers]);

  // Só permite envio se todas obrigatórias forem preenchidas
  const canSubmit = useMemo(() => {
    return visibleQuestions.every((q) => {
      if (!q.required) return true;
      const val = answers[q.id];
      return val !== undefined && val !== "" && !(Array.isArray(val) && val.length === 0);
    });
  }, [visibleQuestions, answers]);

  function handleAnswer(questionId: string, value: AnswerValue) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function handleSubmit() {
    setIsSubmitting(true);

    const result: FormAnswer[] = visibleQuestions.map((q) => ({
      questionId: q.id,
      value: answers[q.id] ?? null,
    }));

    // Salva no store (ou envie p/ API caso queira)
    useFormStore.getState().submitFormAnswers({
      formId: form.id,
      answers: result,
    });

    setIsSubmitting(false);
    setSubmitted(true);
  }

  return {
    visibleQuestions,
    answers,
    handleAnswer,
    canSubmit,
    handleSubmit,
    isSubmitting,
    submitted,
  };
}
