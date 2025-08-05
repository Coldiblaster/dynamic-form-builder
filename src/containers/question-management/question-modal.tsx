"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Question } from "@/types/form";

import { QuestionForm } from "./question-form";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formId: string;
  questionToEdit?: Question | null;
}

export function QuestionModal({ open, onOpenChange, formId, questionToEdit }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nova Pergunta</DialogTitle>
        </DialogHeader>

        <QuestionForm
          formId={formId}
          onSuccess={() => onOpenChange(false)}
          questionToEdit={questionToEdit}
        />
      </DialogContent>
    </Dialog>
  );
}
