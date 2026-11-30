import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const config = require("../lighthouserc.mobile.cjs") as {
  ci: { collect: { url: string[]; settings: { formFactor: string } }; assert: { assertions: Record<string, [string, { maxNumericValue: number }]> } };
};

describe("Home mobile publication gate", () => {
  it("covers the Home in addition to the seven R1 pages", () => {
    expect(config.ci.collect.url).toContain("http://localhost:4173/");
    expect(config.ci.collect.url).toHaveLength(8);
    expect(config.ci.collect.settings.formFactor).toBe("mobile");
  });
  it("retains the existing LCP and JavaScript budgets", () => {
    expect(config.ci.assert.assertions["largest-contentful-paint"]?.[1].maxNumericValue).toBe(2500);
    expect(config.ci.assert.assertions["resource-summary:script:size"]?.[1].maxNumericValue).toBe(358400);
  });
});