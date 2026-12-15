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
            className={`overflow-hidden rounded-card transition-colors duration-300 ${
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

                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="size-4 shrink-0"
                >
                  <path d="M3 8h10" />
                  <path
                    d="M8 3v10"
                    className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "scale-y-0" : ""
                    }`}
                  />
                </svg>
              </button>
            </h3>

            <div
              id={panelId}
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed md:px-7">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
