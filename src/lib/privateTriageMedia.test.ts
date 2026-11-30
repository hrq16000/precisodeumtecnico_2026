import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadPrivateTriageMedia } from "./privateTriageMedia";

const mocks = vi.hoisted(() => ({ request: vi.fn() }));
vi.mock("./privateTriageMedia.functions", () => ({
  getPrivateTriageMedia: mocks.request,
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("URL", { createObjectURL: vi.fn(() => "blob:local-preview") });
});

describe("private triage media access", () => {
  it("loads lead photos through authenticated download without cache or bearer links", async () => {
    mocks.request.mockResolvedValue(new Response("photo", { headers: { "Content-Type": "image/png" } }));
    const signal = new AbortController().signal;
    const media = await loadPrivateTriageMedia("test/photo.png", signal);
    expect(mocks.request).toHaveBeenCalledWith({ data: { path: "test/photo.png" }, signal });
    expect(media).toEqual({ path: "test/photo.png", url: "blob:local-preview", isVideo: false });
  });

  it("rechecks audit video access on every retrieval and rejects a revoked admin", async () => {
    let allowed = true;
    mocks.request.mockImplementation(async () => allowed
      ? new Response("video", { headers: { "Content-Type": "video/mp4" } })
      : new Response("denied", { status: 403 }));
    expect((await loadPrivateTriageMedia("test/video.mp4", new AbortController().signal)).isVideo).toBe(true);
    allowed = false;
    await expect(loadPrivateTriageMedia("test/video.mp4", new AbortController().signal)).rejects.toThrow("autorização atual");
    expect(mocks.request).toHaveBeenCalledTimes(2);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
  });

  it("does not create a preview when a closed view finishes downloading", async () => {
    const controller = new AbortController();
    mocks.request.mockImplementation(async () => {
      controller.abort();
      return new Response("photo");
    });
    await expect(loadPrivateTriageMedia("test/photo.png", controller.signal)).rejects.toMatchObject({ name: "AbortError" });
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
});