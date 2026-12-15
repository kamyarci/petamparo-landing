import PlanSelector from "@/components/ui/PlanSelector";
import { planFootnote, plans } from "@/data/plans";

export default function Partners() {
  return (
    <section
      id="parceiros"
      className="flex flex-col gap-8 px-6 py-16 text-brand-ivory md:px-10 desktop:px-16 desktop:py-20"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-4xl leading-tight font-extrabold text-balance md:text-5xl">
          Seja um parceiro e <span className="text-brand-saffron">transforme vidas</span> com a
          gente
        </h2>

        <p className="max-w-2xl text-lg leading-relaxed">
          Sua clínica, pet shop ou casa agropecuária pode fazer ainda mais diferença. Junte-se à
          rede PetAmparo e ajude animais resgatados a receberem o cuidado que merecem.
        </p>
      </div>

      <PlanSelector plans={plans} />

      <p className="text-center text-sm text-brand-ivory/60">{planFootnote}</p>
    </section>
  );
}
