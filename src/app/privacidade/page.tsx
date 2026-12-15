import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { privacySections, privacyUpdatedAt } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Privacidade | PetAmparo",
  description: "Como o PetAmparo cuida dos seus dados.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacidade"
      intro="A gente cuida dos seus dados com o mesmo carinho que cuida dos bichinhos. Aqui está, sem enrolação, o que acontece com eles."
      updatedAt={privacyUpdatedAt}
      sections={privacySections}
    />
  );
}
