import Image from "next/image";
import { adoptionSteps } from "@/data/adoption";

export default function Adoption() {
  return (
    <section
      id="adocao"
      className="mt-6 grid grid-cols-2 items-center gap-8 rounded-section bg-brand-ivory px-12 py-12 text-brand-violet"
    >
      <div className="flex flex-col items-start gap-5">
        <h2 className="text-5xl leading-tight font-extrabold">
          Encontrar um lar
          <br />é só o começo.
        </h2>

        <p className="text-xl">
          Um encontro muda uma vida. A responsabilidade faz essa mudança durar.
        </p>

        <div className="flex flex-col gap-5">
          {adoptionSteps.map((step) => (
            <div key={step.title} className="flex flex-col gap-2">
              <h3 className="text-lg font-extrabold">{step.title}</h3>

              <p className="leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <a
          href="#contato"
          className="rounded-button bg-brand-violet px-7 py-4 font-bold text-brand-ivory transition-opacity hover:opacity-90"
        >
          Quero adotar
        </a>
      </div>

      <Image
        src="/images/adoption-dog.webp"
        alt="Mulher abraçando um cachorro"
        width={800}
        height={600}
        className="h-auto w-full"
      />
    </section>
  );
}
