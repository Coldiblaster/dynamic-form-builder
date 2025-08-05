"use client";

import { AlertTriangle } from "lucide-react";
import { useParams } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { useFormStore } from "@/store/form-store";

import { QuestionList } from "./question-list";

export function QuestionManagement() {
  const { formId } = useParams();
  const form = useFormStore((s) => s.forms.find((f) => f.id === formId));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <BackButton />
        <h1 className="text-2xl font-bold">
          {form ? `Perguntas do Formulário: ${form.title}` : "Formulário não encontrado"}
        </h1>
      </div>

      {!form ? (
        <div className="text-muted-foreground flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-500" />
          <span>
            O formulário especificado não foi localizado. Verifique o link ou volte à listagem.
          </span>
        </div>
      ) : (
        <QuestionList formId={form.id} />
      )}
    </div>
  );
}
