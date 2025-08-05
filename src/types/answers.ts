export interface FormAnswerSubmission {
  id: string;
  formId: string;
  answers: FormAnswer[];
  createdAt: string;
}

export interface FormAnswer {
  questionId: string;

  value: string | string[] | number | boolean | null;
}
