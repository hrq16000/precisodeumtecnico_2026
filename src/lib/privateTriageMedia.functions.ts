import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getPrivateTriageMedia = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({
    path: z.string().min(1).max(1024).refine(
      (path) => !path.startsWith("/") && !/[\\\u0000-\u001f\u007f]/.test(path)
        && !path.split("/").some((part) => part === ".." || part === "."),
    ),
  }))
  .handler(async ({ data, context }) => {
    const { privateMediaResponse } = await import("./privateTriageMedia.server");
    return privateMediaResponse({
      isAdmin: async () => {
        const { data, error } = await context.supabase.rpc("has_role", {
          _user_id: context.userId, _role: "admin",
        });
        return !error && data === true;
      },
      download: async (path, signal, cacheNonce) => {
        const { data, error } = await context.supabase.storage.from("triage-media")
          .download(path, { cacheNonce }, { cache: "no-store", signal });
        return error ? null : data;
      },
    }, data.path, getRequest().signal);
  });