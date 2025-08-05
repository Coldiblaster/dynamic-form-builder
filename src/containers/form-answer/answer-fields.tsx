import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Question } from "@/types/form";

import { AnswersMap, AnswerValue } from "./use-form-answers";

interface Props {
  questions: Question[];
  answers: AnswersMap;
  onAnswer: (questionId: string, value: AnswerValue) => void;
}

export function AnswerFields({ questions, answers, onAnswer }: Props) {
  return (
    <div className="space-y-6">
      {questions.map((q) => (
        <div key={q.id} className="space-y-1">
          <div className="font-medium">{q.title}</div>
          {q.responseHint && (
            <div className="text-muted-foreground mb-1 text-xs">{q.responseHint}</div>
          )}
          {renderField(q, answers[q.id], (val) => onAnswer(q.id, val))}
        </div>
      ))}
    </div>
  );
}

function renderField(question: Question, value: AnswerValue, onChange: (v: AnswerValue) => void) {
  switch (question.questionType) {
    case "free_text":
      return (
        <Input
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Digite sua resposta"
        />
      );
    case "integer":
      return (
        <Input
          type="number"
          step={1}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Digite um número inteiro"
        />
      );
    case "decimal_number":
      return (
        <Input
          type="number"
          step={0.01}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Digite um número decimal"
        />
      );
    case "yes_no":
      return (
        <RadioGroup
          value={typeof value === "string" ? value : ""}
          onValueChange={onChange}
          className="flex gap-4"
        >
          {question.options?.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2">
              <RadioGroupItem value={opt.id} />
              <span>{opt.label}</span>
            </label>
          ))}
        </RadioGroup>
      );
    case "single_choice":
      return (
        <RadioGroup
          value={typeof value === "string" ? value : ""}
          onValueChange={onChange}
          className="flex flex-wrap gap-4"
        >
          {question.options?.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2">
              <RadioGroupItem value={opt.id} />
              <span>{opt.label}</span>
            </label>
          ))}
        </RadioGroup>
      );
    case "multiple_choice":
      return (
        <div className="flex flex-col gap-2">
          {question.options?.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2">
              <Checkbox
                checked={Array.isArray(value) ? value.includes(opt.id) : false}
                onCheckedChange={(checked) => {
                  if (!Array.isArray(value)) onChange([opt.id]);
                  else if (checked) onChange([...value, opt.id]);
                  else onChange(value.filter((id: string) => id !== opt.id));
                }}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      );
    default:
      return <div className="text-muted-foreground">Tipo não suportado</div>;
  }
}
