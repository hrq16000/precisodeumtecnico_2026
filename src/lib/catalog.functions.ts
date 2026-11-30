import { createServerFn } from "@tanstack/react-start";

export const getPublicCatalog = createServerFn({ method: "GET" }).handler(async () => {
  const { loadPublicCatalog } = await import("./catalog.server");
  return loadPublicCatalog();
});
