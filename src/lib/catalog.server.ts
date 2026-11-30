import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type PublicCatalogItem = {
  id: string; title: string; alt: string; mediaType: "image" | "video"; url: string; categoryId: string | null;
};
export type PublicCatalog = { categories: { id: string; name: string }[]; items: PublicCatalogItem[] };

/** Só categorias e itens publicados; URLs assinadas curtas, bucket continua privado. */
export async function loadPublicCatalog(): Promise<PublicCatalog> {
  const [c, i] = await Promise.all([
    supabaseAdmin.from("catalog_categories").select("id,name").eq("published", true).order("sort_order").order("name"),
    supabaseAdmin.from("catalog_items").select("id,title,alt_text,media_type,storage_path,category_id")
      .eq("published", true).order("sort_order").order("created_at", { ascending: false }).limit(24),
  ]);
  if (c.error || i.error) {
    console.error("[catalog] load failed", c.error?.code, i.error?.code);
    return { categories: [], items: [] };
  }
  const rows = i.data ?? [];
  if (!rows.length) return { categories: c.data ?? [], items: [] };
  const signed = await supabaseAdmin.storage.from("catalog-media").createSignedUrls(rows.map((r) => r.storage_path), 3600);
  const urls = new Map((signed.data ?? []).map((s) => [s.path, s.signedUrl]));
  const publishedCats = new Set((c.data ?? []).map((x) => x.id));
  const items = rows.flatMap((r) => {
    const url = urls.get(r.storage_path);
    if (!url) return [];
    if (r.category_id && !publishedCats.has(r.category_id)) return [];
    return [{ id: r.id, title: r.title, alt: r.alt_text ?? r.title, url, categoryId: r.category_id,
      mediaType: r.media_type === "video" ? "video" as const : "image" as const }];
  });
  return { categories: c.data ?? [], items };
}
