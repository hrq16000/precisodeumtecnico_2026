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
import { AuthoritySince } from "@/components/marketing/AuthoritySince";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      {/* Prova social + confiança logo após o hero, antes dos CTAs secundários. */}
      <SocialProofBar />
      {/* Rodada 3P — sintomas ("o que está acontecendo") antes dos serviços
          ("como podemos atender"). A prova de autoridade do hero não é repetida
          imediatamente abaixo: a faixa AuthoritySince passa para depois dos
          serviços, sem perda de conteúdo. */}
      <section className="py-8 bg-background">
        <div className="container-custom max-w-4xl">
          <SmartSearchWidget />
        </div>
      </section>
      <Reveal><HomeSymptomsSection /></Reveal>
      <Reveal><ServicesSection /></Reveal>
      <CatalogShowcase />
      <AuthoritySince />
      <Reveal><QuickDiagnosisQuiz /></Reveal>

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
