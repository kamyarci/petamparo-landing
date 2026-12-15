import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { termsSections, termsUpdatedAt } from "@/data/terms";

export const metadata: Metadata = {
  title: "Termos de uso | PetAmparo",
  description: "As regras para usar o site do PetAmparo.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de uso"
      intro="Pra tudo funcionar bem pra todo mundo, a gente tem alguns combinados. Aqui estão eles, sem juridiquês."
      updatedAt={termsUpdatedAt}
      sections={termsSections}
    />
  );
}
