import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import AnimalCare from "@/components/sections/AnimalCare";
import DonationSecurity from "@/components/sections/DonationSecurity";
import GeneralFund from "@/components/sections/GeneralFund";
import Adoption from "@/components/sections/Adoption";
import Partners from "@/components/sections/Partners";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-page p-3 md:p-6">
        <section className="rounded-section bg-brand-saffron text-brand-violet">
          <Header />
          <Hero />
        </section>

        <HowItWorks />
        <AnimalCare />
        <DonationSecurity />
        <GeneralFund />
        <Adoption />
        <Partners />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
