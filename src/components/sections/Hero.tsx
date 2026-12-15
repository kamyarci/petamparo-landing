import Image from "next/image";

const pawSteps = [
  "translate-y-1 group-hover:delay-100",
  "-translate-y-1 group-hover:delay-250",
  "translate-y-1 group-hover:delay-400",
];

export default function Hero() {
  return (
    <div className="grid grid-cols-1 items-center gap-8 px-6 pb-8 md:grid-cols-[3fr_2fr] md:gap-6 md:px-10 desktop:grid-cols-2 desktop:gap-8 desktop:px-12">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-display text-5xl leading-none tracking-tight desktop:text-6xl xl:text-7xl">
          O cuidado
          <br />
          nos conecta.
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed desktop:text-xl">
          Com o PetAmparo sua doação chega direto para quem precisa. Com poucos cliques você apoia
          resgates, acompanha tratamentos e encontra seu próximo pet, tudo com segurança e
          transparência.
        </p>

        <div className="flex w-full flex-col gap-3 min-[30rem]:flex-row min-[30rem]:flex-wrap min-[30rem]:items-center min-[30rem]:gap-x-6 md:max-desktop:gap-x-4">
          <a
            href="#contato"
            className="group relative rounded-button border border-transparent bg-brand-violet px-7 py-4 text-center font-bold text-brand-ivory transition duration-300 ease-out hover:bg-brand-tangerine hover:text-brand-violet active:scale-95 motion-safe:hover:-translate-y-1 min-[30rem]:w-60"
          >
            <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-x-7 motion-reduce:transition-none">
              Quero fazer parte
            </span>

            <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center gap-1">
              {pawSteps.map((step) => (
                <span
                  key={step}
                  className={`size-3.5 scale-50 rotate-90 bg-current mask-[url(/shapes/paw-yellow.svg)] mask-contain mask-center mask-no-repeat opacity-0 transition duration-200 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none ${step}`}
                />
              ))}
            </span>
          </a>

          <a
            href="#como-funciona"
            className="rounded-button border border-brand-violet px-7 py-4 text-center font-bold hover:underline min-[30rem]:rounded-none min-[30rem]:border-0 min-[30rem]:p-0 md:max-desktop:text-sm"
          >
            Conheça a PetAmparo
          </a>
        </div>
      </div>

      <div className="relative isolate mx-auto aspect-square w-full max-w-md md:max-w-none">
        <Image src="/shapes/tangerine-shape.svg" alt="" fill className="-z-10 object-contain" />

        <Image
          src="/images/hero-dog.png"
          alt="Cachorro sentado olhando para a câmera"
          fill
          preload
          sizes="(min-width: 768px) 50vw, 28rem"
          className="object-contain object-bottom px-6 pt-6 desktop:px-12 desktop:pt-12"
        />

        <div className="absolute right-0 bottom-6 rounded-card bg-brand-lavender px-4 py-3 md:max-desktop:rounded-2xl md:max-desktop:px-3 md:max-desktop:py-2 desktop:bottom-16 desktop:px-6 desktop:py-4">
          <p className="text-lg font-extrabold md:max-desktop:text-sm desktop:text-xl">
            Doe com segurança.
          </p>
          <p className="md:max-desktop:text-xs">Adote com amor.</p>
        </div>
      </div>
    </div>
  );
}
