"use client";

import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/form-store";

export default function FormSelectToAnswerPage() {
  const forms = useFormStore((s) => s.forms);
  const router = useRouter();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Visualizar e Responder Formulários</h1>
      <div className="grid gap-4">
        {forms.length === 0 ? (
          <div className="text-muted-foreground">Nenhum formulário cadastrado ainda.</div>
        ) : (
          forms.map((form) => (
            <div
              key={form.id}
              className="bg-card flex items-center justify-between rounded-lg border p-5"
            >
              <div>
                <div className="font-semibold">{form.title}</div>
                <div className="text-muted-foreground text-xs">{form.description}</div>
              </div>
              <Button
                onClick={() => router.push(`/form/${form.id}/answer`)}
                variant="default"
                size="sm"
                className="gap-2"
              >
                <Eye className="h-4 w-4" /> Responder
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
