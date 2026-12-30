import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode, ComponentProps } from "react";
import { SmartLocationPrompt } from "./SmartLocationPrompt";
import {
  FULL_LOCATION_KEY,
  OPEN_SMART_LOCATION_EVENT,
  readFullLocation,
} from "@/lib/locationStorage";

vi.mock("@/lib/router-compat", () => ({
  useLocation: () => ({ pathname: "/" }),
}));
vi.mock("@/lib/locationTelemetry", () => ({
  trackLocationEvent: vi.fn(),
  accuracyBucket: () => "high",
}));
vi.mock("@/components/ui/dialog", () => ({
  Dialog: ({ open, children }: { open: boolean; children: ReactNode }) =>
    open ? <div role="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  DialogHeader: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  DialogTitle: ({ children }: { children: ReactNode }) => <h2>{children}</h2>,
  DialogDescription: ({ children }: { children: ReactNode }) => (
    <p>{children}</p>
  ),
  DialogFooter: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
}));
vi.mock("@/components/ui/button", () => ({
  Button: ({
    variant: _variant,
    size: _size,
    ...props
  }: ComponentProps<"button"> & { variant?: string; size?: string }) => (
    <button {...props} />
  ),
}));
vi.mock("@/components/ui/input", () => ({
  Input: (props: ComponentProps<"input">) => <input {...props} />,
}));

describe("SmartLocationPrompt — latência e escolha explícita", () => {
  let resolve!: (response: Response) => void;
  let gps!: PositionCallback;
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(
      FULL_LOCATION_KEY,
      JSON.stringify({ city: "Curitiba", uf: "PR", source: "manual" }),
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(
        () =>
          new Promise<Response>((r) => {
            resolve = r;
          }),
      ),
    );
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        getCurrentPosition: vi.fn((callback: PositionCallback) => {
          gps = callback;
        }),
      },
    });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "geolocation");
    localStorage.clear();
  });
  function open() {
    expect(screen.queryByRole("dialog")).toBeNull();
    act(() => window.dispatchEvent(new Event(OPEN_SMART_LOCATION_EVENT)));
  }
  async function start() {
    fireEvent.click(screen.getByTestId("smart-location-gps"));
    await act(async () => {
      gps({
        coords: { latitude: -25.43723, longitude: -49.29167, accuracy: 20 },
      } as GeolocationPosition);
    });
    expect(fetch).toHaveBeenCalledTimes(1);
  }
  async function reply() {
    await act(async () => {
      resolve(
        new Response(
          JSON.stringify({
            address: {
              city: "Curitiba",
              state_code: "PR",
              country_code: "br",
              road: "Inferred address",
            },
          }),
        ),
      );
    });
  }
  it("manual save wins even if a cancelled provider responds afterward", async () => {
    render(<SmartLocationPrompt />);
    open();
    await start();
    fireEvent.change(screen.getByTestId("smart-location-city"), {
      target: { value: "Pinhais" },
    });
    fireEvent.change(screen.getByPlaceholderText("UF"), {
      target: { value: "PR" },
    });
    fireEvent.change(screen.getByTestId("smart-location-street"), {
      target: { value: "Rua manual" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));
    await reply();
    expect(readFullLocation()).toMatchObject({
      city: "Pinhais",
      uf: "PR",
      street: "Rua manual",
      source: "manual",
    });
    expect(localStorage.getItem(FULL_LOCATION_KEY)).not.toContain("latitude");
  });
  it("closing the dialog invalidates pending GPS and preserves the previous choice", async () => {
    render(<SmartLocationPrompt />);
    open();
    await start();
    fireEvent.click(screen.getByRole("button", { name: "Agora não" }));
    await reply();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(readFullLocation()).toMatchObject({
      city: "Curitiba",
      source: "manual",
    });
    expect(localStorage.getItem(FULL_LOCATION_KEY)).not.toContain(
      "Inferred address",
    );
  });
  it("a valid GPS result saves only city and UF", async () => {
    localStorage.setItem(
      FULL_LOCATION_KEY,
      JSON.stringify({ city: "Pinhais", uf: "PR", source: "manual" }),
    );
    render(<SmartLocationPrompt />);
    open();
    await start();
    await reply();
    await waitFor(() =>
      expect(screen.getByTestId("smart-location-success")).toBeTruthy(),
    );
    expect(readFullLocation()).toMatchObject({
      city: "Curitiba",
      uf: "PR",
      source: "gps",
    });
    expect(localStorage.getItem(FULL_LOCATION_KEY)).not.toMatch(
      /latitude|longitude|Inferred address/,
    );
  });
  it("keeps unconfirmed manual draft in memory across dismissal and reopening", () => {
    render(<SmartLocationPrompt />);
    open();
    fireEvent.change(screen.getByTestId("smart-location-city"), {
      target: { value: "Pinhais" },
    });
    fireEvent.change(screen.getByTestId("smart-location-street"), {
      target: { value: "Rua em edição" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Agora não" }));
    expect(readFullLocation()).toMatchObject({ city: "Curitiba" });
    expect(localStorage.getItem(FULL_LOCATION_KEY)).not.toContain(
      "Rua em edição",
    );
    open();
    expect(
      (screen.getByTestId("smart-location-city") as HTMLInputElement).value,
    ).toBe("Pinhais");
    expect(
      (screen.getByTestId("smart-location-street") as HTMLInputElement).value,
    ).toBe("Rua em edição");
    fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));
    expect(readFullLocation()).toMatchObject({
      city: "Pinhais",
      street: "Rua em edição",
      source: "manual",
    });
  });
  it("resets the in-memory draft on explicit location reset", () => {
    render(<SmartLocationPrompt />);
    open();
    fireEvent.change(screen.getByTestId("smart-location-city"), {
      target: { value: "Pinhais" },
    });
    fireEvent.change(screen.getByTestId("smart-location-street"), {
      target: { value: "Rua em edição" },
    });
    fireEvent.click(screen.getByTestId("smart-location-reset"));
    fireEvent.click(screen.getByRole("button", { name: "Sim" }));
    expect(readFullLocation()).toBeNull();
    open();
    expect(
      (screen.getByTestId("smart-location-street") as HTMLInputElement).value,
    ).toBe("");
    expect(
      (screen.getByTestId("smart-location-city") as HTMLInputElement).value,
    ).not.toBe("Pinhais");
  });
  it("GPS never confirms an unsaved manual address", async () => {
    render(<SmartLocationPrompt />);
    open();
    fireEvent.change(screen.getByTestId("smart-location-street"), {
      target: { value: "Rua ainda não confirmada" },
    });
    await start();
    await reply();
    await waitFor(() =>
      expect(screen.getByTestId("smart-location-success")).toBeTruthy(),
    );
    expect(localStorage.getItem(FULL_LOCATION_KEY)).not.toContain(
      "Rua ainda não confirmada",
    );
    expect(
      (screen.getByTestId("smart-location-street") as HTMLInputElement).value,
    ).toBe("Rua ainda não confirmada");
    fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));
    expect(readFullLocation()).toMatchObject({
      street: "Rua ainda não confirmada",
    });
  });
});
