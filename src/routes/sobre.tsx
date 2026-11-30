import { createFileRoute } from "@tanstack/react-router";
import Sobre from "@/pages/Sobre";

import { sobreHead } from "@/lib/seo/publicRouteHead";

export const Route = createFileRoute("/sobre")({
  head: () => sobreHead(),
  component: Sobre,
});
