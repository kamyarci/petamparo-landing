import type { Plan } from "@/types/plan";

export default function PlanCard({ name, price, features, buttonLabel, highlighted }: Plan) {
  return (
    <article
      className={`flex flex-col rounded-card p-7 text-brand-violet ${
        highlighted ? "bg-brand-lavender" : "bg-brand-ivory"
      }`}
    >
      <h3 className="text-xl font-extrabold">{name}</h3>

      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-5xl font-extrabold">R${price}</span>

        {price > 0 && <span className="text-sm">/mês</span>}
      </div>

      <hr className="my-5 border-brand-violet/15" />

      <ul className="mb-8 flex flex-1 list-disc flex-col gap-2 pl-4">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <a
        href="#contato"
        className={`rounded-button border border-brand-violet px-6 py-3 text-center font-bold transition-colors ${
          highlighted
            ? "bg-brand-violet text-brand-ivory hover:opacity-90"
            : "hover:bg-brand-violet hover:text-brand-ivory"
        }`}
      >
        {buttonLabel}
      </a>
    </article>
  );
}
