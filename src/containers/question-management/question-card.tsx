"use client";

import { Pencil, Trash } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Question } from "@/types/form";

interface Props {
  question: Question;
  onEdit?: () => void;
  onDelete?: () => void;
}

const questionTypeMap: Record<Question["questionType"], string> = {
  yes_no: "Sim ou Não",
  multiple_choice: "Múltipla Escolha",
  single_choice: "Escolha Única",
  free_text: "Texto Livre",
  integer: "Número Inteiro",
  decimal_number: "Número Decimal",
};

export function QuestionCard({ question, onEdit, onDelete }: Props) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <Badge variant="outline">#{question.order}</Badge>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash className="h-4 w-4" />
          <span className="sr-only">Excluir</span>
        </Button>
      </CardHeader>

      <CardContent>
        <CardTitle className="line-clamp-1 text-base">{question.title}</CardTitle>

        <span className="text-muted-foreground text-sm">
          {questionTypeMap[question.questionType]}
        </span>

        {question.responseHint && (
          <p className="text-muted-foreground text-xs italic">Dica: {question.responseHint}</p>
        )}
      </CardContent>

      <CardFooter className="flex justify-end">
        <Button size="sm" onClick={onEdit}>
          <Pencil className="h-4 w-4" />
          Editar
        </Button>
      </CardFooter>
    </Card>
  );
}
