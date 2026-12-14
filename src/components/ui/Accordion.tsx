"use client";

import { useId, useState } from "react";
import type { FAQItem } from "@/types/faq";

type AccordionProps = {
  items: FAQItem[];
};

export default function Accordion({ items }: AccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const accordionId = useId();

  function toggleItem(index: number) {
    setActiveIndex((current) => (current === index ? null : index));
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;
        const buttonId = `${accordionId}-button-${index}`;
        const panelId = `${accordionId}-panel-${index}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-card transition-colors ${
              isOpen ? "bg-brand-saffron" : "bg-brand-ivory"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold md:px-7"
              >
                {item.question}

                <span aria-hidden="true" className="text-xl">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 leading-relaxed md:px-7"
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
