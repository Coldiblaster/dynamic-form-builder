"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useFormStore } from "@/store/form-store";

const formSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().optional(),
});

type FormSchema = z.infer<typeof formSchema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultValues?: Partial<FormSchema>;
}

export function FormModal({ open, onOpenChange, defaultValues }: Props) {
  const forms = useFormStore((s) => s.forms);
  const createForm = useFormStore((s) => s.createForm);
  const updateForm = useFormStore((s) => s.updateForm);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: defaultValues?.id,
      title: defaultValues?.title || "",
      description: defaultValues?.description || "",
    },
  });

  const isEditing = !!defaultValues?.id;

  useEffect(() => {
    if (open) {
      form.reset({
        id: defaultValues?.id,
        title: defaultValues?.title || "",
        description: defaultValues?.description || "",
      });
    }
  }, [open, defaultValues, form]);

  function handleSubmit(data: FormSchema) {
    const normalizedTitle = data.title.trim().toLowerCase();

    const titleAlreadyExists = forms.some(
      (f) => f.title.trim().toLowerCase() === normalizedTitle && f.id !== data.id
    );

    if (titleAlreadyExists) {
      form.setError("title", {
        message: "Já existe um formulário com esse título",
      });
      return;
    }

    if (isEditing && data.id) {
      updateForm(data.id, {
        title: data.title,
        description: data.description ?? "",
      });
    } else {
      createForm(data.title, data.description ?? "");
    }

    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar Formulário" : "Novo Formulário"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-4 py-2">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Pesquisa de Satisfação" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Input placeholder="Opcional" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end pt-2">
              <Button type="submit">{isEditing ? "Salvar Alterações" : "Criar"}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
