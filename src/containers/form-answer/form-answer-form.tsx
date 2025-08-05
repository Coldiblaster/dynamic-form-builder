// FormAnswerForm.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/types/form";

import { AnswerFields } from "./answer-fields";
import { AnswerSuccess } from "./answer-success";
import { useFormAnswers } from "./use-form-answers";

interface Props {
  form: Form;
}

export function FormAnswerForm({ form }: Props) {
  const {
    visibleQuestions,
    answers,
    handleAnswer,
    canSubmit,
    handleSubmit,
    isSubmitting,
    submitted,
  } = useFormAnswers(form);

  if (submitted) return <AnswerSuccess />;

  if (visibleQuestions.length === 0) {
    return (
      <div className="text-muted-foreground p-8 text-center">
        Nenhuma pergunta disponível neste formulário.
      </div>
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <AnswerFields questions={visibleQuestions} answers={answers} onAnswer={handleAnswer} />
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={!canSubmit || isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar respostas"}
        </Button>
      </div>
    </form>
  );
}
