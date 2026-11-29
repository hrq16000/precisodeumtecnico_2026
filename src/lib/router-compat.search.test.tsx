// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { useSearchParams } from "./router-compat";

function SearchControl() {
  const [params, setParams] = useSearchParams();
  return (
    <>
      <output>{params.get("q")}</output>
      <button onClick={() => setParams(next => {
        next.set("q", "wifi batel");
        return next;
      }, { replace: true })}>Pesquisar</button>
      <button onClick={() => setParams(next => {
        next.delete("q");
        return next;
      }, { replace: true })}>Limpar</button>
    </>
  );
}

describe("router-compat: atualização de query", () => {
  it("preserva flags, parâmetros e hash sem serializar valores com aspas extras", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const rootRoute = createRootRoute({ component: Outlet });
    const searchRoute = createRoute({ getParentRoute: () => rootRoute, path: "/busca", component: SearchControl });
    const router = createRouter({
      routeTree: rootRoute.addChildren([searchRoute]),
      history: createMemoryHistory({ initialEntries: ["/busca?triage=0&debug=false&source=origem#busca-sugestoes"] }),
    });
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      await router.load();
      await act(async () => root.render(<RouterProvider router={router} />));
      await act(async () => container.querySelectorAll("button")[0].click());
      const assertParams = (query: string | null) => {
        const location = router.state.location;
        const params = new URLSearchParams(location.searchStr);
        expect(params.get("triage")).toBe("0");
        expect(params.get("debug")).toBe("false");
        expect(params.get("source")).toBe("origem");
        expect(params.get("q")).toBe(query);
        expect(location.hash).toBe("busca-sugestoes");
      };
      await vi.waitFor(() => assertParams("wifi batel"));
      await act(async () => container.querySelectorAll("button")[1].click());
      await vi.waitFor(() => assertParams(null));
      expect(container.querySelector("output")?.textContent).toBe("");
    } finally {
      await act(async () => root.unmount());
      container.remove();
      vi.unstubAllGlobals();
    }
  });
});
