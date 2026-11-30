import { COMPANY } from "@/data/companyInfo";
import { MANAGER, MANAGER_URL } from "@/data/manager";
import { buildPersonSchema, buildOrganizationSchema } from "@/lib/schema/organization";
import { buildLocalBusinessSchema } from "@/lib/schema/localBusiness";
import { buildNativeRouteHead } from "./nativeRouteHead";

export const managerFaq = [
  {
    question: `Quem é o responsável técnico do ${COMPANY.brand}?`,
    answer: `${MANAGER.shortBio} Ele define o protocolo de triagem, os critérios de diagnóstico e as condições comerciais aplicadas a todos os atendimentos.`,
  },
  {
    question: "Desde quando a operação existe?",
    answer: `A atuação técnica começou em ${COMPANY.foundingYear}. São ${COMPANY.experiencePhrase.toLowerCase()} em manutenção eletrônica, informática e infraestrutura.`,
  },
  {
    question: "Qual é a área de atuação direta do gestor técnico?",
    answer: `${MANAGER.areaOfService.join(", ")}. ${MANAGER.nationalNote}`,
  },
  {
    question: "Como o orçamento é definido?",
    answer:
      "Sempre após a triagem técnica: o funil do site identifica equipamento, sintoma e modalidade (bancada, visita ou coleta) e apresenta o valor mínimo e o prazo antes de qualquer deslocamento.",
  },
];

export function buildManagerHead() {
  return buildNativeRouteHead({
    title: `Gestor Técnico Responsável — Desde ${COMPANY.foundingYear}`,
    description: `Conheça o gestor técnico responsável pelo ${COMPANY.brand}: bio, certificações e área de atuação. Atuação em manutenção eletrônica e informática desde ${COMPANY.foundingYear}.`,
    canonical: MANAGER_URL,
    breadcrumbs: [
      { name: "Início", url: `${COMPANY.website}/` },
      { name: "Gestor Responsável", url: MANAGER_URL },
    ],
    faq: managerFaq,
    structuredData: [
      buildPersonSchema(),
      buildOrganizationSchema(),
      buildLocalBusinessSchema({ url: MANAGER_URL }),
    ],
  });
}
