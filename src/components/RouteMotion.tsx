import { useEffect, useRef } from "react";
import { useLocation } from "@/lib/router-compat";

/** Entrada por navegação sem modificar o HTML SSR ou envolver o layout. */
export function RouteMotion() {
  const location = useLocation();
  const lastPath = useRef(location.pathname);

  useEffect(() => {
    // SSR already painted this route; never hide its main content on hydration.
    // Preserve the deliberate transition on subsequent SPA navigation.
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;
    const main = document.querySelector<HTMLElement>("main");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !main ||
      reduced.matches ||
      !("animate" in HTMLElement.prototype) ||
      main.querySelector("[data-cinema-hero]")
    ) {
      return;
    }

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

    const onPreferenceChange = () => { if (reduced.matches) animation.cancel(); };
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
