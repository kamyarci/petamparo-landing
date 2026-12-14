"use client";

import { useState } from "react";
import PlanCard from "@/components/ui/PlanCard";
import type { Plan } from "@/types/plan";

type PlanSelectorProps = {
  plans: Plan[];
};

export default function PlanSelector({ plans }: PlanSelectorProps) {
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      plans.findIndex((plan) => plan.highlighted),
      0,
    ),
  );

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-8 desktop:max-w-5xl">
      <div className="flex justify-center gap-2 desktop:hidden">
        {plans.map((plan, index) => (
          <button
            key={plan.name}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className={`rounded-button border px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
              activeIndex === index
                ? "border-brand-lavender bg-brand-lavender text-brand-violet"
                : "border-brand-lavender/60 text-brand-ivory hover:bg-brand-lavender/10"
            }`}
          >
            {plan.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 desktop:grid-cols-3">
        {plans.map((plan, index) => (
          <div key={plan.name} className={activeIndex === index ? "" : "hidden desktop:block"}>
            <PlanCard {...plan} />
          </div>
        ))}
      </div>
    </div>
  );
}
