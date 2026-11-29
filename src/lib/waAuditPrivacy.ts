/** Destino categórico para auditoria privada; nunca número, texto, query ou hash. */
export function sanitizeWaAuditHref(href?: string | null): string | null {
  if (!href) return null;
  try {
    const url = new URL(href);
    if (url.protocol === "tel:") return "tel:";
    if (url.protocol === "whatsapp:") return "whatsapp:";
    if (url.protocol === "https:" && !url.username && !url.password && !url.port) {
      if (url.hostname === "wa.me") return "https://wa.me/";
      if (url.hostname === "api.whatsapp.com") return "https://api.whatsapp.com/";
    }
  } catch {
    // Destino não reconhecido: não registrar link arbitrário.
  }
  return null;
}
