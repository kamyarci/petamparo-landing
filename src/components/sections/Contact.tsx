import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";

export default function Contact() {
  return (
    <section
      id="contato"
      className="mt-6 grid grid-cols-9 items-center gap-8 rounded-section bg-brand-ivory px-12 py-12 text-brand-violet"
    >
      <div className="col-span-2 flex flex-col gap-6">
        <h2 className="text-6xl leading-tight font-extrabold">
          Fale
          <br />
          conosco.
        </h2>

        <p className="text-xl leading-relaxed">
          Dúvidas, sugestões ou interesse em parceria? Envie uma mensagem pra gente.
        </p>
      </div>

      <div className="col-span-3">
        <ContactForm />
      </div>

      <div className="col-span-4">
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
