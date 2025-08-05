import { Question } from "@/types/form";

export function formatAnswer(
  val: string | number | boolean | string[] | null | undefined,
  question?: Question
) {
  // Se for array, retorna labels (igual antes)
  if (Array.isArray(val)) {
    if (question?.options) {
      return val.map((v) => question.options?.find((opt) => opt.id === v)?.label || v).join(", ");
    }
    return val.join(", ");
  }
  // Se for boolean
  if (typeof val === "boolean") {
    return val ? "Sim" : "Não";
  }
  // Se for number, converte pra string
  if (typeof val === "number") {
    return val.toString();
  }
  // Single choice / yes-no mostra label
  if (
    val &&
    question &&
    (question.questionType === "single_choice" || question.questionType === "yes_no") &&
    question.options
  ) {
    return question.options.find((opt) => opt.id === val)?.label || val;
  }
  return val ?? "-";
}
