"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { QUESTION_TYPES } from "@/constants/question-types";
import { generateId } from "@/lib/id";
import { QuestionSchema, questionSchema } from "@/schema/question-schema";
import { useFormStore } from "@/store/form-store";
import { Question } from "@/types/form";

import { ConditionalSelector } from "./conditional-selector";
import { OptionsFieldArray } from "./options-field-array";

interface Props {
  formId: string;
  onSuccess: () => void;
  questionToEdit?: Question | null;
}

const typeDescriptions: Record<string, string> = {
  yes_no: "Resposta rápida de Sim ou Não.",
  single_choice: "Escolha única: o usuário só pode selecionar uma opção.",
  multiple_choice: "Múltipla escolha: o usuário pode selecionar várias opções.",
  free_text: "Resposta aberta: o usuário digita livremente.",
  integer: "Apenas números inteiros são aceitos.",
  decimal_number: "Apenas números com casas decimais são aceitos.",
};

const questionDefaults: QuestionSchema = {
  title: "",
  code: "",
  responseHint: "",
  questionType: "free_text",
  required: false,
  isSubQuestion: false,
  options: [],
  conditional: [],
};

export function QuestionForm({ formId, onSuccess, questionToEdit }: Props) {
  const isEditing = !!questionToEdit;
  const [hasCondition, setHasCondition] = useState(!!questionToEdit?.conditional?.length);

  const updateQuestion = useFormStore((s) => s.updateQuestion);
  const addQuestion = useFormStore((s) => s.addQuestion);

  const form = useForm<QuestionSchema>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      ...questionDefaults,
      ...questionToEdit,
    },
  });

  const questionType = useWatch({ control: form.control, name: "questionType" });

  function onSubmit(data: QuestionSchema) {
    const questionId = questionToEdit?.id ?? generateId("q");

    const completedOptions = data.options?.map((opt, index) => ({
      ...opt,
      id: opt.id ?? generateId("opt"),
      questionId,
      order: index + 1,
      isCorrect: typeof opt.isCorrect === "boolean" ? opt.isCorrect : false,
    }));

    const completedConditionals = data.conditional?.map((cond) => ({
      ...cond,
      id: generateId("cond"),
    }));

    const payload = {
      ...data,
      id: questionId,
      formId,
      order: questionToEdit?.order ?? Date.now(),
      options: completedOptions,
      conditional: completedConditionals,
      isSubQuestion: hasCondition,
    };

    if (isEditing) {
      updateQuestion(formId, questionId, payload);
    } else {
      addQuestion(formId, payload);
    }

    form.reset();
    onSuccess();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-2">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-1">
                <FormLabel>Título</FormLabel>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="text-muted-foreground h-4 w-4" />
                  </TooltipTrigger>
                  <TooltipContent>
                    Nome visível para quem vai responder o formulário.
                  </TooltipContent>
                </Tooltip>
              </div>
              <FormControl>
                <Input placeholder="Ex: Qual seu nível de React?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-1">
                <FormLabel>Código da Pergunta</FormLabel>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="text-muted-foreground h-4 w-4" />
                  </TooltipTrigger>
                  <TooltipContent>
                    Apenas referência interna. Use letras/números sem espaços. Ex: <b>q1_idade</b>
                  </TooltipContent>
                </Tooltip>
              </div>
              <FormControl>
                <Input placeholder="ex: idade_1" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="questionType"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-1">
                <FormLabel>Tipo de Pergunta</FormLabel>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="text-muted-foreground h-4 w-4" />
                  </TooltipTrigger>
                  <TooltipContent>Defina como o usuário responderá essa questão.</TooltipContent>
                </Tooltip>
              </div>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {QUESTION_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <span>{type.label}</span>

                      <span className="text-muted-foreground hidden text-xs whitespace-normal md:flex">
                        {type.description}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {questionType && (
                <FormDescription className="text-muted-foreground mt-1 text-xs">
                  {typeDescriptions[questionType]}
                </FormDescription>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="responseHint"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dica de Resposta</FormLabel>
              <FormDescription>
                Aparece abaixo do input para ajudar o usuário a responder corretamente.
              </FormDescription>
              <FormControl>
                <Input placeholder="Ex: Responda com número inteiro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="required"
            render={({ field }) => (
              <FormItem className="flex items-center gap-2 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(Boolean(value))}
                  />
                </FormControl>
                <FormLabel>Resposta obrigatória</FormLabel>
              </FormItem>
            )}
          />

          <div className="flex items-center gap-2">
            <Checkbox
              checked={hasCondition}
              onCheckedChange={(checked) => {
                setHasCondition(Boolean(checked));
                if (!checked) {
                  form.setValue("conditional", []);
                }
              }}
              id="toggle-condition"
            />
            <FormLabel htmlFor="toggle-condition">
              Tornar condicional{" "}
              <span className="text-muted-foreground text-xs font-normal">
                (Exibir somente em determinada resposta)
              </span>
            </FormLabel>
          </div>

          {hasCondition && (
            <div className="col-span-2">
              <ConditionalSelector
                formId={formId}
                currentQuestionId={questionToEdit?.id}
                onSelect={(questionId, optionId) =>
                  form.setValue("conditional", [{ questionId, optionId }])
                }
              />
            </div>
          )}
        </div>

        {["yes_no", "single_choice", "multiple_choice"].includes(questionType) && (
          <OptionsFieldArray questionType={questionType} />
        )}

        <div className="flex justify-end pt-2">
          <Button type="submit" className="w-full md:w-auto">
            {isEditing ? "Salvar Alterações" : "Criar Pergunta"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
