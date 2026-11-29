import { createFileRoute } from "@tanstack/react-router";
import AssistenteSintomas from "@/pages/AssistenteSintomas";

export const Route = createFileRoute("/assistente-de-sintomas")({
  component: AssistenteSintomas,
});
