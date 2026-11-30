import { ReactNode, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { CookieConsentBanner } from "@/components/system/CookieConsentBanner";
import cinematicCss from "@/styles/cinematic-motion.css?url";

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

  return (
    <div data-cinematic-layout className="flex flex-col min-h-screen">
      <div data-cinema-progress aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieConsentBanner />
    </div>
  );
}

