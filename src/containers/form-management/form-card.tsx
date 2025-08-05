"use client";

import { BarChart, ListChecks, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFormStore } from "@/store/form-store";
import type { Form } from "@/types/form";

interface Props {
  form: Form;
  onEdit: (value: string) => void;
}

export function FormCard({ form, onEdit }: Props) {
  const router = useRouter();

  const deleteForm = useFormStore((s) => s.deleteForm);

  const hasQuestions = form.questions.length > 0;

  function handleDelete() {
    deleteForm(form.id);
  }

  return (
    <Card className="group min-h-[180px] transition hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="flex items-center gap-4">
          <Badge>#{form.order}</Badge>
          <CardTitle className="line-clamp-1 text-base">{form.title}</CardTitle>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="text-primary"
              aria-label="Remover formulário"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Deseja excluir este formulário?</AlertDialogTitle>
              <AlertDialogDescription className="text-muted-foreground mt-2">
                {hasQuestions ? (
                  <>
                    Este formulário possui <strong>{form.questions.length}</strong> pergunta
                    {form.questions.length > 1 ? "s" : ""} vinculada
                    {form.questions.length > 1 ? "s" : ""}. Ao confirmar, todas serão{" "}
                    <span className="text-red-500">permanentemente apagadas</span>.
                  </>
                ) : (
                  <>
                    Esta ação é <span className="text-red-500">irreversível</span>. O formulário
                    será excluído permanentemente.
                  </>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Confirmar</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardHeader>

      <CardContent className="flex h-full flex-col items-start justify-end">
        {form.description && (
          <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">{form.description}</p>
        )}

        <div className="mt-4 flex w-full items-center justify-between">
          <Button variant="outline" size="sm" onClick={() => onEdit(form.id)}>
            <Pencil className="h-4 w-4" />
            Editar
          </Button>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push(`/form/${form.id}/questions`)}
            >
              <ListChecks className="h-4 w-4" />
              Perguntas
            </Button>
            <Button
              size="sm"
              variant="default"
              onClick={() => router.push(`/form/${form.id}/responses`)}
            >
              <BarChart className="mr-1 h-4 w-4" />
              Respostas
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
