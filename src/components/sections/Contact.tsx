import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";

export default function Contact() {
  return (
    <section
      id="contato"
      className="mt-6 grid grid-cols-1 items-center gap-8 rounded-section bg-brand-ivory px-6 py-12 text-brand-violet md:grid-cols-2 md:px-10 desktop:grid-cols-12 desktop:px-12 xl:grid-cols-9"
    >
      <div className="flex flex-col gap-3 md:col-span-2 desktop:col-span-3 desktop:gap-6 xl:col-span-2">
        <h2 className="text-4xl leading-tight font-extrabold md:text-5xl xl:text-6xl">
          Fale <br className="hidden desktop:block" />
          conosco
        </h2>

        <p className="text-lg leading-relaxed md:text-xl">
          Dúvidas, sugestões ou quer saber mais sobre a plataforma? Responderemos em breve.
        </p>
      </div>

      <div className="desktop:col-span-5 xl:col-span-3">
        <ContactForm />
      </div>

      <div className="mx-auto w-full max-w-sm md:max-w-none desktop:col-span-4">
        <Image
          src="/images/contact-dogs.webp"
          alt="Dois cachorros felizes olhando para a câmera"
          width={800}
          height={700}
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
