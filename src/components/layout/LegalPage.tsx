import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import OrganicBackground from "@/components/ui/OrganicBackground";
import type { LegalSection } from "@/types/legal";

type LegalPageProps = {
  title: string;
  intro: string;
  updatedAt: string;
  sections: LegalSection[];
};

export default function LegalPage({ title, intro, updatedAt, sections }: LegalPageProps) {
  return (
    <>
      <main className="overflow-hidden bg-brand-saffron text-brand-violet">
        <div className="mx-auto max-w-page px-2 pt-9 pb-12 md:px-16 desktop:pb-20">
          <header className="flex items-center justify-between gap-6 px-6 md:px-0">
            <Link href="/" aria-label="PetAmparo — Página inicial">
              <Image
                src="/brand/logo-violet.svg"
                alt="PetAmparo"
                width={200}
                height={40}
                className="h-auto w-[9rem] md:w-[12.5rem]"
              />
            </Link>

            <Link href="/" className="font-bold hover:underline">
              Voltar ao início
            </Link>
          </header>

          <article className="relative isolate mx-auto mt-8 max-w-5xl px-12 py-20 sm:px-20 md:px-24 md:py-32">
            <OrganicBackground className="text-brand-ivory" />

            <div className="mx-auto flex max-w-reading flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl leading-tight font-extrabold md:text-5xl">{title}</h1>
                <p className="text-lg leading-relaxed md:text-xl">{intro}</p>
              </div>

              {sections.map((section) => (
                <section key={section.title} className="flex flex-col gap-3">
                  <h2 className="text-2xl font-extrabold">{section.title}</h2>

                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <p className="text-sm text-brand-violet/70">Última atualização: {updatedAt}.</p>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
