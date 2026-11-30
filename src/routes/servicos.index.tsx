import { createFileRoute } from "@tanstack/react-router";
import Servicos from "@/pages/Servicos";

export const Route = createFileRoute("/servicos/")({
  loader: () => import("@/lib/seo/servicosRouteHead").then(({ servicosHead }) => servicosHead()),
  head: ({ loaderData }) => loaderData ?? {},
  component: Servicos,
});
