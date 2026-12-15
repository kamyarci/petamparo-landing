"use client";

import { useState, useTransition, type FormEvent } from "react";
import { sendContactMessage } from "@/actions/send-contact-message";
import FormField from "@/components/ui/FormField";
import Recaptcha from "@/components/ui/Recaptcha";
import { contactFormFields } from "@/data/contact-form";
import { useFormValidity } from "@/hooks/useFormValidity";
import type { ContactResult } from "@/types/contact";

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

export default function ContactForm() {
  const { isValid, handleInput, handleReset } = useFormValidity();
  const [isVerified, setIsVerified] = useState(false);
  const [captchaKey, setCaptchaKey] = useState(0);
  const [result, setResult] = useState<ContactResult | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    setResult(null);

    startTransition(async () => {
      let response: ContactResult;

      try {
        response = await sendContactMessage(formData);
      } catch {
        response = { status: "error", message: "Erro ao enviar. Tente novamente." };
      }

      if (response.status === "success") form.reset();

      setIsVerified(false);
      setCaptchaKey((key) => key + 1);
      setResult(response);
    });
  }

  return (
    <form
      className="flex flex-col gap-4"
      onInput={handleInput}
      onReset={handleReset}
      onSubmit={handleSubmit}
    >
      {contactFormFields.map((field) => (
        <FormField key={field.name} {...field} />
      ))}

      {siteKey && <Recaptcha key={captchaKey} siteKey={siteKey} onVerify={setIsVerified} />}

      <button
        type="submit"
        disabled={!isValid || !isVerified || isPending}
        className="w-full rounded-button bg-brand-violet px-6 py-4 font-bold text-brand-ivory transition-all duration-300 ease-out enabled:hover:bg-brand-saffron enabled:hover:text-brand-violet enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 motion-safe:enabled:hover:-translate-y-0.5"
      >
        {isPending ? "Enviando..." : "Enviar mensagem"}
      </button>

      <p role="status" className="text-center font-bold empty:hidden">
        {result?.message}
      </p>
    </form>
  );
}
