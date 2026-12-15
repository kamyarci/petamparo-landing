import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-page flex-col gap-10 px-6 pt-10 pb-8 text-brand-ivory md:px-10 desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-12 desktop:px-12 desktop:pt-14">
      <div className="flex flex-col gap-5">
        <Link href="/">
          <Image
            src="/brand/logo-ivory.svg"
            alt="PetAmparo"
            width={200}
            height={40}
            className="h-auto w-[9rem] md:w-[12.5rem]"
          />
        </Link>

        <p className="text-sm leading-relaxed text-brand-lavender">
          Juntos podemos fazer a diferença e ser a voz dos que não têm!
          <br />© 2027 PetAmparo. Todos os direitos reservados.
        </p>
      </div>

      <div className="flex flex-col items-start gap-8 desktop:items-end desktop:gap-10">
        <nav aria-label="Navegação do rodapé">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="text-sm transition-colors hover:text-brand-saffron">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informações legais">
          <ul className="flex items-center gap-6 text-sm text-brand-lavender">
            <li>
              <Link href="/privacidade" className="hover:underline">
                Privacidade
              </Link>
            </li>

            <li>
              <Link href="/termos-de-uso" className="hover:underline">
                Termos de uso
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
