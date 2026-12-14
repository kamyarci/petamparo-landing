import type { Plan } from "@/types/plan";

function FeatureIcon({ included }: { included: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 size-3.5 shrink-0"
    >
      {included ? <path d="M3 8.5 6.5 12 13 4.5" /> : <path d="M4.5 4.5l7 7m0-7-7 7" />}
    </svg>
  );
}

export default function PlanCard({ name, price, description, features, highlighted }: Plan) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-card p-6 text-brand-violet transition-transform duration-300 ease-out motion-safe:hover:-translate-y-2.5 ${
        highlighted ? "bg-brand-saffron" : "bg-brand-ivory"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 right-6 rounded-button bg-brand-tangerine px-3 py-1 text-xs font-bold text-brand-violet">
          Mais completo
        </span>
      )}

      <h3 className="text-xl font-extrabold">{name}</h3>

      <p className="mt-2 flex items-baseline gap-1">
        <span className="font-bold">R$</span>
        <span className="text-4xl font-extrabold tracking-tight">{price}</span>
        <span className="text-sm text-brand-violet/60">/mês</span>
      </p>

      <p className="mt-1 min-h-10 text-sm text-brand-violet/70">{description}</p>

      <a
        href="#contato"
        className={`mt-5 rounded-button px-6 py-3 text-center text-sm font-bold transition-colors ${
          highlighted
            ? "bg-brand-violet text-brand-ivory hover:bg-brand-violet/90"
            : "border border-brand-violet/30 hover:border-brand-violet hover:bg-brand-violet hover:text-brand-ivory"
        }`}
      >
        Assinar
      </a>

      <ul className="mt-6 flex flex-col gap-2 text-sm">
        {features.map(({ label, included }) => (
          <li
            key={label}
            className={`flex items-start gap-2.5 ${included ? "" : "text-brand-violet/35"}`}
          >
            <FeatureIcon included={included} />
            <span>
              <span className="sr-only">{included ? "Inclui: " : "Não inclui: "}</span>
              {label}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
