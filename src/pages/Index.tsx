import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeSymptomsSection } from "@/components/home/HomeSymptomsSection";
import { SocialProofBar } from "@/components/home/SocialProofBar";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CatalogShowcase } from "@/components/home/CatalogShowcase";
import { RegionsSection } from "@/components/home/RegionsSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { QuickQuoteForm } from "@/components/home/QuickQuoteForm";
import { QuickDiagnosisQuiz } from "@/components/QuickDiagnosisQuiz";
import { RelatedLinksSection } from "@/components/seo/RelatedLinksSection";
import { Reveal } from "@/components/Reveal";
import { SmartSearchWidget } from "@/components/search/SmartSearchWidget";
import { Link } from "@/lib/router-compat";
import { COMMERCIAL, PRICING } from "@/data/pricingPolicy";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <SocialProofBar />

      <Reveal><HomeSymptomsSection /></Reveal>
      <Reveal><QuickDiagnosisQuiz /></Reveal>
      <Reveal><ServicesSection /></Reveal>

      <section
        data-price-starting-band
        aria-label="Preços de partida e condições comerciais"
        className="border-y border-border bg-muted/30 py-4"
      >
        <div className="container-custom">
          <div
            data-home-price-band-content
            className="flex flex-col items-center gap-2 text-center text-xs text-muted-foreground lg:flex-row lg:flex-nowrap lg:justify-center lg:gap-x-3 lg:gap-y-0 lg:whitespace-nowrap lg:text-xs xl:text-sm"
          >
            <span className="font-semibold text-foreground">Preços de partida</span>
            <span className="hidden lg:inline" aria-hidden="true">·</span>
            <span>
              Visita de inspeção{" "}
              <strong className="font-semibold text-foreground">{PRICING.technicalVisit.startingPriceLabel}</strong>
            </span>
            <span className="hidden lg:inline" aria-hidden="true">·</span>
            <span>
              Coleta e entrega{" "}
              <strong className="font-semibold text-foreground">{PRICING.pickupDelivery.priceLabel}</strong>
            </span>
            <span className="hidden lg:inline" aria-hidden="true">·</span>
            <span>{COMMERCIAL.installments}</span>
            <Link
              to="/precos-e-politicas"
              className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Ver condições completas
            </Link>
          </div>
        </div>
      </section>

      {/* A vitrine dinâmica de trabalhos permanece preservada. */}
      <CatalogShowcase />

      <section className="py-8 bg-background">
        <div className="container-custom max-w-4xl">
          <SmartSearchWidget />
        </div>
      </section>

      <Reveal><QuickQuoteForm /></Reveal>
      <Reveal><BenefitsSection /></Reveal>
      <Reveal><BrandsSection /></Reveal>
      <Reveal><RegionsSection /></Reveal>
      <Reveal><TestimonialsSection /></Reveal>
      <Reveal><FAQSection /></Reveal>
      <Reveal>
        <RelatedLinksSection
          surface="cta_section"
          title="Continue por aqui"
          items={["precos", "areas", "servicos"]}
        />
      </Reveal>
      <Reveal><CTASection /></Reveal>
    </Layout>
  );
};

export default Index;
