import { COMMERCIAL_TERMS } from "@/data/commercialTerms";

export const MODALITY_LABELS = { coleta: "Coleta", visita: "Visita técnica", bancada: "Bancada", orcamento: "Orçamento" } as const;
export type Modality = keyof typeof MODALITY_LABELS;

export function parseObrigadoModality(value: unknown): Modality {
  return typeof value === "string" && Object.hasOwn(MODALITY_LABELS, value) ? value as Modality : "orcamento";
}

export const obrigadoFaqs = [
  {
    question: "Em quanto tempo recebo retorno depois de enviar a triagem?",
    answer: COMMERCIAL_TERMS.minimumQueueText,
  },
  {
    question: "O orçamento pré-aprovado inclui peças?",
    answer: `Não. O valor mínimo de ${COMMERCIAL_TERMS.preApprovedBudget.minLabel} não inclui peças, componentes, materiais ou itens adicionais — esses itens são informados separadamente e só seguem mediante aprovação.`,
  },
  {
    question: "E se eu desistir depois do diagnóstico?",
    answer: COMMERCIAL_TERMS.cancellationText,
  },
  {
    question: "Preciso refazer a triagem se eu fechar o WhatsApp?",
    answer:
      "Não. O atendimento já está registrado no nosso canal. Basta voltar à conversa no WhatsApp; refazer a triagem só duplica o chamado.",
  },
  {
    question: "Como acompanho o andamento do serviço?",
    answer:
      "Pela página de status da ordem de serviço, usando o número de protocolo, após autorizar a consulta.",
  },
];
