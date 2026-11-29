// @vitest-environment node
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";
import { EARLY_TRIAGE_CLICK_SCRIPT } from "./earlyClick";

function setup(search = "?triage=1", stored: string | null = null) {
  let capture: ((event: unknown) => void) | undefined;
  const document = {
    addEventListener: vi.fn((_name: string, listener: (event: unknown) => void) => { capture = listener; }),
    removeEventListener: vi.fn(() => { capture = undefined; }),
  };
  const window = {
    location: { search, pathname: "/servicos/troca-de-tela-tv-curitiba" },
    localStorage: { getItem: vi.fn(() => stored) },
    __PDT_TRIAGE_BOOTSTRAP__: undefined as undefined | { take: () => unknown },
  };
  runInNewContext(EARLY_TRIAGE_CLICK_SCRIPT, { document, window, URLSearchParams });
  function fire(overrides: Record<string, unknown> = {}, eventOverrides: Record<string, unknown> = {}) {
    const button = {
      form: null,
      disabled: false,
      getAttribute: () => null,
      closest: () => null,
      ...overrides,
    };
    const event = {
      isTrusted: true,
      defaultPrevented: false,
      target: { closest: () => button },
      preventDefault: vi.fn(),
      stopImmediatePropagation: vi.fn(),
      ...eventOverrides,
    };
    capture?.(event);
    return { button, event };
  }
  return { window, document, fire };
}

describe("early triage click capture", () => {
  it("delivers only the latest explicit click, once, with its original route", () => {
    const { window, document, fire } = setup();
    fire();
    const { button, event } = fire();
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(event.stopImmediatePropagation).toHaveBeenCalledOnce();
    const bootstrap = window.__PDT_TRIAGE_BOOTSTRAP__!;
    expect(bootstrap.take()).toEqual({ button, pathname: window.location.pathname });
    expect(bootstrap.take()).toBeUndefined();
    expect(window.__PDT_TRIAGE_BOOTSTRAP__).toBeUndefined();
    expect(document.removeEventListener).toHaveBeenCalledWith("click", expect.any(Function), true);
    expect(fire().event.preventDefault).not.toHaveBeenCalled();
  });

  it("does not intercept an unmarked element, form, disabled button, anchor or artificial click", () => {
    const { window, fire } = setup();
    for (const result of [
      fire({}, { target: { closest: () => null } }),
      fire({ form: {} }),
      fire({ disabled: true }),
      fire({ getAttribute: () => "true" }),
      fire({ closest: () => ({}) }),
      fire({}, { isTrusted: false }),
      fire({}, { defaultPrevented: true }),
    ]) expect(result.event.preventDefault).not.toHaveBeenCalled();
    expect(window.__PDT_TRIAGE_BOOTSTRAP__!.take()).toBeUndefined();
  });

  it("honors the query override before storage and storage before the build flag", () => {
    const off = setup("?triage=0", "1");
    expect(off.fire().event.preventDefault).not.toHaveBeenCalled();
    const storedOff = setup("", "0");
    expect(storedOff.fire().event.preventDefault).not.toHaveBeenCalled();
    const on = setup("?triage=1", "0");
    expect(on.fire().event.preventDefault).toHaveBeenCalledOnce();
  });
});
