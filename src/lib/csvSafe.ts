/**
 * Célula CSV segura: sempre entre aspas e com prefixo `'` para valores
 * que começam com caractere de fórmula (=, +, -, @, tab, CR), evitando
 * injeção de fórmulas ao abrir o arquivo em planilhas.
 */
export function csvSafeCell(value: unknown): string {
  if (value === null || value === undefined) return '""';
  const raw = typeof value === "object" ? JSON.stringify(value) : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}
