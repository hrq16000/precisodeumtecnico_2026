import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/seo/SEOHead";
import { SymptomAssistant } from "@/components/assistant/SymptomAssistant";

const SITE = "https://precisodeumtecnico.com";

export default function AssistenteSintomas() {
  return (
    <Layout>
      <SEOHead
        title="Assistente de sintomas | Descubra o serviço técnico certo"
        description="Descreva o problema do seu computador, TV ou celular e receba a categoria provável, o serviço recomendado e o que preparar antes do atendimento."
        canonical={`${SITE}/assistente-de-sintomas`}
        breadcrumbs={[
          { name: "Início", url: `${SITE}/` },
          { name: "Assistente de sintomas", url: `${SITE}/assistente-de-sintomas` },
        ]}
      />
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 block">Pré-triagem</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Assistente de sintomas
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            Conte o que está acontecendo com seu equipamento. Indicamos a categoria do problema, o tipo de
            atendimento mais adequado e o que separar antes de solicitar.
          </p>
          <SymptomAssistant />
        </div>
      </section>
    </Layout>
  );
}
