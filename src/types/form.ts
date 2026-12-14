export type FormFieldConfig = {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "textarea";
  autoComplete?: string;
  rows?: number;
  required?: boolean;
};
