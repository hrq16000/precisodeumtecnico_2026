import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { usePrivateTriageMedia } from "./usePrivateTriageMedia";

const mocks = vi.hoisted(() => ({
  download: vi.fn(),
  onAuth: vi.fn(),
  unsubscribe: vi.fn(),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { onAuthStateChange: mocks.onAuth },
  },
}));
vi.mock("@/lib/privateTriageMedia.functions", () => ({ getPrivateTriageMedia: mocks.download }));

let authChanged: ((event: string) => void) | undefined;
beforeEach(() => {
  vi.clearAllMocks();
  authChanged = undefined;
  mocks.download.mockImplementation(async () => new Response("photo", { headers: { "Content-Type": "image/png" } }));
  mocks.onAuth.mockImplementation((callback: (event: string) => void) => {
    authChanged = callback;
    return { data: { subscription: { unsubscribe: mocks.unsubscribe } } };
  });
  vi.stubGlobal("URL", { createObjectURL: vi.fn(() => "blob:test"), revokeObjectURL: vi.fn() });
});

describe("private preview lifecycle", () => {
  const paths = ["test/photo.png"];
  it("releases previews and subscriptions on closing the view", async () => {
    const { result, unmount } = renderHook(() => usePrivateTriageMedia(paths));
    await waitFor(() => expect(result.current.media).toHaveLength(1));
    unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:test");
    expect(mocks.unsubscribe).toHaveBeenCalledOnce();
  });

  it("discards local previews on sign out", async () => {
    const { result, unmount } = renderHook(() => usePrivateTriageMedia(paths));
    await waitFor(() => expect(result.current.media).toHaveLength(1));
    act(() => authChanged?.("SIGNED_OUT"));
    expect(result.current.media).toEqual([]);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:test");
    unmount();
  });

  it("clears previously downloaded bytes and fails closed after role revocation on return", async () => {
    const { result, unmount } = renderHook(() => usePrivateTriageMedia(paths));
    await waitFor(() => expect(result.current.media).toHaveLength(1));
    mocks.download.mockResolvedValue(new Response("revoked", { status: 403 }));
    act(() => window.dispatchEvent(new Event("focus")));
    await waitFor(() => expect(result.current.error).toContain("autorização atual"));
    expect(result.current.media).toEqual([]);
    expect(mocks.download).toHaveBeenCalledTimes(2);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:test");
    unmount();
  });
});