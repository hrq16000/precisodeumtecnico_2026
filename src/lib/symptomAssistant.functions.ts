import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assistantInputSchema } from "./symptomAssistant";

export const analyzeSymptoms = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => assistantInputSchema.parse(d))
  .handler(async ({ data }) => {
    const { runSymptomAssistant } = await import("./symptomAssistant.server");
    return runSymptomAssistant(data.description);
  });
