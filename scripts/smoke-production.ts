/**
 * Verificação de produção (sem navegador): rotas, CTAs principais e arquivos de SEO.
 * Roda de hora em hora no GitHub Actions; assim cada publicação é checada em até 1h.
 *
 * Uso: bun scripts/smoke-production.ts [--base https://precisodeumtecnico.com]
 * Sai com código 1 se algo falhar. Relatório em dist/smoke-production.json.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const i = process.argv.indexOf("--base");
const BASE = (i >= 0 ? process.argv[i + 1] : "https://precisodeumtecnico.com").replace(/\/$/, "");

type Check = { route: string; requireCta?: string[]; requireText?: string[] };

const ROUTES: Check[] = [
  { route: "/", requireCta: ["hero", "header", "float"] },
  { route: "/servicos" },
  { route: "/precos", requireText: ["99,99"] },
  { route: "/regioes" },
  { route: "/regioes/curitiba" },
  { route: "/regioes/curitiba/mossungue" },
  { route: "/regioes/sao-jose-dos-pinhais/aguas-belas" },
  { route: "/assistencia-tecnica-curitiba" },
  { route: "/abrir-os" },
  { route: "/status-os" },
  { route: "/assistente-de-sintomas", requireText: ["Analisar sintomas"] },
  { route: "/garantia-e-cobertura" },
];

const failures: string[] = [];
const report: Record<string, unknown>[] = [];

async function get(path: string) {
  const t = Date.now();
  const res = await fetch(BASE + path, { redirect: "follow", headers: { "user-agent": "pdt-smoke/1.0" } });
  return { res, body: await res.text(), ms: Date.now() - t };
}

for (const c of ROUTES) {
  const problems: string[] = [];
  try {
    const { res, body, ms } = await get(c.route);
    if (res.status !== 200) problems.push(`HTTP ${res.status}`);
    if (!/<h1[\s>]/i.test(body)) problems.push("sem H1");
    if (/<meta[^>]+name="robots"[^>]+noindex/i.test(body)) problems.push("noindex");
    for (const src of c.requireCta ?? [])
      if (!body.includes(`data-wa-source="${src}"`)) problems.push(`CTA ausente: ${src}`);
    for (const t of c.requireText ?? []) if (!body.includes(t)) problems.push(`texto ausente: ${t}`);
    if (ms > 8000) problems.push(`lento (${ms}ms)`);
    report.push({ route: c.route, status: res.status, ms, problems });
  } catch (e) {
    problems.push(`erro de rede: ${(e as Error).message}`);
    report.push({ route: c.route, problems });
  }
  if (problems.length) failures.push(`${c.route}: ${problems.join(", ")}`);
}

// 404 real
try {
  const { res } = await get("/rota-inexistente-smoke-xyz");
  if (res.status !== 404) failures.push(`rota inválida retornou ${res.status} (esperado 404)`);
} catch (e) {
  failures.push(`404: ${(e as Error).message}`);
}

// robots + sitemap
try {
  const r = await get("/robots.txt");
  if (r.res.status !== 200 || !/Sitemap:\s*https?:\/\//.test(r.body)) failures.push("robots.txt inválido");
  if (/^Disallow:\s*\/\s*$/m.test(r.body.split("User-agent: *")[1] ?? "")) failures.push("robots.txt bloqueia o site");
  const s = await get("/sitemap.xml");
  if (s.res.status !== 200 || !/<sitemapindex|<urlset/.test(s.body)) failures.push("sitemap.xml inválido");
} catch (e) {
  failures.push(`seo files: ${(e as Error).message}`);
}

mkdirSync("dist", { recursive: true });
writeFileSync("dist/smoke-production.json", JSON.stringify({ base: BASE, at: new Date().toISOString(), report, failures }, null, 2));
console.log(`[smoke-production] ${BASE} — ${ROUTES.length} rotas verificadas`);
if (failures.length) {
  console.error("✗ Falhas:\n" + failures.map((f) => "  - " + f).join("\n"));
  process.exit(1);
}
console.log("✓ Tudo OK");
