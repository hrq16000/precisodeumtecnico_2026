import { createFileRoute } from "@tanstack/react-router";
import { buildManagerHead } from "@/lib/seo/managerHead";
import GestorResponsavel from "@/pages/GestorResponsavel";

export const Route = createFileRoute("/gestor-responsavel")({
  head: buildManagerHead,
  component: GestorResponsavel,
});
