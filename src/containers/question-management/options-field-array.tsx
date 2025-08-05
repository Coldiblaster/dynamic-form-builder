"use client";

import { TooltipTrigger } from "@radix-ui/react-tooltip";
import { Info, Trash } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tooltip, TooltipContent } from "@/components/ui/tooltip";
import { generateId } from "@/lib/id";
import { QuestionSchema } from "@/schema/question-schema";
import { QuestionType } from "@/types/form";

interface OptionsFieldArrayProps {
  questionType: QuestionType;
}

export function OptionsFieldArray({ questionType }: OptionsFieldArrayProps) {
  const { control, register, setValue, watch } = useFormContext<QuestionSchema>();
  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: "options",
    keyName: "fieldId",
  });

  useEffect(() => {
    if (questionType === "yes_no") {
      replace([
        { id: generateId("opt"), label: "Sim", hasOpenText: false, isCorrect: false },
        { id: generateId("opt"), label: "Não", hasOpenText: false, isCorrect: false },
      ]);
    } else if (
      (questionType === "single_choice" || questionType === "multiple_choice") &&
      fields.length === 0
    ) {
      append({ id: generateId("opt"), label: "Opção 1", hasOpenText: false, isCorrect: false });
      append({ id: generateId("opt"), label: "Opção 2", hasOpenText: false, isCorrect: false });
    } else if (!["single_choice", "multiple_choice", "yes_no"].includes(questionType)) {
      replace([]);
    }
  }, [questionType]);

  const options = watch("options") as QuestionSchema["options"] | undefined;

  function handleCorrectSingle(index: number) {
    if (!options) return;
    const updated = options.map((opt, i) => ({
      ...opt,
      isCorrect: i === index,
    }));
    setValue("options", updated, { shouldValidate: true });
  }

  function handleCorrectMultiple(index: number) {
    if (!options) return;
    const updated = options.map((opt, i) =>
      i === index ? { ...opt, isCorrect: !opt.isCorrect } : opt
    );
    setValue("options", updated, { shouldValidate: true });
  }

  if (!["single_choice", "multiple_choice", "yes_no"].includes(questionType)) {
    return null;
  }

  return (
    <div className="space-y-2">
      <FormLabel className="flex items-center gap-2 text-sm font-medium">
        Opções de resposta
        <Tooltip>
          <TooltipTrigger asChild>
            <span tabIndex={0} aria-label="Informação sobre opções">
              <Info className="text-muted-foreground h-4 w-4 cursor-pointer" />
            </span>
          </TooltipTrigger>
          <TooltipContent side="top" align="center">
            Defina as opções e marque a(s) correta(s) se necessário.
            <br />
            “Campo livre” permite resposta personalizada.
          </TooltipContent>
        </Tooltip>
      </FormLabel>

      {/* yes_no: opções fixas */}
      {questionType === "yes_no" &&
        fields.map((field, index) => (
          <div key={field.fieldId} className="mb-1 flex items-center gap-2">
            <Input
              value={options?.[index]?.label || ""}
              readOnly
              aria-label={options?.[index]?.label}
              className="bg-muted-foreground/10 flex-1"
            />
          </div>
        ))}

      {/* Escolha única: radio para correta */}
      {questionType === "single_choice" &&
        fields.map((field, index) => (
          <div
            key={field.fieldId}
            className="bg-background flex flex-col items-center gap-2 rounded border px-2 py-1 transition-shadow focus-within:ring-2 sm:flex-row"
          >
            <Input
              {...register(`options.${index}.label` as const)}
              className={`flex-1 ${!options?.[index]?.label ? "border-destructive/40" : ""}`}
              placeholder={`Opção ${index + 1}`}
              aria-label={`Opção ${index + 1}`}
              maxLength={64}
            />
            <div className="flex items-center gap-2">
              <RadioGroup
                value={
                  (options || []).findIndex((opt) => opt.isCorrect) === index ? String(index) : ""
                }
                onValueChange={() => handleCorrectSingle(index)}
                className="flex items-center"
                aria-label="Correta"
              >
                <RadioGroupItem value={String(index)} />
              </RadioGroup>
              <span className="text-muted-foreground text-xs" title="Marque a correta">
                Correta
              </span>
              <Checkbox
                checked={!!options?.[index]?.hasOpenText}
                onCheckedChange={(checked) =>
                  setValue(`options.${index}.hasOpenText`, Boolean(checked), {
                    shouldValidate: true,
                  })
                }
                aria-label="Permitir campo livre"
                title="Permitir o usuário preencher livremente se esta opção for selecionada"
              />
              <span className="text-muted-foreground text-xs">Campo livre</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(index)}
                className="text-destructive hover:text-destructive"
                aria-label="Remover opção"
                disabled={fields.length <= 2}
                tabIndex={-1}
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

      {/* Múltipla escolha: checkbox para correta */}
      {questionType === "multiple_choice" &&
        fields.map((field, index) => (
          <div
            key={field.fieldId}
            className="bg-background flex flex-col items-center gap-2 rounded border px-2 py-1 transition-shadow focus-within:ring-2 sm:flex-row"
          >
            <Input
              {...register(`options.${index}.label` as const)}
              className={`flex-1 ${!options?.[index]?.label ? "border-destructive/40" : ""}`}
              placeholder={`Opção ${index + 1}`}
              aria-label={`Opção ${index + 1}`}
              maxLength={64}
            />
            <div className="flex items-center gap-2">
              <Checkbox
                checked={!!options?.[index]?.isCorrect}
                onCheckedChange={() => handleCorrectMultiple(index)}
                title="Correta"
                aria-label="Correta"
              />
              <span className="text-muted-foreground text-xs" title="Marque as corretas">
                Correta
              </span>
              <Checkbox
                checked={!!options?.[index]?.hasOpenText}
                onCheckedChange={(checked) =>
                  setValue(`options.${index}.hasOpenText`, Boolean(checked), {
                    shouldValidate: true,
                  })
                }
                aria-label="Permitir campo livre"
                title="Permitir o usuário preencher livremente se esta opção for selecionada"
              />
              <span className="text-muted-foreground text-xs">Campo livre</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(index)}
                className="text-destructive hover:text-destructive"
                aria-label="Remover opção"
                disabled={fields.length <= 2}
                tabIndex={-1}
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

      {(questionType === "single_choice" || questionType === "multiple_choice") && (
        <Button
          type="button"
          onClick={() =>
            append({
              id: generateId("opt"),
              label: "",
              hasOpenText: false,
              isCorrect: false,
            })
          }
          className="mt-2"
          variant="outline"
          aria-label="Adicionar opção"
        >
          Adicionar opção
        </Button>
      )}

      <div className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
        <Info className="h-4 w-4" />
        <span>
          <strong>Correta:</strong> Marque a(s) opção(ões) que são respostas corretas.
          <br />
          <strong>Campo livre:</strong> Permite ao usuário digitar uma resposta personalizada ao
          selecionar esta opção.
        </span>
      </div>
      <FormMessage />
    </div>
  );
}
