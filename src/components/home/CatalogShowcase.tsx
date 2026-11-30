import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublicCatalog } from "@/lib/catalog.functions";

/** Vitrine do catálogo administrado no painel. Some por completo quando não há itens publicados. */
export function CatalogShowcase() {
  const fetchCatalog = useServerFn(getPublicCatalog);
  const { data } = useQuery({ queryKey: ["public-catalog"], queryFn: () => fetchCatalog(), staleTime: 30 * 60 * 1000 });
  const [active, setActive] = useState("");
  if (!data || data.items.length === 0) return null;
  const usedCats = data.categories.filter((c) => data.items.some((i) => i.categoryId === c.id));
  const shown = active ? data.items.filter((i) => i.categoryId === active) : data.items;

  return (
    <section className="section-padding bg-background" id="catalogo" aria-labelledby="catalogo-h">
      <div className="container-custom">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 id="catalogo-h" className="mb-3 text-3xl font-bold text-foreground md:text-4xl">Nossos trabalhos</h2>
          <p className="text-lg text-muted-foreground">Fotos e vídeos de atendimentos realizados pela nossa equipe.</p>
        </div>
        {usedCats.length > 1 && (
          <div className="mb-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrar por categoria">
            {[{ id: "", name: "Todos" }, ...usedCats].map((c) => (
              <button key={c.id || "all"} type="button" aria-pressed={active === c.id} onClick={() => setActive(c.id)}
                className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${active === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40"}`}>
                {c.name}
              </button>
            ))}
          </div>
        )}
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((it) => (
            <li key={it.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-square bg-secondary">
                {it.mediaType === "video"
                  ? <video src={it.url} className="h-full w-full object-cover" controls preload="none" playsInline aria-label={it.alt} />
                  : <img src={it.url} alt={it.alt} width={400} height={400} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
              </div>
              <p className="truncate p-3 text-sm font-medium text-card-foreground">{it.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
