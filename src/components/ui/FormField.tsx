import type { FormFieldConfig } from "@/types/form";

const fieldClassName =
  "w-full rounded-xl border border-brand-violet/40 bg-transparent px-4 py-3 transition outline-none placeholder:text-brand-violet/40 hover:border-brand-violet/70 focus-visible:border-brand-violet focus-visible:ring-4 focus-visible:ring-brand-violet/10";

export default function FormField({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  rows,
  required,
}: FormFieldConfig) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-bold">
        {label}
      </label>

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          rows={rows}
          required={required}
          className={`${fieldClassName} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className={fieldClassName}
        />
      )}
    </div>
  );
}
