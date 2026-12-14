"use client";

import type { FormEvent } from "react";
import FormField from "@/components/ui/FormField";
import { contactFormFields } from "@/data/contact-form";
import { useFormValidity } from "@/hooks/useFormValidity";

export default function ContactForm() {
  const { isValid, handleInput } = useFormValidity();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="flex flex-col gap-4" onInput={handleInput} onSubmit={handleSubmit}>
      {contactFormFields.map((field) => (
        <FormField key={field.name} {...field} />
      ))}

      <button
        type="submit"
        disabled={!isValid}
        className="w-full rounded-button bg-brand-violet px-6 py-4 font-bold text-brand-ivory transition-all duration-300 ease-out enabled:hover:bg-brand-saffron enabled:hover:text-brand-violet enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 motion-safe:enabled:hover:-translate-y-0.5"
      >
        Enviar mensagem
      </button>
    </form>
  );
}
