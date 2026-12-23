import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaCuritiba, { assistenciaTecnicaCuritibaHead } from "@/pages/AssistenciaTecnicaCuritiba";

export const Route = createFileRoute("/assistencia-tecnica-curitiba")({
  head: () => assistenciaTecnicaCuritibaHead(),
  component: AssistenciaTecnicaCuritiba,
});
