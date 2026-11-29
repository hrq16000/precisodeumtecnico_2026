import { describe, expect, it } from "vitest";
import { csvSafeCell } from "./csvSafe";

describe("csvSafeCell", () => {
  it.each(["=1+1", "+cmd", "-2", "@SUM(A1)"])("neutraliza fórmula %s", (v) => {
    expect(csvSafeCell(v)).toBe(`"'${v}"`);
  });
  it("mantém texto comum e escapa aspas", () => {
    expect(csvSafeCell('ok "x"')).toBe('"ok ""x"""');
  });
});
