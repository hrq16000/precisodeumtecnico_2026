// @vitest-environment jsdom
import { act } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { useHydrated } from "./useHydrated";

function Control() {
  const ready = useHydrated();
  return <input aria-label="Busca" disabled={!ready} />;
}

describe("useHydrated", () => {
  it("protege controles SSR e libera o mesmo elemento após hidratar sem divergência", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Control />);
    document.body.appendChild(container);
    const input = container.querySelector("input")!;
    expect(input.disabled).toBe(true);
    const errors: unknown[] = [];
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(container, <Control />, { onRecoverableError: error => errors.push(error) });
      });
      expect(container.querySelector("input")).toBe(input);
      expect(input.disabled).toBe(false);
      expect(errors).toEqual([]);
    } finally {
      if (root) await act(async () => root!.unmount());
      container.remove();
      vi.unstubAllGlobals();
    }
  });
});
