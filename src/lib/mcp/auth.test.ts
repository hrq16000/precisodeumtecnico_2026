import { describe, expect, it } from "vitest";
import { createTanStackMcpHandler, createTanStackListToolsHandler, createTanStackInvokeToolHandler } from "@lovable.dev/mcp-js/stacks/tanstack";
import mcp from "./index";

describe("MCP authorization on every tool entry point", () => {
  it("rejects anonymous protocol calls", async () => {
    const response = await createTanStackMcpHandler(mcp)({ request: new Request("https://app.invalid/mcp", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    }) });
    expect(response.status).toBe(401);
  });
  it("rejects anonymous catalog access", async () => {
    const response = await createTanStackListToolsHandler(mcp, { resourcePath: "/mcp" })({ request: new Request("https://app.invalid/.mcp/list-tools") });
    expect(response.status).toBe(401);
  });
  it.each(["list_services", "get_service", "get_pricing_and_terms", "list_coverage", "list_faqs"])("rejects anonymous direct access to %s", async (tool) => {
    const response = await createTanStackInvokeToolHandler(mcp, { resourcePath: "/mcp" })({
      request: new Request(`https://app.invalid/.mcp/invoke-tool/${tool}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}),
      }), params: { tool },
    });
    expect(response.status).toBe(401);
  });
});