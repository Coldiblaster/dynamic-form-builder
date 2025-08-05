export type QuestionType =
  | "yes_no"
  | "multiple_choice"
  | "single_choice"
  | "free_text"
  | "integer"
  | "decimal_number";

export interface AnswerOption {
  id: string;
  questionId: string;
  label: string;
  order: number;
  hasOpenText: boolean;
  isCorrect: boolean;
}

export interface ConditionalOption {
  id: string;
  questionId: string;
  optionId: string;
}

export interface Question {
  id: string;
  formId: string;
  title: string;
  code: string;
  responseHint?: string;
  order: number;
  required: boolean;
  isSubQuestion: boolean;
  questionType: QuestionType;
  options?: AnswerOption[];
  conditional?: ConditionalOption[];
}

export interface Form {
  id: string;
  title: string;
  description: string;
  order: number;
  questions: Question[];
}
