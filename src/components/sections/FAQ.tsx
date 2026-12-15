import Image from "next/image";
import Accordion from "@/components/ui/Accordion";
import { faqItems } from "@/data/faq";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative isolate grid grid-cols-1 gap-8 overflow-hidden rounded-section bg-brand-lavender px-6 py-12 text-brand-violet md:px-10 desktop:grid-cols-3 desktop:gap-12 desktop:px-12"
    >
      <div className="flex flex-col gap-3 desktop:gap-6">
        <h2 className="text-4xl leading-tight font-extrabold md:text-5xl">
          Perguntas <br className="hidden desktop:block" />
          frequentes
        </h2>

        <p className="max-w-2xl text-lg leading-relaxed desktop:max-w-xs">
          Tire suas dúvidas sobre doações, adoção e como o PetAmparo funciona para garantir que cada
          animal receba o cuidado que merece.
        </p>
      </div>

      <Image
        src="/shapes/paw.svg"
        alt=""
        width={340}
        height={340}
        className="absolute -bottom-12 -left-12 -z-10 h-auto w-48 desktop:-bottom-30 desktop:-left-22 desktop:w-auto"
      />

      <div className="desktop:col-span-2">
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
