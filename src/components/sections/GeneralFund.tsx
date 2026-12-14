import Image from "next/image";

export default function GeneralFund() {
  return (
    <section
      id="fundo-geral"
      className="mt-6 grid grid-cols-5 items-center gap-8 rounded-section bg-brand-lavender px-16 py-16 text-brand-violet"
    >
      <div className="col-span-3 flex flex-col gap-6">
        <h2 className="text-5xl leading-tight font-extrabold">
          Nem toda urgência
          <br />
          ganha visibilidade.
        </h2>

        <p className="text-xl leading-relaxed">
          Com o Fundo Geral, sua doação pode ajudar animais que ainda não receberam o apoio
          necessário. Os recursos são distribuídos conforme critérios de risco, urgência, impacto do
          atendimento e tempo de espera, não pela popularidade de um caso.
        </p>
      </div>

      <div className="col-span-2">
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
