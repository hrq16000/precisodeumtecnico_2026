// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { resolveClientOutputDir } from "./build-output";

const roots: string[] = [];
const project = process.cwd();
function fixture(output: string) {
  const root = mkdtempSync(resolve(tmpdir(), "build-output-"));
  roots.push(root);
  const client = resolve(root, output);
  mkdirSync(client, { recursive: true });
  return { root, client };
}
function run(script: string, root: string) {
  return spawnSync("bun", [resolve(project, "scripts", script)], { cwd: root, encoding: "utf8" });
}
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("client build output contract", () => {
  it("prefers current dist/client over stale Nitro artifacts", () => {
    const { root, client } = fixture("dist/client");
    mkdirSync(resolve(root, ".vercel/output/static"), { recursive: true });
    mkdirSync(resolve(root, ".output/public"), { recursive: true });
    expect(resolveClientOutputDir(root)).toBe(client);
  });

  it.each([".vercel/output/static", ".output/public", ".output/client"])("supports framework output %s", (output) => {
    const { root, client } = fixture(output);
    expect(resolveClientOutputDir(root)).toBe(client);
  });

  it("never treats source public assets as a completed build", () => {
    const { root } = fixture("public");
    expect(() => resolveClientOutputDir(root)).toThrow("Arquivos de produção ausentes");
    expect(run("check-no-debug.ts", root).status).toBe(1);
  });

  it.each(["dist/client", ".vercel/output/static", ".output/public"])("writes and verifies sitemap integrity in %s", (output) => {
    const { root, client } = fixture(output);
    writeFileSync(resolve(client, "sitemap.xml"), "<sitemapindex><sitemap><loc>https://precisodeumtecnico.com/sitemap-main.xml</loc></sitemap></sitemapindex>");
    writeFileSync(resolve(client, "sitemap-main.xml"), "<urlset><url><loc>https://precisodeumtecnico.com/</loc></url></urlset>");
    const generated = run("build-sitemap-manifest.ts", root);
    expect(generated.stderr).toBe("");
    expect(generated.status).toBe(0);
    const manifest = JSON.parse(readFileSync(resolve(client, "sitemaps.manifest.json"), "utf8"));
    expect(manifest.count).toBe(2);
    expect(run("check-sitemap-presence.ts", root).status).toBe(0);
    writeFileSync(resolve(client, "sitemap-main.xml"), "corrupted");
    expect(run("check-sitemap-presence.ts", root).status).toBe(1);
    rmSync(resolve(client, "sitemap-main.xml"));
    expect(run("check-sitemap-presence.ts", root).status).toBe(1);
  });

  it.each(["dist/client", ".vercel/output/static"])("scans current bundles and rejects forbidden debug payloads in %s", (output) => {
    const { root, client } = fixture(output);
    writeFileSync(resolve(client, "bundle.js"), "console.log('production');");
    expect(run("check-no-debug.ts", root).status).toBe(0);
    writeFileSync(resolve(client, "bundle.js"), "console.log('Ver payload');");
    expect(run("check-no-debug.ts", root).status).toBe(1);
  });
});