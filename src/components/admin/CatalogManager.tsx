import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, Eye, EyeOff, Upload } from "lucide-react";

type Category = { id: string; name: string; slug: string; published: boolean; sort_order: number };
type Item = {
  id: string; category_id: string | null; media_type: string; storage_path: string;
  title: string; alt_text: string | null; published: boolean; sort_order: number;
};

const BUCKET = "catalog-media";
const MAX_BYTES = 50 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"];

export function slugify(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

export function CatalogManager() {
  const { toast } = useToast();
  const [cats, setCats] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [catName, setCatName] = useState("");
  const [title, setTitle] = useState("");
  const [alt, setAlt] = useState("");
  const [catId, setCatId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [filter, setFilter] = useState("");

  const fail = (t: string, e: unknown) =>
    toast({ variant: "destructive", title: t, description: e instanceof Error ? e.message : "Tente novamente." });

  const load = useCallback(async () => {
    setLoading(true);
    const [c, i] = await Promise.all([
      supabase.from("catalog_categories").select("id,name,slug,published,sort_order").order("sort_order").order("name"),
      supabase.from("catalog_items").select("id,category_id,media_type,storage_path,title,alt_text,published,sort_order").order("created_at", { ascending: false }),
    ]);
    if (c.error) fail("Erro ao carregar categorias", c.error);
    if (i.error) fail("Erro ao carregar itens", i.error);
    const list = (i.data ?? []) as Item[];
    setCats((c.data ?? []) as Category[]);
    setItems(list);
    if (list.length) {
      const { data } = await supabase.storage.from(BUCKET).createSignedUrls(list.map((x) => x.storage_path), 600);
      const map: Record<string, string> = {};
      data?.forEach((d) => { if (d.path && d.signedUrl) map[d.path] = d.signedUrl; });
      setPreviews(map);
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { void load(); }, [load]);

  const addCategory = async () => {
    const name = catName.trim();
    const slug = slugify(name);
    if (!name || !slug) return;
    setBusy(true);
    const { error } = await supabase.from("catalog_categories").insert({ name, slug, sort_order: cats.length });
    setBusy(false);
    if (error) { fail("Erro ao criar categoria", error); return; }
    setCatName("");
    void load();
  };

  const upload = async () => {
    if (!file || !title.trim()) return;
    if (!ALLOWED.includes(file.type)) { fail("Formato não aceito", new Error("Use JPG, PNG, WEBP, MP4 ou WEBM.")); return; }
    if (file.size > MAX_BYTES) { fail("Arquivo grande demais", new Error("Limite de 50 MB.")); return; }
    setBusy(true);
    const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    const path = `${crypto.randomUUID()}.${ext}`;
    const up = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
    if (up.error) { setBusy(false); { fail("Erro no envio", up.error); return; } }
    const { error } = await supabase.from("catalog_items").insert({
      title: title.trim().slice(0, 160), alt_text: alt.trim().slice(0, 300) || null,
      category_id: catId || null, storage_path: path,
      media_type: file.type.startsWith("video/") ? "video" : "image",
    });
    setBusy(false);
    if (error) { await supabase.storage.from(BUCKET).remove([path]); { fail("Erro ao salvar item", error); return; } }
    setTitle(""); setAlt(""); setFile(null);
    void load();
  };

  const toggle = async (table: "catalog_items" | "catalog_categories", id: string, published: boolean) => {
    const { error } = await supabase.from(table).update({ published: !published }).eq("id", id);
    if (error) { fail("Erro ao atualizar", error); return; }
    void load();
  };

  const removeItem = async (it: Item) => {
    if (!confirm(`Excluir "${it.title}"?`)) return;
    const { error } = await supabase.from("catalog_items").delete().eq("id", it.id);
    if (error) { fail("Erro ao excluir", error); return; }
    await supabase.storage.from(BUCKET).remove([it.storage_path]);
    void load();
  };

  const removeCat = async (c: Category) => {
    if (!confirm(`Excluir a categoria "${c.name}"? Os itens ficam sem categoria.`)) return;
    const { error } = await supabase.from("catalog_categories").delete().eq("id", c.id);
    if (error) { fail("Erro ao excluir", error); return; }
    void load();
  };

  const shown = filter ? items.filter((i) => i.category_id === filter) : items;
  const catNameOf = (id: string | null) => cats.find((c) => c.id === id)?.name ?? "Sem categoria";

  return (
    <Card className="mb-8">
      <CardHeader><CardTitle>Catálogo: fotos, vídeos e categorias</CardTitle></CardHeader>
      <CardContent className="space-y-6">
        <section aria-labelledby="cat-h" className="space-y-3">
          <h3 id="cat-h" className="font-semibold">Categorias</h3>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input aria-label="Nova categoria" placeholder="Nova categoria" value={catName} maxLength={120} onChange={(e) => setCatName(e.target.value)} />
            <Button onClick={addCategory} disabled={busy || !catName.trim()}>Adicionar categoria</Button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <li key={c.id} className="flex items-center gap-1 rounded-full border px-3 py-1 text-sm">
                <span>{c.name}</span>
                <Button size="icon" variant="ghost" className="h-7 w-7" aria-label={c.published ? `Ocultar ${c.name}` : `Publicar ${c.name}`} onClick={() => toggle("catalog_categories", c.id, c.published)}>
                  {c.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7" aria-label={`Excluir ${c.name}`} onClick={() => removeCat(c)}><Trash2 className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="up-h" className="grid gap-3 sm:grid-cols-2">
          <h3 id="up-h" className="font-semibold sm:col-span-2">Adicionar foto ou vídeo</h3>
          <div className="space-y-1"><Label htmlFor="cat-title">Título</Label><Input id="cat-title" value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="space-y-1"><Label htmlFor="cat-alt">Descrição da imagem (acessibilidade)</Label><Input id="cat-alt" value={alt} maxLength={300} onChange={(e) => setAlt(e.target.value)} /></div>
          <div className="space-y-1"><Label htmlFor="cat-sel">Categoria</Label>
            <select id="cat-sel" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={catId} onChange={(e) => setCatId(e.target.value)}>
              <option value="">Sem categoria</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-1"><Label htmlFor="cat-file">Arquivo (até 50 MB)</Label><Input id="cat-file" type="file" accept={ALLOWED.join(",")} onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></div>
          <Button className="sm:col-span-2" onClick={upload} disabled={busy || !file || !title.trim()}>
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}Enviar para o catálogo
          </Button>
        </section>

        <section aria-labelledby="items-h" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="items-h" className="font-semibold">Itens ({shown.length})</h3>
            <select aria-label="Filtrar por categoria" className="h-9 rounded-md border bg-background px-2 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">Todas as categorias</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : shown.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhum item ainda.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {shown.map((it) => (
                <li key={it.id} className="overflow-hidden rounded-lg border">
                  <div className="aspect-square bg-muted">
                    {previews[it.storage_path] && (it.media_type === "video"
                      ? <video src={previews[it.storage_path]} className="h-full w-full object-cover" controls preload="metadata" />
                      : <img src={previews[it.storage_path]} alt={it.alt_text ?? it.title} className="h-full w-full object-cover" loading="lazy" />)}
                  </div>
                  <div className="space-y-1 p-2">
                    <p className="truncate text-sm font-medium">{it.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{catNameOf(it.category_id)} · {it.published ? "Publicado" : "Rascunho"}</p>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" onClick={() => toggle("catalog_items", it.id, it.published)}>{it.published ? "Ocultar" : "Publicar"}</Button>
                      <Button size="icon" variant="ghost" aria-label={`Excluir ${it.title}`} onClick={() => removeItem(it)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </CardContent>
    </Card>
  );
}
