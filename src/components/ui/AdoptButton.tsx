"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

const BURST_DURATION = 1200;
const HEART_COUNT = 12;
const heartColors = ["text-brand-tangerine", "text-brand-saffron", "text-brand-violet"];

const burstHearts = Array.from({ length: HEART_COUNT }, (_, index) => {
  const angle = (index / HEART_COUNT) * Math.PI * 2;
  const distance = index % 2 === 0 ? 7 : 5;

  return {
    color: heartColors[index % heartColors.length],
    style: {
      "--burst-x": `${Math.cos(angle) * distance}rem`,
      "--burst-y": `${Math.sin(angle) * distance}rem`,
    } as CSSProperties,
  };
});

function Heart({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`absolute ${className}`} style={style}>
      <path d="M12 21S2.5 14.6 2.5 8.4A5.2 5.2 0 0 1 12 5.5a5.2 5.2 0 0 1 9.5 2.9C21.5 14.6 12 21 12 21Z" />
    </svg>
  );
}

export default function AdoptButton() {
  const [isBursting, setIsBursting] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const opensNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (opensNewTab || prefersReducedMotion) return;

    event.preventDefault();
    if (isBursting) return;

    const target = event.currentTarget.hash;
    setIsBursting(true);

    timerRef.current = window.setTimeout(() => {
      setIsBursting(false);
      document.querySelector(target)?.scrollIntoView();
      history.pushState(null, "", target);
    }, BURST_DURATION);
  }

  return (
    <div className="relative mt-3 w-full min-[30rem]:w-auto">
      <a
        href="#contato"
        onClick={handleClick}
        className={`group flex items-center justify-center gap-2 rounded-button bg-brand-tangerine px-6 py-4 font-extrabold text-brand-violet transition duration-300 ease-out hover:bg-brand-saffron active:scale-95 motion-safe:hover:-translate-y-1 md:gap-3 md:px-8 md:text-lg ${
          isBursting ? "pointer-events-none scale-0" : ""
        }`}
      >
        Quero conhecer meu novo amigo
        <span
          aria-hidden="true"
          className="size-6 shrink-0 bg-current mask-[url(/shapes/paw-yellow.svg)] mask-contain mask-center mask-no-repeat transition duration-300 ease-out group-hover:scale-125 group-hover:rotate-12 motion-reduce:transition-none"
        />
      </a>

      {isBursting && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {burstHearts.map(({ color, style }, index) => (
            <Heart key={index} className={`size-5 animate-heart-burst ${color}`} style={style} />
          ))}

          <Heart className="size-16 animate-heart-pop text-brand-tangerine" />
        </span>
      )}
    </div>
  );
}
