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


/** Resolve somente links reais que seguem diretamente ao destino, sem abrir triagem. */
export function resolveDirectWaAudit(anchor: HTMLAnchorElement | null, triageEnabled: boolean) {
  if (!anchor || (triageEnabled && !anchor.dataset.waKeep)) return null;
  const href = sanitizeWaAuditHref(anchor.getAttribute("href"));
  if (!href) return null;
  return {
    source: anchor.dataset.waSource || anchor.dataset.triageSource || "cta-intercept",
    href,
    kind: href === "tel:" ? "tel" as const : "whatsapp" as const,
    category: anchor.dataset.triageCategory ?? null,
    bypass: true as const,
  };
}
