import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "./oauth-return-path";

describe("OAuth login return", () => {
  it("preserves the authorization and fragment on a local path", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc#review"))
      .toBe("/.lovable/oauth/consent?authorization_id=abc#review");
  });
  it.each(["https://outside.invalid", "//outside.invalid", "/\\outside.invalid/", "/\noutside", "/\u007foutside", "/a/..//outside.invalid", undefined])("rejects unsafe target %s", (target) => {
    expect(oauthReturnPath(target)).toBe("/");
  });
  it("canonicalizes local paths without decoding them again", () => {
    expect(oauthReturnPath("/a/../auth?next=%2Fsafe%3Fa%3D1"))
      .toBe("/auth?next=%2Fsafe%3Fa%3D1");
  });
});