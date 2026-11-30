/** Limites práticos de SERP (Google trunca acima disso). */
const TITLE_MAX = 65;
const DESC_MAX = 160;

/** Corta na última palavra inteira antes do limite, sem cortar no meio. */
function clampAtWord(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max - 1);
  const cut = slice.lastIndexOf(" ");
  return `${(cut > max * 0.6 ? slice.slice(0, cut) : slice).replace(/[\s,;:·—-]+$/, "")}…`;
}

export function clampTitle(title: string): string {
  return clampAtWord(title, TITLE_MAX);
}

/** Prefere terminar em fim de frase; se não houver, corta na palavra. */
export function clampDescription(description: string): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= DESC_MAX) return clean;
  const head = clean.slice(0, DESC_MAX);
  const stop = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "));
  if (stop > DESC_MAX * 0.6) return head.slice(0, stop + 1).trim();
  return clampAtWord(clean, DESC_MAX);
}

/** Mesmo texto para SSR nativo e SEOHead legado. */
export function resolveSeoText(title: string, description: string) {
  const withBrand =
    title.includes("Preciso de Um Técnico") ? title : `${title} | Preciso de Um Técnico`;
  return {
    fullTitle: withBrand.length <= TITLE_MAX ? withBrand : clampTitle(title),
    metaDescription: clampDescription(description),
  };
}
