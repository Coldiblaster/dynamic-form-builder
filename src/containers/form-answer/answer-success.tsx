"use client";

import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

interface Props {
  onBack?: () => void; // permite customizar ação de voltar
}

export function AnswerSuccess({ onBack }: Props) {
  const router = useRouter();

  return (
    <div
      className="flex h-[60vh] flex-col items-center justify-center gap-4"
      tabIndex={-1}
      aria-live="polite"
      autoFocus
    >
      <CheckCircle2 className="mb-2 h-14 w-14 animate-bounce text-green-500" aria-hidden />
      <h2 className="text-center text-xl font-semibold text-green-500">
        Respostas enviadas com sucesso!
      </h2>
      <p className="text-muted-foreground mb-2 text-center">
        Obrigado por participar.
        <br />
        Suas respostas foram registradas.
      </p>
      <Button variant="outline" onClick={onBack || (() => router.push("/form"))} className="mt-2">
        Voltar para formulários
      </Button>
    </div>
  );
}
