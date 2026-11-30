import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({
  init: vi.fn(),
  browserTracingIntegration: vi.fn(() => ({})),
  captureException: vi.fn(),
  setTags: vi.fn(),
  addBreadcrumb: vi.fn(),
}));
vi.mock("@sentry/react", () => sdk);

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
});
afterEach(() => vi.unstubAllEnvs());

describe("Sentry opcional e carregado sob demanda", () => {
  it("é inerte sem DSN, inclusive para capturas de erro", async () => {
    vi.stubEnv("VITE_SENTRY_DSN", "");
    const sentry = await import("./sentry");
    sentry.initSentry();
    sentry.captureHandledError(new Error("synthetic"));
    sentry.captureTriageQualification({ category: "tv", urgency: "72h" });
    await vi.dynamicImportSettled();
    expect(sdk.init).not.toHaveBeenCalled();
    expect(sdk.captureException).not.toHaveBeenCalled();
    expect(sdk.setTags).not.toHaveBeenCalled();
  });

  it("inicializa uma vez, preserva captura inicial e filtra qualificação", async () => {
    vi.stubEnv("VITE_SENTRY_DSN", "https://public@example.invalid/1");
    const sentry = await import("./sentry");
    const early = new Error("synthetic early");
    sentry.initSentry();
    sentry.initSentry();
    sentry.captureHandledError(early, { source: "window.error" });
    sentry.captureTriageQualification({
      category: "tv",
      urgency: "72h",
      route: "texto livre descartado",
    });
    await vi.dynamicImportSettled();
    expect(sdk.init).toHaveBeenCalledTimes(1);
    expect(sdk.captureException).toHaveBeenCalledWith(early, { extra: { source: "window.error" } });
    expect(sdk.setTags).toHaveBeenCalledWith({
      triage_category: "tv", triage_urgency: "72h", triage_route: "unknown",
    });
    expect(sdk.addBreadcrumb).toHaveBeenCalledWith(expect.objectContaining({
      data: { category: "tv", urgency: "72h", route: undefined },
    }));
    const late = new Error("synthetic late");
    sentry.captureHandledError(late);
    expect(sdk.captureException).toHaveBeenCalledWith(late, undefined);
    const config = sdk.init.mock.calls[0]?.[0] as {
      sendDefaultPii: boolean;
      beforeSend(event: Record<string, unknown>): Record<string, unknown>;
      beforeBreadcrumb(breadcrumb: Record<string, unknown>): unknown;
    };
    expect(config.sendDefaultPii).toBe(false);
    const event = config.beforeSend({
      message: "ChunkLoadError",
      request: { url: "https://example.invalid/rota?private=1" },
      user: { email: "synthetic@example.invalid", ip_address: "192.0.2.1", username: "synthetic" },
    });
    expect(event.request).toEqual({ url: "https://example.invalid/rota" });
    expect(event.user).toEqual({});
    expect(event.tags).toMatchObject({ failure_kind: "chunk_or_hydration" });
    expect(config.beforeBreadcrumb({ category: "console", level: "log" })).toBeNull();
  });

  it("não quebra a navegação se o SDK falhar e permite nova inicialização", async () => {
    vi.stubEnv("VITE_SENTRY_DSN", "https://public@example.invalid/1");
    sdk.init.mockImplementationOnce(() => { throw new Error("synthetic init failure"); });
    const sentry = await import("./sentry");
    sentry.initSentry();
    sentry.captureHandledError(new Error("synthetic dropped"));
    await vi.dynamicImportSettled();
    expect(sdk.captureException).not.toHaveBeenCalled();
    sentry.initSentry();
    sentry.captureHandledError(new Error("synthetic recovered"));
    await vi.dynamicImportSettled();
    expect(sdk.init).toHaveBeenCalledTimes(2);
    expect(sdk.captureException).toHaveBeenCalledTimes(1);
  });

  it("limita eventos pendentes durante o carregamento do SDK", async () => {
    vi.stubEnv("VITE_SENTRY_DSN", "https://public@example.invalid/1");
    const sentry = await import("./sentry");
    sentry.initSentry();
    for (let i = 0; i < 25; i++) sentry.captureHandledError(new Error("synthetic " + i));
    await vi.dynamicImportSettled();
    expect(sdk.captureException).toHaveBeenCalledTimes(20);
  });
});
