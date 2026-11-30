import { useSyncExternalStore } from "react";
import {
  buildWhatsAppUrl,
  currentSourcePage,
  readStoredLocation,
  type WhatsAppContext,
} from "@/lib/whatsapp";
import { LOCATION_UPDATED_EVENT } from "@/hooks/useUserRegion";
import { useHydrated } from "@/hooks/useHydrated";

function subscribe(onChange: () => void) {
  window.addEventListener(LOCATION_UPDATED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(LOCATION_UPDATED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// A string is a stable snapshot even though the storage reader creates objects.
const serverLocationSnapshot = () => "{}";
const clientLocationSnapshot = () => JSON.stringify(readStoredLocation());

export function useWhatsAppLocation(): ReturnType<typeof readStoredLocation> {
  return JSON.parse(useSyncExternalStore(subscribe, clientLocationSnapshot, serverLocationSnapshot));
}

/** SSR-safe URL; location is refreshed at hydration and on confirmed updates. */
export function useWhatsAppLink(ctx: WhatsAppContext = {}): string {
  const hydrated = useHydrated();
  const stored = useWhatsAppLocation();
  if (!hydrated) return buildWhatsAppUrl(ctx);
  return buildWhatsAppUrl({
    ...stored,
    ...ctx,
    sourcePage: ctx.sourcePage ?? currentSourcePage(),
  });
}
