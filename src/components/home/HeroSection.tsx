import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { Reveal } from "@/components/Reveal";
import { MessageCircle, CheckCircle, Clock, Shield, MapPin, Users, CalendarCheck } from "lucide-react";
import { OfferHighlight } from "@/components/marketing/OfferHighlight";
import { GeoStatusChip } from "@/components/layout/GeoStatusChip";
import { SLA } from "@/data/pricingPolicy";
import { COMPANY } from "@/data/companyInfo";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";


export function HeroSection() {
  const whatsappLink = useWhatsAppLink({ service: "assistência técnica" });
  return <section data-cinema-hero className="relative flex items-center overflow-hidden service-hero-surface">
      {/* Decorative 3D camera layers; no external asset. */}
      <div className="cinema-scene" aria-hidden="true">
        <div className="cinema-stage">
          <div className="cinema-plane">
            <span className="cinema-ring" />
            <span className="cinema-ring" />
            <span className="cinema-ring" />
          </div>
        </div>
      </div>

      <div className="container-custom relative z-10 py-5 sm:py-8 md:py-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge — prova de autoridade factual acima da dobra */}
          <div data-cinema-entry="badge" className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-1.5 mb-3">
            <CalendarCheck className="w-4 h-4 text-accent" />
            <span className="text-primary-foreground text-sm font-medium">
              Atuação em informática desde {COMPANY.foundingYear}
            </span>
          </div>

          {/* Status de localização — Detectado (IP) / Confirmado (GPS ou manual) */}
          <div className="mb-3 flex justify-center">
            <GeoStatusChip />
          </div>



          {/* Main Headline */}
          <h1 data-cinema-entry="headline" className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-3 tracking-normal leading-tight">
            <span className="text-primary-foreground">Assistência Técnica </span>
            <span className="text-accent">Especializada</span>
          </h1>

          <p data-cinema-entry="copy" className="text-sm md:text-lg text-primary-foreground/80 mb-4 max-w-2xl mx-auto px-4">
            Informática, notebooks, CFTV, elétrica, ar-condicionado, celulares e muito mais.
            Atendimento 24h via WhatsApp. O técnico vai até você!
          </p>

          {/* CTA principal — mantido acima da dobra no mobile (360/390/430px) */}
          <div className="flex flex-col gap-3 px-4 mb-4">
            <Button size="lg" className="w-full bg-success hover:bg-success/90 text-primary-foreground font-bold text-lg py-5 rounded-xl cta-glow transition-colors" asChild>
              <a data-cinema-cta href={whatsappLink} target="_blank" rel="noopener noreferrer" data-wa-source="hero" data-service="assistência técnica" data-cta-label="hero_whatsapp" aria-label="Solicitar atendimento pelo WhatsApp (hero)">
                <MessageCircle className="w-5 h-5 mr-2" />
                Solicitar Atendimento
              </a>
            </Button>
          </div>

          <div className="mb-4">
            <Link
              to="/precos-e-politicas"
              className="inline-flex min-h-10 items-center justify-center text-sm font-medium text-primary-foreground/80 underline underline-offset-4 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Ver preços e condições
            </Link>
          </div>

          {/* Oferta e condições continuam completas, sem competir com o primeiro CTA. */}
          <div className="mb-4 max-w-xl mx-auto">
            <OfferHighlight region="Curitiba e Brasil" />
          </div>

          {/* Sinais de confiança comprovados (abaixo do CTA) */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6 px-4 text-primary-foreground/90">
            <span className="inline-flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-accent" /> Valor informado antes da execução
            </span>
            <span className="inline-flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4 text-accent" /> Garantia conforme o serviço realizado
            </span>
            <span className="inline-flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-warning" /> Prazo: {SLA.shortLabel}
            </span>
          </div>

          {/* Operating Hours */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-primary-foreground/70 mb-8">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-destructive" />
              <span>Atendimento presencial: 08h às 22h</span>
            </div>
            <span className="hidden sm:inline">|</span>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4 text-accent" />
              <span>WhatsApp: 24 horas</span>
            </div>
          </div>

          {/* Feature Cards */}
          <h2 className="sr-only">Diferenciais do atendimento</h2>
          <Reveal stagger={55} variant="scale" className="grid grid-cols-2 gap-3 sm:gap-4 px-4">
            <div data-cinema-card className="bg-primary-foreground/5 rounded-2xl p-3 sm:p-5 border border-primary-foreground/10">
              <Clock className="w-7 h-7 sm:w-10 sm:h-10 text-primary-glow mb-2 sm:mb-3" aria-hidden="true" />
              <div data-cinema-stat className="font-bold text-primary-foreground text-xl sm:text-2xl mb-1" aria-label="24 horas">24h</div>
              <p className="text-primary-foreground/80 text-sm">Agendamento via WhatsApp</p>
            </div>
            <div data-cinema-card className="bg-primary-foreground/5 rounded-2xl p-3 sm:p-5 border border-primary-foreground/10">
              <CalendarCheck className="w-7 h-7 sm:w-10 sm:h-10 text-accent mb-2 sm:mb-3" aria-hidden="true" />
              <div data-cinema-stat className="font-bold text-primary-foreground text-xl sm:text-2xl mb-1">{COMPANY.foundingYear}</div>
              <p className="text-primary-foreground/80 text-sm">Ano de início da atuação</p>
            </div>
            <div data-cinema-card className="bg-primary-foreground/5 rounded-2xl p-3 sm:p-5 border border-primary-foreground/10">
              <MapPin className="w-7 h-7 sm:w-10 sm:h-10 text-warning mb-2 sm:mb-3" aria-hidden="true" />
              <div data-cinema-stat className="font-bold text-primary-foreground text-xl sm:text-2xl mb-1">Curitiba</div>
              <p className="text-primary-foreground/80 text-sm">E região metropolitana</p>
            </div>
            <div data-cinema-card className="bg-primary-foreground/5 rounded-2xl p-3 sm:p-5 border border-primary-foreground/10">
              <Users className="w-7 h-7 sm:w-10 sm:h-10 text-accent mb-2 sm:mb-3" aria-hidden="true" />
              <div data-cinema-stat className="font-bold text-primary-foreground text-xl sm:text-2xl mb-1">Brasil</div>
              <p className="text-primary-foreground/80 text-sm">Rede de prestadores parceiros</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>;
}
