import { createFileRoute } from "@tanstack/react-router";
import ComoFuncionaPcGamer from "@/pages/ComoFuncionaPcGamer";
import { PC_ASSEMBLY_PROCESS } from "@/data/pcAssemblyProcess";
import { PC_ASSEMBLY_POLICY } from "@/data/pcAssemblyPolicy";
import { buildNativeRouteHead } from "@/lib/seo/nativeRouteHead";

const CANONICAL = "https://precisodeumtecnico.com/servicos/pc-gamer/como-funciona";

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Como funciona a montagem de PC gamer em Curitiba",
  description:
    "Etapas do atendimento de montagem e configuração de desktops e PCs gamer, com prazos estimados por etapa e entregáveis de cada fase.",
  totalTime: "P5D",
  step: PC_ASSEMBLY_PROCESS.steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title.replace(/^\d+\.\s*/, ""),
    text: s.description,
    url: `${CANONICAL}#${s.id}`,
  })),
};

export const Route = createFileRoute("/servicos/pc-gamer/como-funciona")({
  head: () => buildNativeRouteHead({
    title: "Como Funciona a Montagem de PC Gamer | Etapas e Prazos",
    description: "Veja passo a passo como funciona a montagem de PC gamer: conferência de peças, orçamento por escrito, montagem, BIOS e drivers, checklist de testes e entrega com laudo.",
    canonical: CANONICAL,
    breadcrumbs: [
      { name: "Início", url: "https://precisodeumtecnico.com/" },
      { name: "Serviços", url: "https://precisodeumtecnico.com/servicos" },
      { name: "Montagem de PC Gamer", url: "https://precisodeumtecnico.com/servicos/pc-gamer" },
      { name: "Como funciona", url: CANONICAL },
    ],
    service: {
      name: "Montagem e configuração de PC Gamer",
      description: PC_ASSEMBLY_POLICY.scope.summary,
      areaServed: "Curitiba e Região Metropolitana",
    },
    faq: PC_ASSEMBLY_PROCESS.faq.map((f) => ({ ...f })),
    structuredData: [howToSchema],
  }),
  component: ComoFuncionaPcGamer,
});
