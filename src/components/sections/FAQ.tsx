import Image from "next/image";
import Accordion from "@/components/ui/Accordion";
import { faqItems } from "@/data/faq";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative isolate grid grid-cols-3 gap-12 overflow-hidden rounded-section bg-brand-lavender px-12 py-12 text-brand-violet"
    >
      <div className="flex flex-col gap-6">
        <h2 className="text-5xl leading-tight font-extrabold">
          Perguntas
          <br />
          frequentes
        </h2>

        <p className="max-w-xs text-lg leading-relaxed">
          Respostas rápidas para as principais dúvidas sobre doações, adoção e parceria.
        </p>
      </div>

      <Image
        src="/shapes/paw.svg"
        alt=""
        width={300}
        height={300}
        className="absolute -bottom-12 -left-12 -z-10 h-auto"
      />

      <div className="col-span-2">
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
