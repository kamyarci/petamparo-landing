import Image from "next/image";

export default function Hero() {
  return (
    <div className="grid grid-cols-1 items-center gap-8 px-6 pb-8 md:grid-cols-[3fr_2fr] md:gap-6 md:px-10 desktop:grid-cols-2 desktop:gap-8 desktop:px-12">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-display text-5xl leading-none tracking-tight desktop:text-7xl">
          O cuidado
          <br />
          nos conecta.
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed desktop:text-xl">
          Com o PetAmparo sua doação chega direto para quem precisa. Com poucos cliques você apoia
          resgates, acompanha tratamentos e encontra seu próximo pet, tudo com segurança e
          transparência.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="#contato"
            className="w-60 rounded-button bg-brand-violet px-7 py-4 text-center font-bold text-brand-ivory transition-opacity hover:opacity-90"
          >
            Quero fazer parte
          </a>

          <a href="#como-funciona" className="font-bold hover:underline">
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

        <div className="absolute right-0 bottom-6 rounded-card bg-brand-lavender px-4 py-3 desktop:bottom-16 desktop:px-6 desktop:py-4">
          <p className="text-lg font-extrabold desktop:text-xl">Doe com segurança.</p>
          <p>Adote com amor.</p>
        </div>
      </div>
    </div>
  );
}
