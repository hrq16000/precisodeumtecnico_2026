import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  trackEvent,
  trackTermsOpen,
  trackTermsAccept,
  trackTermsFullPageClick,
  getStoredTermsAcceptance,
  setStoredTermsAcceptance,
} from "./analytics";

describe("analytics", () => {
  beforeEach(() => {
    window.dataLayer = [];
    delete window.gtag;
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it("creates dataLayer if missing and pushes events", () => {
    delete (window as unknown as { dataLayer?: unknown }).dataLayer;
    trackEvent("custom_event", { foo: "bar" });
    expect(Array.isArray(window.dataLayer)).toBe(true);
    expect(window.dataLayer![0]).toMatchObject({ event: "custom_event", foo: "bar" });
  });

  it("descarta coordenadas cruas antes do dataLayer e do GA4", () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    trackEvent("location_flow", {
      action: "resolve",
      latitude: -25.4284,
      longitude: -49.2733,
      lat: -25.4284,
      lng: -49.2733,
      accuracy: 8,
      accuracy_bucket: "precise",
      has_city: true,
      has_coords: true,
    });

    const event = window.dataLayer![0] as Record<string, unknown>;
    expect(event).toMatchObject({
      event: "location_flow",
      action: "resolve",
      accuracy_bucket: "precise",
      has_city: true,
      has_coords: true,
    });
    for (const key of ["latitude", "longitude", "lat", "lng", "accuracy"]) {
      expect(event).not.toHaveProperty(key);
    }

    expect(gtag).toHaveBeenCalledTimes(1);
    const payload = gtag.mock.calls[0][2] as Record<string, unknown>;
    expect(payload).toMatchObject({ accuracy_bucket: "precise", has_coords: true });
    for (const key of ["latitude", "longitude", "lat", "lng", "accuracy"]) {
      expect(payload).not.toHaveProperty(key);
    }
    delete window.gtag;
  });

  it("pushes terms-specific events with source", () => {
    trackTermsOpen("hero");
    trackTermsAccept("contact_form");
    trackTermsFullPageClick("quiz");
    const events = (window.dataLayer ?? []) as Array<Record<string, unknown>>;
    expect(events.map((e) => e.event)).toEqual([
      "terms_open",
      "terms_accept",
      "terms_full_page_click",
    ]);
    expect(events[0].source).toBe("hero");
  });

  it("persists and reads terms acceptance in sessionStorage", () => {
    expect(getStoredTermsAcceptance()).toBe(false);
    setStoredTermsAcceptance(true);
    expect(getStoredTermsAcceptance()).toBe(true);
    expect(window.sessionStorage.getItem("pdt_terms_accepted_v1")).toBe("1");
    setStoredTermsAcceptance(false);
    expect(getStoredTermsAcceptance()).toBe(false);
  });
});
