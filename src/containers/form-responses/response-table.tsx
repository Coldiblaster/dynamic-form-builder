import { FormAnswerSubmission } from "@/types/answers";
import { Question } from "@/types/form";

import { formatAnswer } from "./utils";

interface Props {
  questions: Question[];
  responses: FormAnswerSubmission[];
}

export function ResponseTable({ questions, responses }: Props) {
  if (!responses.length) {
    return (
      <div className="text-muted-foreground py-8 text-center">
        Nenhuma resposta enviada para este formulário ainda.
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th className="px-2 py-1 text-left">#</th>
            {questions.map((q) => (
              <th key={q.id} className="px-2 py-1 text-left">
                {q.title}
              </th>
            ))}
            <th className="px-2 py-1 text-left">Data</th>
          </tr>
        </thead>
        <tbody>
          {responses.map((resp, i) => (
            <tr key={resp.id} className="border-border border-b">
              <td className="px-2 py-1">{i + 1}</td>
              {questions.map((q) => {
                const answer = resp.answers.find((a) => a.questionId === q.id);
                return (
                  <td key={q.id} className="px-2 py-1">
                    {formatAnswer(answer?.value, q)}
                  </td>
                );
              })}
              <td className="text-muted-foreground px-2 py-1 text-xs">
                {new Date(resp.createdAt).toLocaleString("pt-BR")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
