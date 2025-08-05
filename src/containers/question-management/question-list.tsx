"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/form-store";
import { Question } from "@/types/form";

import { QuestionCard } from "./question-card";
import { QuestionModal } from "./question-modal";

interface Props {
  formId: string;
}

export function QuestionList({ formId }: Props) {
  const form = useFormStore((s) => s.forms.find((f) => f.id === formId));
  const deleteQuestion = useFormStore((s) => s.deleteQuestion);

  const [open, setOpen] = useState(false);
  const [questionToEdit, setQuestionToEdit] = useState<Question | null>(null);

  if (!form) return <p className="text-muted-foreground text-sm">Formulário não encontrado.</p>;

  const orderedQuestions = [...form.questions].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Perguntas do Formulário</h2>
        <Button onClick={() => setOpen(true)}>Nova Pergunta</Button>
      </div>

      {orderedQuestions.length === 0 ? (
        <p className="text-muted-foreground">Nenhuma pergunta criada ainda.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {orderedQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              onEdit={() => {
                setQuestionToEdit(q);
                setOpen(true);
              }}
              onDelete={() => deleteQuestion(formId, q.id)}
            />
          ))}
        </div>
      )}

      <QuestionModal
        open={open}
        onOpenChange={(val) => {
          if (!val) setQuestionToEdit(null);
          setOpen(val);
        }}
        formId={formId}
        questionToEdit={questionToEdit}
      />
    </div>
  );
}
