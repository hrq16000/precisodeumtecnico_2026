import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

// Lovable publishes dist/client; Vercel Build Output API publishes .vercel/output/static;
// standalone Nitro builds may use .output/public or .output/client.
export function resolveClientOutputDir(root = process.cwd()): string {
  const candidates = ["dist/client", ".vercel/output/static", ".output/public", ".output/client"];
  for (const candidate of candidates) {
    const path = resolve(root, candidate);
    if (existsSync(path) && statSync(path).isDirectory()) return path;
  }
  throw new Error(`Arquivos de produção ausentes: ${candidates.join(", ")}. Execute o build antes dos gates.`);
}