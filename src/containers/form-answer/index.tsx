"use client";
import { useParams } from "next/navigation";

import { useFormStore } from "@/store/form-store";

import { AnswerHeader } from "./answer-header";
import { FormAnswerForm } from "./form-answer-form";

export function FormAnswer() {
  const { formId } = useParams<{ formId: string }>();
  const form = useFormStore((s) => s.getFormById(formId!));

  if (!form) {
    return <div className="text-muted-foreground p-8 text-center">Formulário não encontrado.</div>;
  }

  return (
    <div>
      <AnswerHeader title={form.title} description={form.description} />
      <FormAnswerForm form={form} />
    </div>
  );
}
