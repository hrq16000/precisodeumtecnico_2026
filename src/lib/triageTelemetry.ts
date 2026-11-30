/**
 * Contrato de telemetria da triagem: nunca serializar respostas livres.
 * IDs de catálogo são os únicos valores permitidos nas tags de qualificação.
 */
import type { EquipmentId, UrgencyId, ServiceRoute } from "@/data/triage/config";

const EQUIPMENT_IDS = ["pc_notebook", "tv", "celular_tablet", "surface", "som_audio", "videogame", "outro"] as const satisfies readonly EquipmentId[];
const URGENCY_IDS = ["72h", "week", "no_rush"] as const satisfies readonly UrgencyId[];
const ROUTES = ["remoto", "visita", "coleta"] as const satisfies readonly ServiceRoute[];

function enumValue<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return typeof value === "string" && allowed.includes(value as T) ? value as T : undefined;
}

export function triageTelemetryToken(value: unknown): string | undefined {
  return typeof value === "string" && /^[a-zA-Z0-9_.:-]{1,160}$/.test(value)
    ? value : undefined;
}

export function triageTelemetryPath(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const path = value.split(/[?#]/, 1)[0];
  return path.length <= 400 && /^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(path)
    ? path : undefined;
}

export function triageQualificationTags(input: { category?: unknown; urgency?: unknown; route?: unknown }) {
  return {
    category: enumValue(input.category, EQUIPMENT_IDS),
    urgency: enumValue(input.urgency, URGENCY_IDS),
    route: enumValue(input.route, ROUTES),
  };
}
