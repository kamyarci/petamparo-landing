import Image from "next/image";

export default function GeneralFund() {
  return (
    <section
      id="fundo-geral"
      className="mt-6 grid grid-cols-1 items-center gap-8 rounded-section bg-brand-lavender px-6 py-12 text-brand-violet md:px-10 desktop:grid-cols-5 desktop:px-16 desktop:py-16"
    >
      <div className="flex flex-col gap-6 desktop:col-span-3">
        <h2 className="text-4xl leading-tight font-extrabold desktop:text-5xl">
          Nem toda urgência
          <br />
          ganha visibilidade.
        </h2>

        <p className="text-lg leading-relaxed desktop:text-xl">
          Com o Fundo Geral, sua doação pode ajudar animais que ainda não receberam o apoio
          necessário. Os recursos são distribuídos conforme critérios de risco, urgência, impacto do
          atendimento e tempo de espera, não pela popularidade de um caso.
        </p>
      </div>

      <div className="mx-auto w-full max-w-sm desktop:col-span-2 desktop:max-w-none">
        <Image
          src="/images/general-fund-dog.webp"
          alt="Cachorro olhando para cima"
          width={600}
          height={640}
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
