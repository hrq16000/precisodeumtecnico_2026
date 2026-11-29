/** Serializa dados estruturados para o conteúdo raw-text de um script JSON-LD.
 * Escapa "<" para impedir que qualquer valor feche a tag <script>.
 * JSON.parse recupera exatamente o conteúdo original.
 */
export function serializeJsonLd(schema: object): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
