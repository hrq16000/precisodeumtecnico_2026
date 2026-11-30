import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { isTriageEnabled, openTriage } from "@/lib/triageFlag";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { useHydrated } from "@/hooks/useHydrated";
import { readStoredLocation } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const hydrated = useHydrated();
  const triageOn = isTriageEnabled(hydrated);
  const whatsappLink = useWhatsAppLink();

  // SSR-safe: localStorage só após a hidratação (evita mismatch de atributos).
  const [loc, setLoc] = useState<{ city?: string; neighborhood?: string }>({});
  useEffect(() => {
    setLoc(readStoredLocation());
  }, []);

  if (triageOn) {
    return (
      <button
        type="button"
        disabled={!hydrated}
        onClick={() => openTriage({ source: "float" })}
        className="whatsapp-float"
        aria-label="Solicitar atendimento (triagem técnica)"
        data-wa-source="float"
        data-service="assistência técnica"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-semibold">Solicitar Atendimento</span>
      </button>
    );
  }

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chamar no WhatsApp (botão flutuante)"
      data-wa-source="float"
      data-service="assistência técnica"
      {...(loc.city ? { "data-city": loc.city } : {})}
      {...(loc.neighborhood ? { "data-neighborhood": loc.neighborhood } : {})}
      data-wa-keep="footer"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline font-semibold">WhatsApp 24h</span>
    </a>
  );
}
