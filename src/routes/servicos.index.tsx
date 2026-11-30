import { createFileRoute } from "@tanstack/react-router";
import Servicos from "@/pages/Servicos";

import { servicosHead } from "@/lib/seo/publicRouteHead";

export const Route = createFileRoute("/servicos/")({
  head: () => servicosHead(),
  component: Servicos,
});
