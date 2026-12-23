import { createFileRoute, notFound } from "@tanstack/react-router";
import ServicoCidade from "@/pages/ServicoCidade";
import { NativeNotFound } from "@/pages/NotFound";
import { notFoundHead } from "@/lib/seo/publicRouteHead";

export const Route = createFileRoute("/servico-em/$city/$service")({
  // Keep service-specific code behind the loader to preserve route splitting.
  loader: async ({ params }) => {
    const { cityServiceHead } = await import("@/pages/ServicoCidade");
    const metadata = cityServiceHead(params.city, params.service);
    if (!metadata) throw notFound();
    return metadata;
  },
  head: ({ loaderData, match }) => loaderData ?? notFoundHead(match.pathname),
  notFoundComponent: NativeNotFound,
  component: ServicoCidade,
});
