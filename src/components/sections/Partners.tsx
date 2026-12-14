import PlanCard from "@/components/ui/PlanCard";
import { planFootnote, plans } from "@/data/plans";

export default function Partners() {
  return (
    <section id="parceiros" className="flex flex-col gap-8 px-16 py-20 text-brand-ivory">
      <div className="flex flex-col gap-3">
        <h2 className="text-5xl leading-tight font-extrabold">
          Seu trabalho também pode ser <span className="text-brand-saffron">amparo.</span>
        </h2>

        <p className="max-w-2xl text-lg leading-relaxed">
          Conecte seu estabelecimento a quem precisa de atendimento. Faça parte de uma rede com
          pagamentos diretos e registros claros.
        </p>
      </div>

      <div className="mx-auto mt-4 grid w-full max-w-5xl grid-cols-3 items-stretch gap-6">
        {plans.map((plan) => (
          <PlanCard key={plan.name} {...plan} />
        ))}
      </div>

      <p className="text-center text-sm text-brand-ivory/60">{planFootnote}</p>
    </section>
  );
}
