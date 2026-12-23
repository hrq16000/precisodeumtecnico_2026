import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaCuritiba from "@/pages/AssistenciaTecnicaCuritiba";

export const Route = createFileRoute("/assistencia-tecnica-curitiba")({
  // Keep page-specific metadata behind the route loader; do not pull the page into the Home entry.
  loader: () => import("@/pages/AssistenciaTecnicaCuritiba").then(({ assistenciaTecnicaCuritibaHead }) => assistenciaTecnicaCuritibaHead()),
  head: ({ loaderData }) => loaderData ?? {},
  component: AssistenciaTecnicaCuritiba,
});
