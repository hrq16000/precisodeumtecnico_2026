import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Star, Quote, ShieldCheck } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import {
  buildPublishedReviewsSchema,
  formatReviewLocation,
  type PublishedReview,
  REVIEW_PATH,
} from "@/lib/reviews";

export function TestimonialsSection() {
  // Avaliações reais aprovadas no painel e com autorização de publicação.
  // Nada é exibido (nem entra no JSON-LD) sem esses dois requisitos.
  const [approved, setApproved] = useState<PublishedReview[]>([]);
  const [neighborhoodFilter, setNeighborhoodFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [loaded, setLoaded] = useState(false);


  useEffect(() => {
    let active = true;
    supabase
      .from("reviews")
      .select("id,name,city,neighborhood,service,rating,comment,created_at")
      .eq("status", "approved")
      .eq("publish_consent", true)
      .order("created_at", { ascending: false })
      .limit(12)
      .then(({ data }) => {
        if (!active) return;
        if (data) setApproved(data as PublishedReview[]);
        setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const approvedSchema = buildPublishedReviewsSchema(approved);

  // Filtros públicos (bairro / serviço) sobre avaliações aprovadas E autorizadas.
  const neighborhoods = Array.from(
    new Set(approved.map((r) => r.neighborhood).filter(Boolean) as string[]),
  ).sort();
  const services = Array.from(
    new Set(approved.map((r) => r.service).filter(Boolean) as string[]),
  ).sort();
  const visibleApproved = approved.filter((r) => {
    if (neighborhoodFilter !== "all" && (r.neighborhood || "") !== neighborhoodFilter) return false;
    if (serviceFilter !== "all" && (r.service || "") !== serviceFilter) return false;
    return true;
  });


  return <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 block">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            O Que Nossos{" "}
            <span className="text-gradient text-primary-foreground">Clientes Dizem</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Avaliações reais de clientes atendidos pela nossa rede, publicadas somente com autorização de cada cliente.
          </p>
        </div>

        {approvedSchema && (
          <Helmet>
            <script type="application/ld+json">{JSON.stringify(approvedSchema)}</script>
          </Helmet>
        )}

        {approved.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <select
              value={neighborhoodFilter}
              onChange={(e) => setNeighborhoodFilter(e.target.value)}
              aria-label="Filtrar depoimentos por bairro"
              className="h-12 px-3 rounded-lg border border-input bg-background text-sm text-foreground"
            >
              <option value="all">Todos os bairros</option>
              {neighborhoods.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              aria-label="Filtrar depoimentos por serviço"
              className="h-12 px-3 rounded-lg border border-input bg-background text-sm text-foreground"
            >
              <option value="all">Todos os serviços</option>
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}

        {approved.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {visibleApproved.map((r) => (

              <div
                key={r.id}
                data-approved-review
                className="bg-card rounded-2xl p-6 card-shadow border border-primary/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-1" aria-label={`Nota ${r.rating} de 5`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary/20" aria-hidden="true" />
                </div>
                {r.comment && (
                  <p className="text-card-foreground mb-6 leading-relaxed">"{r.comment}"</p>
                )}
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-card-foreground">{r.name}</p>
                  <p className="text-muted-foreground text-sm">{formatReviewLocation(r)}</p>
                  {r.service && (
                    <span className="inline-block mt-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      {r.service}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {loaded && approved.length === 0 && (
          <div data-reviews-empty-state className="mx-auto max-w-xl rounded-2xl border border-border/50 bg-card p-8 text-center card-shadow">
            <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-primary" aria-hidden="true" />
            <h3 className="mb-3 text-xl font-bold text-card-foreground">Prova social auditável, sem depoimentos inventados</h3>
            <Button asChild>
              <Link to={REVIEW_PATH} onClick={() => window.__lovableEvents?.track?.("project.review_cta_clicked", { surface: "home_testimonials" })}>Avaliar meu atendimento</Link>
            </Button>
          </div>
        )}

        {approved.length > 0 && (
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50 card-shadow">
              <ShieldCheck className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-card-foreground font-medium">
                Avaliações aprovadas e publicadas com autorização
              </span>
            </div>
          </div>
        )}
      </div>
    </section>;
}