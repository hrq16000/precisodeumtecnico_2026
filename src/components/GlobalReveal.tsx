import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

const REVEAL_SELECTOR = [
  "main section",
  "main article",
  "main [data-reveal]",
  "main .service-card",
  "main .region-card",
  "main .stat-card",
  "main .trust-badge",
  "main .motion-card",
  "body footer",
].join(", ");

const CARD_SELECTOR = ".service-card, .region-card, .stat-card, .trust-badge, .motion-card";

function collectTargets(root: ParentNode): HTMLElement[] {
  const targets = new Set<HTMLElement>();
  if (root instanceof HTMLElement && root.matches(REVEAL_SELECTOR)) {
    targets.add(root);
  }
  root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
    targets.add(element);
  });
  return Array.from(targets);
}

/**
 * Movimento global com Web Animations API: nenhum atributo ou estilo do HTML
 * renderizado no servidor é alterado, evitando mismatches de hidratação.
 * Sem JS, sem WAAPI ou com redução de movimento, o conteúdo segue visível.
 */
export function GlobalReveal() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canAnimate =
      !reducedMotion.matches &&
      "IntersectionObserver" in window &&
      "animate" in HTMLElement.prototype;
    const animations = new Set<Animation>();
    const animated = new WeakSet<HTMLElement>();
    let revealObserver: IntersectionObserver | null = null;

    const animate = (element: HTMLElement) => {
      if (animated.has(element) || !canAnimate || element.closest("[data-no-motion]")) {
        return;
      }
      animated.add(element);

      const isCard = element.matches(CARD_SELECTOR);
      const siblings = element.parentElement
        ? Array.from(element.parentElement.children).filter((sibling) =>
            sibling.matches(REVEAL_SELECTOR),
          )
        : [];
      const order = Math.max(0, siblings.indexOf(element));
      const delay = Math.min(order * 70, 280);
      const fromTransform = isCard
        ? "translate3d(0, 12px, 0) scale(0.965)"
        : "translate3d(0, 22px, 0)";

      const animation = element.animate(
        [
          { opacity: 0, transform: fromTransform },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        {
          duration: 680,
          delay,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        },
      );
      animations.add(animation);
      animation.addEventListener("finish", () => animations.delete(animation), { once: true });
      animation.addEventListener("cancel", () => animations.delete(animation), { once: true });
    };

    const prepare = (root: ParentNode, existingContent = false) => {
      collectTargets(root).forEach((element) => {
        if (animated.has(element) || element.closest("[data-no-motion]")) return;
        if (!canAnimate || !revealObserver) {
          animate(element);
          return;
        }

        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0 && existingContent) {
          // Content already visible at route readiness must not flash out or
          // postpone LCP. Newly inserted content and scroll reveals still animate.
          animated.add(element);
        } else if (rect.top < window.innerHeight + 48 && rect.bottom > 0) {
          animate(element);
        } else {
          revealObserver.observe(element);
        }
      });
    };

    if (canAnimate) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealObserver?.unobserve(entry.target);
            if (entry.target instanceof HTMLElement) animate(entry.target);
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px 48px 0px" },
      );
    }

    prepare(document, true);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) prepare(node);
        });
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onMotionPreferenceChange = () => {
      if (!reducedMotion.matches) return;
      revealObserver?.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
    reducedMotion.addEventListener("change", onMotionPreferenceChange);

    return () => {
      revealObserver?.disconnect();
      mutationObserver.disconnect();
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      animations.forEach((animation) => animation.cancel());
    };
  }, [location.pathname]);

  return null;
}
