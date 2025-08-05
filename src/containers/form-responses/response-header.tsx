"use client";
import { BackButton } from "@/components/back-button";
import { Form } from "@/types/form";

interface Props {
  form: Form;
}
export function ResponseHeader({ form }: Props) {
  return (
    <div className="mb-6 flex items-center gap-2">
      <BackButton />
      <h1 className="text-2xl font-bold">{form.title} — Respostas</h1>
      <span className="text-muted-foreground ml-2 text-sm">{form.questions.length} perguntas</span>
    </div>
  );
}
