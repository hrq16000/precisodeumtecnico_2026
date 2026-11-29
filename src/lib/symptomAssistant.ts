// Contrato compartilhado (cliente + servidor) do assistente de sintomas.
import { z } from "zod";

export const ASSISTANT_EQUIPMENTS = ["pc_notebook", "tv", "celular_tablet", "surface", "som_audio", "videogame", "outro"] as const;
export const ASSISTANT_ROUTES = ["remoto", "visita", "coleta"] as const;
export const ASSISTANT_CATEGORIES = [
  "lentidao_desempenho", "nao_liga", "tela_imagem", "virus_seguranca", "internet_wifi",
  "audio", "superaquecimento", "dano_fisico_liquido", "software_sistema", "dados_backup", "montagem_upgrade", "outro",
] as const;

export const CATEGORY_LABEL: Record<(typeof ASSISTANT_CATEGORIES)[number], string> = {
  lentidao_desempenho: "Lentidão / desempenho",
  nao_liga: "Não liga / energia",
  tela_imagem: "Tela / imagem",
  virus_seguranca: "Vírus / segurança",
  internet_wifi: "Internet / Wi-Fi",
  audio: "Áudio / som",
  superaquecimento: "Superaquecimento",
  dano_fisico_liquido: "Dano físico / líquido",
  software_sistema: "Sistema / programas",
  dados_backup: "Dados / backup",
  montagem_upgrade: "Montagem / upgrade",
  outro: "Outro",
};

export const assistantInputSchema = z.object({
  description: z.string().trim().min(10, "Descreva com pelo menos 10 caracteres.").max(1000),
});

export const assistantResultSchema = z.object({
  equipment: z.enum(ASSISTANT_EQUIPMENTS),
  category: z.enum(ASSISTANT_CATEGORIES),
  route: z.enum(ASSISTANT_ROUTES),
  service: z.string().min(1).max(120),
  summary: z.string().min(1).max(400),
  next_step: z.string().min(1).max(400),
  preparations: z.array(z.string().min(1).max(200)).min(1).max(6),
  safety_warning: z.string().max(300),
});
export type AssistantResult = z.infer<typeof assistantResultSchema>;

/** Preço vem só das regras oficiais, nunca do modelo. */
export function priceNoteForRoute(route: AssistantResult["route"]): string {
  if (route === "visita") return "Visita técnica com diagnóstico: R$ 99,99 (abatido se aprovar o serviço).";
  if (route === "coleta") return "Coleta para laboratório: valor mínimo a partir de R$ 299,99.";
  return "Atendimento remoto: o valor é informado antes de começar.";
}
