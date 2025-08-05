"use client";

import { useParams } from "next/navigation";

import { useFormStore } from "@/store/form-store";

import { ResponseHeader } from "./response-header";
import { ResponseTable } from "./response-table";

export function FormResponses() {
  const { formId } = useParams() as { formId: string };
  const form = useFormStore((s) => s.forms.find((f) => f.id === formId));
  const allSubmissions = useFormStore((s) => s.submissions);
  const submissions = allSubmissions.filter((s) => s.formId === formId);

  if (!form) {
    return <div className="text-muted-foreground py-8 text-center">Formulário não encontrado.</div>;
  }

  return (
    <div>
      <ResponseHeader form={form} />
      <ResponseTable questions={form.questions} responses={submissions} />
    </div>
  );
}
