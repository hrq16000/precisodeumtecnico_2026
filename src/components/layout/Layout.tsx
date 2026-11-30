import { useEffect, useRef, type ReactNode } from "react";
import cinematicCss from "@/styles/cinematic-motion.css?url";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { CookieConsentBanner } from "@/components/system/CookieConsentBanner";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  useEffect(() => {
    if (document.getElementById("public-cinematic-styles")) return;
    const frame = window.requestAnimationFrame(() => {
      const link = document.createElement("link");
      link.id = "public-cinematic-styles";
      link.rel = "stylesheet";
      link.href = cinematicCss;
      link.onload = () => document.body.setAttribute("data-cinematic-ready", "true");
      document.head.append(link);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const root = document.documentElement;
    const key = "--pdt-support-dock-height";
    const previous = root.style.getPropertyValue(key);
    const update = () => root.style.setProperty(key, Math.ceil(dock.getBoundingClientRect().height) + "px");
    update();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(dock);
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      if (previous) root.style.setProperty(key, previous);
      else root.style.removeProperty(key);
    };
  }, []);

  return (
    <div data-cinematic-layout className="flex flex-col min-h-screen" style={{ paddingBottom: "var(--pdt-support-dock-height, 0px)" }}>
      <div data-cinema-progress aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      {/* One non-modal dock: the float and consent card occupy separate
          space, including when preferences expand or text wraps. */}
      <div
        ref={dockRef}
        data-support-dock
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-end gap-3 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:flex-row-reverse md:items-end md:justify-between"
      >
        <WhatsAppFloat />
        <CookieConsentBanner />
      </div>
    </div>
  );
}

