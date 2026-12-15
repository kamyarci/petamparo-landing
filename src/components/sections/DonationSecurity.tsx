export default function DonationSecurity() {
  return (
    <section className="relative isolate mt-6 grid grid-cols-1 items-center gap-12 overflow-hidden rounded-section bg-brand-saffron px-6 py-14 text-brand-violet md:px-10 desktop:grid-cols-2 desktop:px-16 desktop:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-contain bg-repeat"
        style={{ backgroundImage: "url('/images/yellow-background.svg')" }}
      />

      <div className="flex flex-col items-start gap-6">
        <h2 className="text-4xl leading-tight font-extrabold md:text-5xl desktop:text-6xl">
          Sem desvios,
          <br />
          sem intermediários.
        </h2>

        <p className="text-lg leading-relaxed md:text-xl">
          No PetAmparo, você sabe exatamente para onde vai cada centavo. Sua doação é vinculada a um
          caso real e só chega ao destino após a comprovação do atendimento.
        </p>

        <a href="#faq" className="font-extrabold hover:underline">
          Meu dinheiro vai mesmo para o animal?
        </a>
      </div>

      <div className="relative isolate flex flex-col gap-10 md:gap-20">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 480"
          preserveAspectRatio="none"
          className="absolute inset-0 -z-10 h-full w-full"
          fill="none"
        >
          <path
            d="M 300 60 C 560 60, 560 220, 380 240 S 20 320, 250 420"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1 12"
          />
        </svg>

        <div className="w-5/6 self-start rounded-full bg-brand-ivory px-6 py-4 text-center md:w-4/6 md:px-8 md:py-5">
          <h3 className="text-2xl font-extrabold md:text-3xl">Sua doação</h3>
          <p className="mt-1 md:text-lg">Vinculada a um caso real.</p>
        </div>

        <div className="w-5/6 self-end rounded-full bg-brand-lavender px-6 py-4 text-center md:w-3/4 md:px-8 md:py-5">
          <h3 className="text-2xl font-extrabold md:text-3xl">Valor guardado</h3>
          <p className="mt-1 md:text-lg">Até comprovar o atendimento.</p>
        </div>

        <div className="w-full self-center rounded-full bg-brand-violet px-6 py-4 text-center text-brand-ivory md:w-3/4 md:px-8 md:py-5">
          <h3 className="text-2xl font-extrabold text-brand-saffron md:text-3xl">
            Quem cuidou recebe.
          </h3>

          <p className="mt-1 md:text-lg">Direto, sem intermediários.</p>
        </div>
      </div>
    </section>
  );
}
