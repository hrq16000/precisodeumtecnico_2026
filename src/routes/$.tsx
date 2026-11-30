import { createFileRoute, notFound } from "@tanstack/react-router";
import { NativeNotFound } from "@/pages/NotFound";
import { notFoundHead } from "@/lib/seo/publicRouteHead";

export const Route = createFileRoute("/$")({
  loader: () => { throw notFound(); },
  head: ({ match }) => notFoundHead(match.pathname),
  notFoundComponent: NativeNotFound,
});
