import { createServerFn } from "@tanstack/react-start";
import { assistantInputSchema } from "./symptomAssistant";
import { runSymptomAssistant } from "./symptomAssistant.server";

export const analyzeSymptoms = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => assistantInputSchema.parse(d))
  .handler(async ({ data }) => {
    const { runSymptomAssistant } = await import("./symptomAssistant.server");
    return runSymptomAssistant(data.description);
  });
