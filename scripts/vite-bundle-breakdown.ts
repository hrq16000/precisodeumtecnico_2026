import type { Plugin } from "vite";

/** Build-only measurement. No assets, runtime code or bundling decisions. */
export function bundleBreakdown(): Plugin {
  return {
    name: "pdt-bundle-breakdown",
    apply: "build",
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== "chunk" || !chunk.isEntry || !/^assets\/index-[^/]+\.js$/.test(chunk.fileName)) continue;
        const groups = new Map<string, number>();
        const dataModules = new Map<string, number>();
        for (const [rawId, info] of Object.entries(chunk.modules)) {
          // Do not expose absolute build paths or virtual module contents.
          const id = rawId.replace(/\\/g, "/").split("?")[0];
          const nodeModules = id.lastIndexOf("/node_modules/");
          const source = id.lastIndexOf("/src/");
          let group = "(virtual/other)";
          if (nodeModules >= 0) {
            const parts = id.slice(nodeModules + "/node_modules/".length).split("/");
            group = parts[0].startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
          } else if (source >= 0) {
            const relativePath = id.slice(source + 1);
            group = "src/" + relativePath.slice(4).split("/")[0];
            if (relativePath.startsWith("src/data/")) {
              dataModules.set(relativePath, (dataModules.get(relativePath) ?? 0) + info.renderedLength);
            }
          }
          groups.set(group, (groups.get(group) ?? 0) + info.renderedLength);
        }
        const ranked = [...groups.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25);
        // Rendered lengths are attribution, not compressed or transfer bytes.
        console.info("[pdt-bundle] " + JSON.stringify({
          entry: chunk.fileName,
          codeChars: chunk.code.length,
          moduleCount: Object.keys(chunk.modules).length,
          staticImports: chunk.imports.length,
          dynamicImports: chunk.dynamicImports.length,
          topGroupsRenderedChars: ranked,
          topDataModulesRenderedChars: [...dataModules.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15),
        }));
      }
    },
  };
}
