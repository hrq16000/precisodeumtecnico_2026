CREATE TABLE public.catalog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{1,80}$'),
  description text CHECK (char_length(description) <= 1000),
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.catalog_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.catalog_categories(id) ON DELETE SET NULL,
  media_type text NOT NULL CHECK (media_type IN ('image','video')),
  storage_path text NOT NULL CHECK (char_length(storage_path) <= 500),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  description text CHECK (char_length(description) <= 2000),
  alt_text text CHECK (char_length(alt_text) <= 300),
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX catalog_items_category_idx ON public.catalog_items (category_id, sort_order);

GRANT SELECT ON public.catalog_categories, public.catalog_items TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.catalog_categories, public.catalog_items TO authenticated;
GRANT ALL ON public.catalog_categories, public.catalog_items TO service_role;

ALTER TABLE public.catalog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon reads published categories" ON public.catalog_categories FOR SELECT TO anon USING (published);
CREATE POLICY "Auth reads categories" ON public.catalog_categories FOR SELECT TO authenticated
  USING (published OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins insert categories" ON public.catalog_categories FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update categories" ON public.catalog_categories FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete categories" ON public.catalog_categories FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Anon reads published items" ON public.catalog_items FOR SELECT TO anon USING (published);
CREATE POLICY "Auth reads items" ON public.catalog_items FOR SELECT TO authenticated
  USING (published OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins insert items" ON public.catalog_items FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update items" ON public.catalog_items FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete items" ON public.catalog_items FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Admins upload catalog media" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'catalog-media' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update catalog media" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'catalog-media' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete catalog media" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'catalog-media' AND (select public.has_role((select auth.uid()), 'admin')));