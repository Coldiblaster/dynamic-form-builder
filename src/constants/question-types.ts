export const QUESTION_TYPES = [
  {
    value: "yes_no",
    label: "Sim ou Não",
    description: "Resposta rápida de Sim ou Não.",
  },
  {
    value: "single_choice",
    label: "Escolha Única",
    description: "O usuário só pode selecionar uma opção.",
  },
  {
    value: "multiple_choice",
    label: "Múltipla Escolha",
    description: "O usuário pode selecionar várias opções.",
  },
  {
    value: "free_text",
    label: "Texto Livre",
    description: "O usuário digita livremente.",
  },
  {
    value: "integer",
    label: "Número Inteiro",
    description: "Apenas números inteiros são aceitos.",
  },
  {
    value: "decimal_number",
    label: "Número Decimal",
    description: "Apenas números com casas decimais são aceitos.",
  },
] as const;
