import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

/** Entrada por navegação com fallback SSR e cancelamento por foco/reduced-motion. */
export function RouteMotion() {
  const location = useLocation();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || reduced.matches || !("animate" in HTMLElement.prototype)) return;
    // The home has its own CSS entrance. Avoid hiding its H1 or moving the
    // primary CTA during hydration, including when navigating back to it.
    if (main.querySelector("[data-cinema-hero]")) return;

    const animation = main.animate(
      [
        { opacity: 0, transform: "translate3d(0, 12px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: 460,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      },
    );
    const onPreferenceChange = () => {
      if (reduced.matches) animation.cancel();
    };
    const onFocus = () => animation.cancel();
    reduced.addEventListener("change", onPreferenceChange);
    main.addEventListener("focusin", onFocus);
    return () => {
      reduced.removeEventListener("change", onPreferenceChange);
      main.removeEventListener("focusin", onFocus);
      animation.cancel();
    };
  }, [location.pathname]);

  return null;
}
