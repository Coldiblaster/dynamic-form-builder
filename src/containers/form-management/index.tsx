"use client";

import { PlusCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/form-store";

import { FormCard } from "./form-card";
import { FormCardSkeleton } from "./form-card-skeleton";
import { FormModal } from "./form-modal";

export function FormList() {
  const forms = useFormStore((s) => s.forms);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const editingForm = useMemo(
    () => forms.find((f) => f.id === editingId) ?? null,
    [editingId, forms]
  );

  function handleOpen(formId?: string) {
    setEditingId(formId ?? null);
    setOpen(true);
  }

  function handleCloseModal() {
    setOpen(false);
    setEditingId(null);
  }

  useEffect(() => {
    const delay = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(delay);
  }, []);

  const orderedForms = [...forms].sort((a, b) => a.order - b.order);

  return (
    <div className="h-full w-full">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Meus Formulários</h1>
        <Button onClick={() => handleOpen()}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Formulário
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <FormCardSkeleton key={i} />
          ))}
        </div>
      ) : orderedForms.length === 0 ? (
        <p className="text-muted-foreground">Nenhum formulário criado ainda.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {orderedForms.map((form) => (
            <FormCard key={form.id} form={form} onEdit={() => handleOpen(form.id)} />
          ))}
        </div>
      )}

      <FormModal
        open={open}
        onOpenChange={(open) => {
          if (!open) handleCloseModal();
          else setOpen(true);
        }}
        defaultValues={
          editingForm
            ? {
                id: editingForm.id,
                title: editingForm.title,
                description: editingForm.description,
              }
            : undefined
        }
      />
    </div>
  );
}
