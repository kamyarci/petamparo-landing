import Image from "next/image";
import { navigation } from "@/data/navigation";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-8 px-12 py-8 text-brand-violet">
      <a href="/" aria-label="PetAmparo — Página inicial">
        <Image
          src="/brand/logo-violet.svg"
          alt="PetAmparo"
          width={200}
          height={40}
          className="h-auto w-[200px]"
        />
      </a>

      <nav aria-label="Navegação principal">
        <ul className="flex items-center gap-7">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="text-sm font-extrabold transition-opacity hover:opacity-70">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="rounded-button border border-brand-violet px-7 py-4 font-bold transition-colors hover:bg-brand-violet hover:text-brand-ivory"
      >
        Acessar plataforma
      </button>
    </header>
  );
}
