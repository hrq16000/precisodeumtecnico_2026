import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

/** Entrada por navegação sem modificar o HTML SSR ou envolver o layout. */
export function RouteMotion() {
  const location = useLocation();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main");
    if (
      !main ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("animate" in HTMLElement.prototype)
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

    return () => animation.cancel();
  }, [location.pathname]);

  return null;
}
