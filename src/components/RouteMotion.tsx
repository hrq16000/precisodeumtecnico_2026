import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

/** Gentle navigation entrance, keeping the content readable above the fold. */
export function RouteMotion() {
  const location = useLocation();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || reduced.matches || !("animate" in HTMLElement.prototype)) return;

    const animation = main.animate(
      [
        { opacity: 1, transform: "translate3d(0, 5px, 0)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "none" },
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
