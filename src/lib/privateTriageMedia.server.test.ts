// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { privateMediaResponse } from "./privateTriageMedia.server";

describe("current admin permission on private media", () => {
  for (const path of ["test/lead.png", "test/audit.mp4"]) {
    it(`denies a removed administrator on the next request for ${path}`, async () => {
      let admin = true;
      const download = vi.fn(async (_path: string, _signal: AbortSignal, _nonce: string) => new Blob(["fixture"], { type: "image/png" }));
      const access = { isAdmin: async () => admin, download };
      const signal = new AbortController().signal;
      expect((await privateMediaResponse(access, path, signal)).status).toBe(200);
      admin = false;
      const denied = await privateMediaResponse(access, path, signal);
      expect(denied.status).toBe(403);
      expect(download).toHaveBeenCalledTimes(1);
      expect(denied.headers.get("Cache-Control")).toContain("no-store");
    });
  }
  it("does not reuse a cached upstream address or expose it to the browser", async () => {
    const download = vi.fn(async (_path: string, _signal: AbortSignal, _nonce: string) => new Blob(["fixture"], { type: "image/png" }));
    const access = { isAdmin: async () => true, download };
    const signal = new AbortController().signal;
    const first = await privateMediaResponse(access, "test/image.png", signal);
    const second = await privateMediaResponse(access, "test/image.png", signal);
    expect(download.mock.calls[0]?.[2]).not.toEqual(download.mock.calls[1]?.[2]);
    expect(first.headers.get("CDN-Cache-Control")).toBe("no-store");
    expect(first.headers.get("Vary")).toBe("Authorization");
    expect(await second.text()).toBe("fixture");
  });
});