import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { CookieConsentBanner } from "@/components/system/CookieConsentBanner";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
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
        data-support-dock
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-end gap-3 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:flex-row-reverse md:items-end md:justify-between"
      >
        <WhatsAppFloat />
        <CookieConsentBanner />
      </div>
    </div>
  );
}

