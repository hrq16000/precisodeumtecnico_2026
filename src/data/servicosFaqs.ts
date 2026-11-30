import { COMMERCIAL_TERMS } from "@/data/commercialTerms";
import { PRICING, SLA } from "@/data/pricingPolicy";

/**
 * FAQ de /servicos — fonte única: COMMERCIAL_TERMS + PRICING.
 * Não incluir alegações sem comprovação (guard: check-commercial-claims.ts).
 */
export const servicosFaqs = [
  {
    question: "Como funciona o orçamento antes do serviço?",
    answer: COMMERCIAL_TERMS.preApprovedPolicyText,
  },
  {
    question: "Quanto custa o diagnóstico?",
    answer: `${PRICING.benchDiagnosis.description} ${PRICING.technicalVisit.description}`,
  },
  {
    question: "Como funciona a coleta e entrega?",
    answer: PRICING.pickupDelivery.description,
  },
  {
    question: "Qual é o prazo de atendimento?",
    answer: `${COMMERCIAL_TERMS.minimumQueueText} ${SLA.disclaimer}`,
  },
  {
    question: "E se eu desistir depois do diagnóstico?",
    answer: COMMERCIAL_TERMS.cancellationText,
  },
  {
    question: "O valor mínimo inclui peças?",
    answer: `Não. ${COMMERCIAL_TERMS.preApprovedBudget.minLabel} é o mínimo pré-aprovado e cobre ${COMMERCIAL_TERMS.preApprovedBudget.includes.join(", ").toLowerCase()}. Peças, componentes, materiais ou itens adicionais são informados separadamente e só seguem com sua aprovação.`,
  },
];
