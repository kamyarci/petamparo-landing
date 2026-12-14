import type { FormFieldConfig } from "@/types/form";

export const contactFormFields: FormFieldConfig[] = [
  {
    name: "name",
    label: "Nome",
    placeholder: "Seu nome",
    autoComplete: "name",
    required: true,
  },
  {
    name: "email",
    label: "E-mail",
    type: "email",
    placeholder: "voce@exemplo.com",
    autoComplete: "email",
    required: true,
  },
  {
    name: "message",
    label: "Mensagem",
    type: "textarea",
    placeholder: "Como posso ajudar?",
    rows: 4,
    required: true,
  },
];
