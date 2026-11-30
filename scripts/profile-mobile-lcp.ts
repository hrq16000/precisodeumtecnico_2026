import { chromium } from "@playwright/test";

// Diagnostic, not a substitute for the Lighthouse simulated metrics.
// Only public localhost preview, two routes, no interaction or customer data.
const base = new URL(process.env.PROFILE_BASE_URL ?? "http://localhost:4173");
if (!["localhost", "127.0.0.1"].includes(base.hostname) || base.protocol !== "http:") {
  throw new Error("Mobile LCP diagnostic accepts only the local HTTP preview.");
}
const paths = ["/assistencia-tecnica-curitiba", "/servicos/reparo-smart-tv-curitiba"];
// DevTools mobile throttle aligned to Lighthouse mobile RTT/throughput (not Lantern simulation).
const network = { latency: 150, downloadThroughput: 1_474_560 / 8, uploadThroughput: 675_000 / 8 };
const viewport = { width: 412, height: 823, deviceScaleFactor: 1.75 };
const observationWindowMs = 6_000;
const browser = await chromium.launch({ headless: true });
let failures = 0;
try {
  for (const path of paths) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: viewport.deviceScaleFactor,
      isMobile: true,
      hasTouch: true,
    });
    try {
      // Do not make third-party requests, submit data, or interact with consent.
      await context.route("**/*", (route) => {
        const url = new URL(route.request().url());
        return url.origin === base.origin ? route.continue() : route.abort();
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Network.emulateNetworkConditions", { offline: false, ...network });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        type Lcp = PerformanceEntry & {
          element?: Element;
          renderTime?: number;
          loadTime?: number;
          size?: number;
          url?: string;
        };
        const win = window as Window & { __pdtLocalLcp?: unknown[] };
        win.__pdtLocalLcp = [];
        if (!PerformanceObserver.supportedEntryTypes.includes("largest-contentful-paint")) return;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Lcp[]) {
            const el = entry.element;
            const url = entry.url ? new URL(entry.url, location.href) : null;
            win.__pdtLocalLcp!.push({
              time: Math.round(entry.startTime),
              renderTime: Math.round(entry.renderTime ?? 0),
              loadTime: Math.round(entry.loadTime ?? 0),
              size: entry.size ?? 0,
              tag: el?.tagName ?? null,
              classes: el ? Array.from(el.classList).slice(0, 8) : [],
              parentTag: el?.parentElement?.tagName ?? null,
              parentClasses: el?.parentElement ? Array.from(el.parentElement.classList).slice(0, 6) : [],
              insideMain: !!el?.closest("main"),
              // No textContent, HTML, query strings, IDs or private details.
              resource: url?.origin === location.origin ? url.pathname : null,
            });
          }
        }).observe({ type: "largest-contentful-paint", buffered: true });
      });
      const response = await page.goto(new URL(path, base).href, {
        waitUntil: "domcontentloaded", timeout: 30_000,
      });
      if (!response?.ok()) throw new Error("Preview returned non-success status.");
      // Observe a fixed window from navigation completion. The previous
      // 2.5s-after-first-LCP window could stop before a later, larger candidate.
      // No clicks or scroll: keep the browser eligible for final LCP entries.
      await page.waitForTimeout(observationWindowMs);
      const report = await page.evaluate((windowMs: number) => {
        const lcp = (window as Window & { __pdtLocalLcp?: unknown[] }).__pdtLocalLcp ?? [];
        const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
        const resources = (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
          .filter((entry) => new URL(entry.name).origin === location.origin)
          .sort((a, b) => b.transferSize - a.transferSize)
          .slice(0, 12)
          .map((entry) => ({
            file: new URL(entry.name).pathname,
            type: entry.initiatorType,
            transferBytes: entry.transferSize,
            start: Math.round(entry.startTime),
            end: Math.round(entry.responseEnd),
          }));
        return {
          lcp,
          observationWindowMs: windowMs,
          viewport: { width: window.innerWidth, height: window.innerHeight },
          fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0),
          ttfb: Math.round(navigation?.responseStart ?? 0),
          documentBytes: navigation?.transferSize ?? 0,
          resources,
        };
      }, observationWindowMs);
      if (!report.lcp.length) throw new Error("No LCP entries observed in fixed window");
      console.log("[pdt-mobile-profile] " + JSON.stringify({ path, network, cpuRate: 4, ...report }));
    } catch (error) {
      failures += 1;
      console.warn("[pdt-mobile-profile] " + JSON.stringify({ path, error: error instanceof Error ? error.name : "unknown" }));
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
if (failures) process.exitCode = 1;
