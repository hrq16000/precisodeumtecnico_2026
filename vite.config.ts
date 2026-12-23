// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";
import { bundleBreakdown } from "./scripts/vite-bundle-breakdown";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [mcpPlugin(), bundleBreakdown()],
    // Vite/TanStack generated imports can be missed by the initial scanner.
    // In CI 51434738308 (shard 2), discovering these after startup forced a
    // full-page reload while Playwright was waiting for the live audit handler.
    // Pre-bundle the exact dependencies observed; optimization is dev-only.
    optimizeDeps: {
      include: [
        "@tanstack/router-core",
        "@tanstack/router-core/isServer",
        "@tanstack/router-core/ssr/client",
        "seroval",
      ],
    },
    build: {
      chunkSizeWarningLimit: 1200,
      // Sem manualChunks: split manual anterior causava erros de ordem de chunks;
      // deixamos o Rollup auto-chunkar por dep graph (seguro).
    },
  },
});
