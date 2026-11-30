import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

const REVEAL_SELECTOR = [
  "main section",
  "main article",
  "main [data-reveal]",
  "main [data-motion-stagger] > *",
  "main [data-cinema-card]",
  "main .service-card",
  "main .region-card",
  "main .stat-card",
  "main .trust-badge",
  "main .motion-card",
  "body footer",
].join(", ");

const CARD_SELECTOR = "[data-cinema-card], .service-card, .region-card, .stat-card, .trust-badge, .motion-card";

function collectTargets(root: ParentNode): HTMLElement[] {
  const targets = new Set<HTMLElement>();
  if (root instanceof HTMLElement && root.matches(REVEAL_SELECTOR)) targets.add(root);
  root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => targets.add(element));
  return Array.from(targets);
}

function isSectionWrapper(element: HTMLElement) {
  return element.hasAttribute("data-reveal") &&
    !element.matches("section, article, " + CARD_SELECTOR) &&
    element.childElementCount === 1 &&
    !!element.firstElementChild?.matches("section, article");
}

/**
 * One-shot camera entrances. Never hide SSR content or animate a Reveal
 * wrapper and its sole section twice. Cancel instantly on keyboard focus or
 * reduced-motion preference changes, including while a reveal is queued.
 */
export function GlobalReveal() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window) ||
        !("animate" in HTMLElement.prototype)) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    const animated = new WeakSet<HTMLElement>();
    const observed = new Set<HTMLElement>();
    const sampled = new WeakSet<HTMLElement>();
    const initialTargets = new WeakSet(collectTargets(document));
    let observer: IntersectionObserver | null = null;

    const excluded = (element: HTMLElement) =>
      !element.isConnected || !!element.closest("[data-no-motion]") ||
      element.hasAttribute("data-cinema-hero") || element.hasAttribute("data-motion-stagger") || isSectionWrapper(element);

    const animate = (element: HTMLElement, initiallyVisible: boolean) => {
      if (reduced.matches || animated.has(element) || excluded(element)) return;
      animated.add(element);
      if (element.contains(document.activeElement)) return;

      const isCard = element.matches(CARD_SELECTOR);
      const parent = element.parentElement;
      const group = parent?.hasAttribute("data-motion-stagger") ? parent : null;
      const marker = element.hasAttribute("data-reveal")
        ? element : parent?.hasAttribute("data-reveal") ? parent : null;
      const variant = marker?.dataset.motionVariant ?? group?.dataset.motionVariant;
      const baseDelay = (value?: string) => {
        const parsed = Number(value ?? 0);
        return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
      };
      const requestedDelay = baseDelay(marker?.dataset.motionDelay);
      const groupDelay = group && marker !== group ? baseDelay(group.dataset.motionDelay) : 0;
      const siblingIndex = (isCard || group) && parent
        ? Array.prototype.indexOf.call(parent.children, element)
        : 0;
      const step = group ? Math.min(80, baseDelay(group.dataset.motionStagger)) : 55;
      const stagger = Math.min(Math.max(0, siblingIndex) * step, 220);
      const delay = initiallyVisible ? 0 : Math.min(240, stagger + requestedDelay + groupDelay);
      const transform = variant === "fade" ? "none"
        : isCard || variant === "scale"
          ? "perspective(1200px) translate3d(0, 10px, 0) rotateX(2deg) scale(.985)"
          : "translate3d(0, 14px, 0)";

      const animation = element.animate(
        [
          // Hydration never blanks an already visible child of a cinematic group.
          { opacity: initiallyVisible && group ? .86 : 0, transform },
          { opacity: 1, transform: "none" },
        ],
        { duration: 680, delay, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
      );
      animations.set(element, animation);
      const forget = () => {
        if (animations.get(element) === animation) animations.delete(element);
      };
      animation.addEventListener("finish", forget, { once: true });
      animation.addEventListener("cancel", forget, { once: true });
    };

    const prepare = (root: ParentNode) => {
      if (reduced.matches || !observer) return;
      collectTargets(root).forEach((element) => {
        if (animated.has(element) || observed.has(element) || excluded(element)) return;
        observed.add(element);
        observer?.observe(element);
      });
    };

    const startObserver = () => {
      if (reduced.matches || observer) return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const element = entry.target;
          if (!(element instanceof HTMLElement)) continue;
          const firstSample = !sampled.has(element);
          sampled.add(element);
          if (!entry.isIntersecting) continue;
          observer?.unobserve(element);
          observed.delete(element);
          // Do not reanimate already-painted content during hydration.
          if (!firstSample || !initialTargets.has(element) || entry.boundingClientRect.top >= window.innerHeight) animate(element, false);
          else animated.add(element);
        }
      }, { threshold: 0.01, rootMargin: "0px 0px 24px 0px" });
      prepare(document);
    };

    const stopObserver = () => {
      observer?.disconnect();
      observer = null;
      // Clear observation markers so a new preference can resume later.
      observed.clear();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    startObserver();
    const mutationObserver = new MutationObserver((mutations) => {
      if (reduced.matches) return;
      if (mutations.some((mutation) => mutation.removedNodes.length > 0)) {
        observed.forEach((element) => {
          if (element.isConnected) return;
          observer?.unobserve(element);
          observed.delete(element);
        });
        animations.forEach((animation, element) => {
          if (!element.isConnected) animation.cancel();
        });
      }
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) prepare(node);
        });
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onPreferenceChange = () => reduced.matches ? stopObserver() : startObserver();
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      const focused = event.target;
      animations.forEach((animation, element) => {
        if (element.contains(focused)) animation.cancel();
      });
    };
    reduced.addEventListener("change", onPreferenceChange);
    document.addEventListener("focusin", onFocus);

    return () => {
      mutationObserver.disconnect();
      reduced.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("focusin", onFocus);
      stopObserver();
    };
  }, [location.pathname]);

  return null;
}
