import { createFileRoute } from "@tanstack/react-router";
import Diagnostics from "@/pages/Diagnostics";
import { diagnosticsHead } from "@/lib/diagnosticsSeo";

export const Route = createFileRoute("/diagnostico")({
  head: diagnosticsHead,
  component: Diagnostics,
});
