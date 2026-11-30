/**
 * Preserve one explicit triage-button click during SSR hydration.
 * Only marked, enabled standalone buttons participate. Real anchors (including
 * the existing direct-contact fallback) are never intercepted here.
 * No storage, network calls, analytics or contact data before hydration.
 */
type PendingTriageClick = { button: HTMLButtonElement; pathname: string };

declare global {
  interface Window {
    __PDT_TRIAGE_BOOTSTRAP__?: { take: () => PendingTriageClick | undefined };
  }
}

const defaultEnabled = import.meta.env.VITE_TRIAGE_ENABLED !== "false" &&
  import.meta.env.VITE_TRIAGE_ENABLED !== false;

// Static JS in the document head, before the async client entry. The sole
// interpolated value is a build-time boolean (identical on server and client).
export const EARLY_TRIAGE_CLICK_SCRIPT = `(() => {
  if (window.__PDT_TRIAGE_BOOTSTRAP__) return;
  let pending;
  const enabled = () => {
    const value = new URLSearchParams(window.location.search).get("triage");
    if (value === "1" || value === "0") return value === "1";
    try {
      const saved = window.localStorage.getItem("triage");
      if (saved === "1" || saved === "0") return saved === "1";
    } catch {}
    return ${defaultEnabled};
  };
  const capture = (event) => {
    if (!event.isTrusted || event.defaultPrevented || !enabled()) return;
    const button = event.target?.closest?.("button[data-triage-source]");
    if (!button || button.form || button.disabled ||
        button.getAttribute("aria-disabled") === "true" || button.closest("a")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    pending = { button, pathname: window.location.pathname };
  };
  document.addEventListener("click", capture, true);
  window.__PDT_TRIAGE_BOOTSTRAP__ = {
    take() {
      document.removeEventListener("click", capture, true);
      delete window.__PDT_TRIAGE_BOOTSTRAP__;
      const click = pending;
      pending = undefined;
      return click;
    }
  };
})();`;

export function takePendingTriageClick(): PendingTriageClick | undefined {
  if (typeof window === "undefined") return;
  return window.__PDT_TRIAGE_BOOTSTRAP__?.take();
}
