import { describe, expect, it } from "vitest";
import { computeAttribution, primeWaAttribution, getSessionAttribution, __resetWaAttributionForTests } from "./waAttribution";
import { afterEach } from "vitest";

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


describe("primeira origem do visitante", () => {
  afterEach(() => {
    sessionStorage.clear();
    __resetWaAttributionForTests();
    window.history.replaceState(null, "", "/");
  });
  it("gclid isolado identifica canal pago sem guardar o identificador", () => {
    const a = computeAttribution("?gclid=PRIVATE_FIXTURE", "", host);
    expect(a.channel).toBe("pago");
    expect(JSON.stringify(a)).not.toContain("PRIVATE_FIXTURE");
  });
  it("captura campanha antes da navegação SPA, sem storage até o clique", () => {
    window.history.replaceState(null, "", "/?utm_source=google&utm_medium=cpc&utm_campaign=assist_br&gclid=PRIVATE_FIXTURE");
    primeWaAttribution();
    expect(sessionStorage.getItem("wa_attr_v1")).toBeNull();
    window.history.replaceState(null, "", "/servicos");
    expect(getSessionAttribution()).toMatchObject({ channel: "pago", utm_source: "google", utm_campaign: "assist_br" });
    expect(sessionStorage.getItem("wa_attr_v1")).not.toContain("PRIVATE_FIXTURE");
  });
});
