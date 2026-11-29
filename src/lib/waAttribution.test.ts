import { describe, expect, it } from "vitest";
import { computeAttribution } from "./waAttribution";

const host = "precisodeumtecnico.com";
describe("computeAttribution", () => {
  it("Google sem UTM = orgânico", () => {
    expect(computeAttribution("", "https://www.google.com/", host).channel).toBe("organico");
  });
  it("utm_medium=cpc = pago", () => {
    const a = computeAttribution("?utm_source=google&utm_medium=cpc&utm_campaign=tv", "", host);
    expect(a).toMatchObject({ channel: "pago", utm_source: "google", utm_campaign: "tv" });
  });
  it("Instagram = social", () => {
    expect(computeAttribution("", "https://l.instagram.com/", host).channel).toBe("social");
  });
  it("sem referência = direto", () => {
    expect(computeAttribution("", "", host).channel).toBe("direto");
  });
  it("navegação interna = direto", () => {
    expect(computeAttribution("", "https://www.precisodeumtecnico.com/x", host).channel).toBe("direto");
  });
});
