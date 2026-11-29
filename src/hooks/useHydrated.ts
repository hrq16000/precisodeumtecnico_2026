import { useSyncExternalStore } from "react";

// Mesmo snapshot na renderização SSR e na primeira hidratação.
// Controles dependentes de JS só recebem interação após a assinatura cliente.
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}
