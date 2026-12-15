"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import RippleLink from "@/components/ui/RippleLink";
import { navigation } from "@/data/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pendingTargetRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const openButton = openButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      openButton?.focus({ preventScroll: true });

      const target = pendingTargetRef.current;
      pendingTargetRef.current = null;

      if (target) {
        document.querySelector(target)?.scrollIntoView();
        history.pushState(null, "", target);
      }
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleMenuLinkClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    pendingTargetRef.current = event.currentTarget.hash;
    closeMenu();
  }

  return (
    <header className="relative flex items-center justify-between gap-6 px-6 py-6 text-brand-violet md:px-10 desktop:px-12 desktop:py-8 xl:gap-8">
      <Link href="/" aria-label="PetAmparo — Página inicial" className="shrink-0">
        <Image
          src="/brand/logo-violet.svg"
          alt="PetAmparo"
          width={200}
          height={40}
          className="h-auto w-[9rem] md:w-[12.5rem] desktop:w-40 xl:w-[12.5rem]"
        />
      </Link>

      <nav aria-label="Navegação principal" className="hidden desktop:block">
        <ul className="flex items-center gap-4 xl:gap-7">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="relative font-extrabold whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 motion-reduce:after:transition-none xl:text-lg"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <RippleLink
        href="#contato"
        className="hidden shrink-0 rounded-button border border-brand-violet px-5 py-3 text-center font-bold whitespace-nowrap desktop:block xl:w-60 xl:px-7"
      >
        Acessar plataforma
      </RippleLink>

      <button
        ref={openButtonRef}
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        aria-label="Abrir menu"
        onClick={() => setIsMenuOpen(true)}
        className="flex size-11 items-center justify-center rounded-full border border-brand-violet transition-colors hover:bg-brand-violet hover:text-brand-saffron desktop:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-brand-saffron px-9 py-9 text-brand-violet transition-opacity duration-300 md:px-16 md:py-12 desktop:hidden starting:opacity-0"
        >
          <div className="flex items-center justify-between gap-8">
            <Image
              src="/brand/logo-violet.svg"
              alt="PetAmparo"
              width={200}
              height={40}
              className="h-auto w-[9rem] md:w-[12.5rem]"
            />

            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Fechar menu"
              onClick={closeMenu}
              className="flex size-11 items-center justify-center rounded-full border border-brand-violet transition-colors hover:bg-brand-violet hover:text-brand-saffron"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-5"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Navegação principal" className="my-auto py-12">
            <ul className="flex flex-col gap-5">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={handleMenuLinkClick}
                    className="group relative flex w-fit items-center text-3xl font-extrabold md:text-4xl"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 size-8 scale-0 -rotate-45 bg-current mask-[url(/shapes/paw-yellow.svg)] mask-contain mask-center mask-no-repeat transition duration-300 ease-out group-hover:scale-100 group-hover:rotate-12 group-focus-visible:scale-100 group-focus-visible:rotate-12 motion-reduce:transition-none"
                    />
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-12 group-focus-visible:translate-x-12 motion-reduce:transition-none">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <RippleLink
            href="#contato"
            onClick={handleMenuLinkClick}
            rippleColor="var(--color-brand-tangerine)"
            className="w-full rounded-button bg-brand-violet px-7 py-4 text-center font-bold text-brand-ivory transition-opacity hover:opacity-90"
          >
            Acessar plataforma
          </RippleLink>
        </div>
      )}
    </header>
  );
}
