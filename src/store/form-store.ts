import { create } from "zustand";
import { persist } from "zustand/middleware";

import { generateId } from "@/lib/id";
import { FormAnswerSubmission } from "@/types/answers";
import { Form, Question } from "@/types/form";

interface FormStore {
  forms: Form[];

  createForm: (title: string, description: string) => Form;
  updateForm: (formId: string, data: Partial<Form>) => void;
  deleteForm: (formId: string) => void;
  getFormById: (formId: string) => Form | undefined;

  addQuestion: (formId: string, question: Question) => void;
  updateQuestion: (formId: string, questionId: string, data: Partial<Question>) => void;
  deleteQuestion: (formId: string, questionId: string) => void;

  submissions: FormAnswerSubmission[];
  submitFormAnswers: (submission: Omit<FormAnswerSubmission, "id" | "createdAt">) => void;
  getSubmissionsByFormId: (formId: string) => FormAnswerSubmission[];
}

export const useFormStore = create<FormStore>()(
  persist(
    (set, get) => ({
      forms: [],
      submissions: [],

      createForm: (title, description) => {
        const newForm: Form = {
          id: generateId("form"),
          title,
          description,
          order: get().forms.length + 1,
          questions: [],
        };
        set((state) => ({
          forms: [...state.forms, newForm],
        }));
        return newForm;
      },

      getFormById: (formId) => {
        return get().forms.find((f) => f.id === formId);
      },

      updateForm: (formId, data) =>
        set((state) => ({
          forms: state.forms.map((form) => (form.id === formId ? { ...form, ...data } : form)),
        })),

      deleteForm: (formId) =>
        set((state) => ({
          forms: state.forms.filter((form) => form.id !== formId),
        })),

      addQuestion: (formId, newQuestion) =>
        set((state) => ({
          forms: state.forms.map((form) =>
            form.id === formId
              ? {
                  ...form,
                  questions: [...form.questions, newQuestion],
                }
              : form
          ),
        })),

      updateQuestion: (formId, questionId, data) =>
        set((state) => ({
          forms: state.forms.map((form) =>
            form.id === formId
              ? {
                  ...form,
                  questions: form.questions.map((question) =>
                    question.id === questionId ? { ...question, ...data } : question
                  ),
                }
              : form
          ),
        })),

      deleteQuestion: (formId, questionId) =>
        set((state) => ({
          forms: state.forms.map((form) =>
            form.id === formId
              ? {
                  ...form,
                  questions: form.questions.filter((question) => question.id !== questionId),
                }
              : form
          ),
        })),

      submitFormAnswers: (submission) => {
        const newSubmission: FormAnswerSubmission = {
          ...submission,
          id: generateId("submission"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          submissions: [...state.submissions, newSubmission],
        }));
      },

      getSubmissionsByFormId: (formId) => {
        return get().submissions.filter((s) => s.formId === formId);
      },
    }),
    {
      name: "form-storage",
    }
  )
);
