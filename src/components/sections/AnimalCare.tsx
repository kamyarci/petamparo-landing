import Image from "next/image";
import { animalCareSteps } from "@/data/animal-care";

export default function AnimalCare() {
  return (
    <section
      id="doacoes"
      className="flex flex-col gap-8 rounded-section bg-brand-ivory px-6 py-14 text-brand-violet md:px-10 desktop:px-16 desktop:py-24"
    >
      <h2 className="text-4xl leading-tight font-extrabold md:text-5xl desktop:text-6xl">
        Você pode salvar uma vida hoje <br className="hidden md:block" />
        sem sair de casa!
      </h2>

      <div className="grid grid-cols-1 items-center gap-10 desktop:grid-cols-5 desktop:gap-16">
        <div className="relative mx-auto w-full max-w-md desktop:col-span-2 desktop:max-w-none">
          <Image
            src="/images/animal-care.webp"
            alt="Cachorro alegre olhando para a câmera"
            width={1086}
            height={1084}
            unoptimized
            className="h-auto w-full"
          />

          <div className="absolute bottom-0 left-4 rounded-2xl bg-brand-violet px-5 py-4 text-brand-ivory md:left-8">
            <p className="font-extrabold">Toda ajuda conta.</p>
            <p className="text-sm">Juntos, a gente faz a diferença.</p>
          </div>
        </div>

        <ol className="flex flex-col gap-8 desktop:col-span-3 desktop:gap-12">
          {animalCareSteps.map((step) => (
            <li key={step.id} className="flex items-start gap-3 md:gap-6">
              <span className="w-12 shrink-0 font-display text-2xl">{step.id}</span>

              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-extrabold md:text-2xl">{step.title}</h3>

                <p className="leading-relaxed md:text-lg">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
