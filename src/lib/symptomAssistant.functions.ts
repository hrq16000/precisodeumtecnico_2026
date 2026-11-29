import { createServerFn } from "@tanstack/react-start";
import { assistantInputSchema } from "./symptomAssistant";
import { runSymptomAssistant } from "./symptomAssistant.server";

export const analyzeSymptoms = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => assistantInputSchema.parse(d))
  .handler(async ({ data }) => runSymptomAssistant(data.description));
