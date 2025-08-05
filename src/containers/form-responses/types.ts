import { Form } from "@/types/form";

export interface FormAnswerSubmission {
  id: string;
  formId: string;
  answers: {
    questionId: string;
    value: string | string[];
  }[];
  createdAt: string;
}

export interface FormWithResponses extends Form {
  responses: FormAnswerSubmission[];
}
