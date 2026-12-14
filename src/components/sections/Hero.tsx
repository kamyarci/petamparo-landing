import Image from "next/image";

export default function Hero() {
  return (
    <div className="grid grid-cols-2 items-center gap-8 px-12 pb-8">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-display text-8xl leading-none tracking-tight">
          O cuidado
          <br />
          nos conecta.
        </h1>

        <p className="max-w-2xl text-xl leading-relaxed">
          Com o PetAmparo, você sabe para onde vai sua doação. Com poucos cliques, você apoia
          resgates, acompanha tratamentos e encontra seu próximo companheiro, tudo com segurança e
          transparência.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="#contato"
            className="rounded-button bg-brand-violet px-7 py-4 font-bold text-brand-ivory transition-opacity hover:opacity-90"
          >
            Quero fazer parte
          </a>

          <a href="#como-funciona" className="font-bold hover:underline">
            Conheça o PetAmparo
          </a>
        </div>
      </div>

      <div className="relative isolate aspect-square w-full">
        <Image src="/shapes/tangerine-shape.svg" alt="" fill className="-z-10 object-contain" />

        <Image
          src="/images/hero-dog.png"
          alt="Cachorro sentado olhando para a câmera"
          fill
          preload
          sizes="50vw"
          className="object-contain object-bottom px-12 pt-12"
        />

        <div className="absolute right-0 bottom-16 rounded-card bg-brand-lavender px-6 py-4">
          <p className="text-xl font-extrabold">Doe com segurança.</p>
          <p>Adote com amor.</p>
        </div>
      </div>
    </div>
  );
}
