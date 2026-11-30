import { createFileRoute } from "@tanstack/react-router";
import Obrigado from "@/pages/Obrigado";

import { obrigadoHead } from "@/lib/seo/publicRouteHead";

export const Route = createFileRoute("/obrigado")({
  head: ({ match }) => obrigadoHead((match.search as Record<string, unknown>).modalidade),
  component: Obrigado,
});
