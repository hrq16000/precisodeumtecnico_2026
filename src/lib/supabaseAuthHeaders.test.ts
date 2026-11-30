// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { getSupabaseAuthHeaders } from "./supabaseAuthHeaders";

const mocks = vi.hoisted(() => ({ imported: 0, getSession: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => {
  mocks.imported += 1;
  return { supabase: { auth: { getSession: mocks.getSession } } };
});

describe("deferred global Supabase bearer contract", () => {
  it("loads the client only on demand, attaches current bearer, and never caches tokens", async () => {
    expect(mocks.imported).toBe(0);
    mocks.getSession
      .mockResolvedValueOnce({ data: { session: { access_token: "fixture-one" } } })
      .mockResolvedValueOnce({ data: { session: { access_token: "fixture-two" } } })
      .mockResolvedValueOnce({ data: { session: null } });
    expect(await getSupabaseAuthHeaders()).toEqual({ Authorization: "Bearer fixture-one" });
    expect(mocks.imported).toBe(1);
    expect(await getSupabaseAuthHeaders()).toEqual({ Authorization: "Bearer fixture-two" });
    expect(await getSupabaseAuthHeaders()).toEqual({});
    expect(mocks.getSession).toHaveBeenCalledTimes(3);
  });

  it("propagates a session retrieval failure rather than sending a fake bearer", async () => {
    mocks.getSession.mockRejectedValueOnce(new Error("fixture session failure"));
    await expect(getSupabaseAuthHeaders()).rejects.toThrow("fixture session failure");
  });
});
