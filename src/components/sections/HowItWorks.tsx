"use client";

import { useState } from "react";
import { howItWorksSteps } from "@/data/how-it-works";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="como-funciona" className="flex flex-col gap-10 px-16 pt-24 pb-40 text-brand-ivory">
      <div className="grid grid-cols-2 items-center gap-16">
        <h2 className="text-5xl leading-tight font-extrabold">
          Veja como <span className="text-brand-saffron">o seu apoio</span>
          <br />
          transforma vidas.
        </h2>

        <p className="text-xl leading-relaxed" aria-live="polite">
          {howItWorksSteps[activeStep].description}
        </p>
      </div>

      <div className="flex items-center gap-4">
        {howItWorksSteps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            aria-pressed={activeStep === index}
            onClick={() => setActiveStep(index)}
            className={`rounded-button border px-5 py-3 whitespace-nowrap transition-colors ${
              activeStep === index
                ? "border-brand-lavender bg-brand-lavender text-brand-violet"
                : "border-brand-lavender/60 text-brand-ivory hover:bg-brand-lavender/10"
            }`}
          >
            {step.title}
          </button>
        ))}
      </div>
    </section>
  );
}
