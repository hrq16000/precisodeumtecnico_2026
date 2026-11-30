import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  loadPrivateTriageMedia,
  releasePrivateTriageMedia,
  type PrivateTriageMedia,
} from "@/lib/privateTriageMedia";

export function usePrivateTriageMedia(paths: readonly string[]) {
  const [media, setMedia] = useState<PrivateTriageMedia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let controller: AbortController | null = null;
    let owned: PrivateTriageMedia[] = [];
    let disposed = false;
    const clear = () => {
      controller?.abort();
      releasePrivateTriageMedia(owned);
      owned = [];
      if (!disposed) setMedia([]);
    };
    const load = async () => {
      clear();
      setError(null);
      setLoading(paths.length > 0);
      const current = new AbortController();
      controller = current;
      try {
        // Sequential downloads let cleanup release every already-created URL.
        for (const path of paths) {
          const item = await loadPrivateTriageMedia(path, current.signal);
          if (disposed || current.signal.aborted) {
            releasePrivateTriageMedia([item]);
            return;
          }
          owned.push(item);
        }
        if (!disposed && !current.signal.aborted) setMedia([...owned]);
      } catch {
        if (!disposed && !current.signal.aborted) {
          clear();
          setError("Não foi possível acessar as mídias com sua autorização atual.");
        }
      } finally {
        if (!disposed && controller === current) setLoading(false);
      }
    };
    void load();
    // On return to the page, discard downloaded previews and recheck access.
    const onFocus = () => { if (!disposed) void load(); };
    window.addEventListener("focus", onFocus);
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        clear();
        setLoading(false);
      }
    });
    return () => {
      disposed = true;
      clear();
      window.removeEventListener("focus", onFocus);
      subscription.unsubscribe();
    };
  }, [paths]);

  return { media, loading, error };
}