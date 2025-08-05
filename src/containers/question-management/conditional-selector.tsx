"use client";

import { Info } from "lucide-react";
import { useMemo, useState } from "react";

import { FormLabel } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useFormStore } from "@/store/form-store";

interface ConditionalSelectorProps {
  formId: string;
  currentQuestionId?: string;
  onSelect: (parentQuestionId: string, optionId: string) => void;
}

export function ConditionalSelector({
  formId,
  currentQuestionId,
  onSelect,
}: ConditionalSelectorProps) {
  const form = useFormStore((s) => s.getFormById(formId));

  const availableQuestions = useMemo(
    () =>
      (form?.questions ?? []).filter(
        (q) =>
          (q.questionType === "single_choice" || q.questionType === "multiple_choice") &&
          q.id !== currentQuestionId
      ),
    [form, currentQuestionId]
  );

  const [selectedParentId, setSelectedParentId] = useState<string>("");
  const [selectedOptionId, setSelectedOptionId] = useState<string>("");

  const parentQuestion = useMemo(
    () => availableQuestions.find((q) => q.id === selectedParentId),
    [availableQuestions, selectedParentId]
  );

  function handleParentChange(questionId: string) {
    setSelectedParentId(questionId);
    setSelectedOptionId("");
    onSelect(questionId, "");
  }

  function handleOptionChange(optionId: string) {
    setSelectedOptionId(optionId);
    if (selectedParentId) onSelect(selectedParentId, optionId);
  }

  if (!availableQuestions.length) {
    return (
      <div className="text-muted-foreground flex items-center gap-2 px-1 py-1 text-sm">
        <Info className="h-4 w-4" />
        Nenhuma pergunta disponível para condicionalidade. Adicione perguntas do tipo "Escolha
        Única" ou "Múltipla Escolha" primeiro.
      </div>
    );
  }

  return (
    <div className="space-y-3 py-2">
      <div className="flex items-center gap-1">
        <FormLabel className="text-sm font-medium">Pergunta-pai</FormLabel>
        <Tooltip>
          <TooltipTrigger asChild>
            <span tabIndex={0} aria-label="Informação sobre condicionalidade">
              <Info className="text-muted-foreground h-4 w-4 cursor-pointer" />
            </span>
          </TooltipTrigger>
          <TooltipContent side="top" align="center">
            Qual opção, quando escolhida, faz esta pergunta aparecer.
          </TooltipContent>
        </Tooltip>
      </div>
      <Select value={selectedParentId} onValueChange={handleParentChange}>
        <SelectTrigger>
          <SelectValue placeholder="Selecione a pergunta-pai" />
        </SelectTrigger>
        <SelectContent>
          {availableQuestions.map((q) => (
            <SelectItem key={q.id} value={q.id}>
              {q.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {parentQuestion && parentQuestion.options && parentQuestion.options.length > 0 && (
        <>
          <div className="mt-2 flex items-center gap-1">
            <FormLabel className="text-sm font-medium">Opção da pergunta-pai</FormLabel>
            <Tooltip>
              <TooltipTrigger asChild>
                <span tabIndex={0} aria-label="Informação sobre pergunta condicional">
                  <Info className="text-muted-foreground h-4 w-4 cursor-pointer" />
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" align="center">
                A pergunta só será exibida se a opção escolhida da pergunta-pai for selecionada.
              </TooltipContent>
            </Tooltip>
          </div>
          <Select value={selectedOptionId} onValueChange={handleOptionChange}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a opção de resposta" />
            </SelectTrigger>
            <SelectContent>
              {parentQuestion.options.map((opt) => (
                <SelectItem key={opt.id} value={opt.id}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      )}
      <div className="text-muted-foreground flex items-center gap-1 text-xs">
        <Info className="h-4 w-4" />
        Defina a lógica condicional para exibir esta pergunta apenas se determinada resposta for
        escolhida.
      </div>
    </div>
  );
}
