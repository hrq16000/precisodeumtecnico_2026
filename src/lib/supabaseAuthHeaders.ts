/**
 * Same bearer-header contract as the generated Supabase auth-attacher.
 * A dynamic import keeps the SDK/session storage off public first paint.
 * Obtain the current session on every invocation; never cache a bearer.
 */
export async function getSupabaseAuthHeaders(): Promise<Record<string, string>> {
  const { supabase } = await import("@/integrations/supabase/client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}
