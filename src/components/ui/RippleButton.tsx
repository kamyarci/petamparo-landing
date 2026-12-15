"use client";

import { useRef, useState, type ComponentProps, type PointerEvent } from "react";

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
};

type RippleButtonProps = ComponentProps<"button"> & {
  rippleColor?: string;
  duration?: string;
};

export default function RippleButton({
  children,
  className = "",
  rippleColor = "var(--color-brand-violet)",
  duration = "1200ms",
  onPointerEnter,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextIdRef = useRef(0);

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    onPointerEnter?.(event);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (event.pointerType !== "mouse" || prefersReducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    const id = nextIdRef.current++;

    setRipples((current) => [...current, { id, x, y, size }]);
  }

  function removeRipple(id: number) {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  }

  return (
    <button
      type="button"
      {...props}
      onPointerEnter={handlePointerEnter}
      className={`relative isolate overflow-hidden ${className}`}
    >
      <span
        key={ripples.at(-1)?.id}
        className={ripples.length > 0 ? "animate-ripple-text" : ""}
        style={{ animationDuration: duration }}
      >
        {children}
      </span>

      {ripples.map(({ id, x, y, size }) => (
        <span
          key={id}
          aria-hidden="true"
          onAnimationEnd={() => removeRipple(id)}
          className="pointer-events-none absolute -z-10 animate-ripple rounded-full"
          style={{
            top: y,
            left: x,
            width: size,
            height: size,
            backgroundColor: rippleColor,
            animationDuration: duration,
          }}
        />
      ))}
    </button>
  );
}
