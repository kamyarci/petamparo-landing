"use client";

import { useState } from "react";
import { howItWorksSteps } from "@/data/how-it-works";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="como-funciona"
      className="grid grid-cols-1 items-center gap-6 px-6 pt-16 pb-20 text-brand-ivory md:px-10 desktop:grid-cols-[6fr_5fr] desktop:gap-x-16 desktop:gap-y-10 desktop:px-16 desktop:pt-24 desktop:pb-40 xl:grid-cols-2"
    >
      <h2 className="text-4xl leading-tight font-extrabold text-balance md:text-5xl">
        Veja como <span className="text-brand-saffron">o seu apoio</span>{" "}
        <br className="hidden md:block" />
        transforma vidas
      </h2>

      <div className="flex flex-wrap gap-2 md:gap-4 desktop:order-last desktop:col-span-2">
        {howItWorksSteps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            aria-pressed={activeStep === index}
            onClick={() => setActiveStep(index)}
            className={`rounded-button border px-4 py-2 text-sm whitespace-nowrap transition-colors md:px-5 md:py-3 md:text-base ${
              activeStep === index
                ? "border-brand-lavender bg-brand-lavender text-brand-violet"
                : "border-brand-lavender/60 text-brand-ivory hover:bg-brand-lavender/10"
            }`}
          >
            {step.title}
          </button>
        ))}
      </div>

      <p className="min-h-[4lh] text-lg leading-relaxed md:min-h-0 md:text-xl" aria-live="polite">
        {howItWorksSteps[activeStep].description}
      </p>
    </section>
  );
}
