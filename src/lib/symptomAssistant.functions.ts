import { createServerFn } from "@tanstack/react-start";
import { assistantInputSchema } from "./symptomAssistant";

export const analyzeSymptoms = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => assistantInputSchema.parse(d))
  .handler(async ({ data }) => {
    const { runSymptomAssistant } = await import("./symptomAssistant.server");
    return runSymptomAssistant(data.description);
  });
