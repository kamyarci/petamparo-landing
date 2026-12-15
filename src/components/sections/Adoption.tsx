import Image from "next/image";
import AdoptButton from "@/components/ui/AdoptButton";
import { adoptionSteps } from "@/data/adoption";

export default function Adoption() {
  return (
    <section
      id="adocao"
      className="mt-6 grid grid-cols-1 items-center gap-8 rounded-section bg-brand-ivory px-6 py-12 text-brand-violet md:px-10 desktop:grid-cols-2 desktop:px-12"
    >
      <div className="flex flex-col items-start gap-5">
        <h2 className="text-4xl leading-tight font-extrabold desktop:text-5xl">
          Seu melhor amigo
          <br />
          está te esperando!
        </h2>

        <p className="text-lg desktop:text-xl">
          Cada bichinho aqui tem uma história de resgate, cuidado e superação. Agora só falta um lar
          cheio de amor pra chamar de seu.
        </p>

        <div className="flex flex-col gap-5">
          {adoptionSteps.map((step) => (
            <div key={step.title} className="flex flex-col gap-2">
              <h3 className="text-lg font-extrabold">{step.title}</h3>

              <p className="leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <AdoptButton />
      </div>

      <Image
        src="/images/adoption-dog.webp"
        alt="Mulher abraçando um cachorro"
        width={800}
        height={600}
        className="mx-auto h-auto w-full max-w-md desktop:max-w-none"
      />
    </section>
  );
}
