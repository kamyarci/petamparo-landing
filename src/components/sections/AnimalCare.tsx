import Image from "next/image";
import { animalCareSteps } from "@/data/animal-care";

export default function AnimalCare() {
  return (
    <section
      id="doacoes"
      className="flex flex-col gap-8 rounded-section bg-brand-ivory px-16 py-24 text-brand-violet"
    >
      <h2 className="text-6xl leading-tight font-extrabold">
        Uma vida.
        <br />
        Todo o cuidado que ela precisa.
      </h2>

      <div className="grid grid-cols-5 items-center gap-16">
        <div className="relative col-span-2">
          <Image
            src="/images/animal-care-dog.svg"
            alt="Cachorro alegre olhando para a câmera"
            width={600}
            height={600}
            className="h-auto w-full"
          />

          <div className="absolute bottom-0 left-8 rounded-2xl bg-brand-violet px-5 py-4 text-brand-ivory">
            <p className="font-extrabold">Doe com confiança.</p>
            <p className="text-sm">Saiba exatamente para onde vai sua doação.</p>
          </div>
        </div>

        <ol className="col-span-3 flex flex-col gap-12">
          {animalCareSteps.map((step) => (
            <li key={step.id} className="flex items-start gap-8">
              <span className="font-display text-2xl">{step.id}</span>

              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-extrabold">{step.title}</h3>

                <p className="text-lg leading-relaxed">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
