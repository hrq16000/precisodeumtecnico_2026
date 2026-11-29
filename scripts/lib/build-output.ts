import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

// Lovable publishes dist/client; standalone Nitro builds may use .output/public.
export function resolveClientOutputDir(root = process.cwd()): string {
  const candidates = ["dist/client", ".output/public", ".output/client"];
  for (const candidate of candidates) {
    const path = resolve(root, candidate);
    if (existsSync(path) && statSync(path).isDirectory()) return path;
  }
  throw new Error(`Arquivos de produção ausentes: ${candidates.join(", ")}. Execute o build antes dos gates.`);
}