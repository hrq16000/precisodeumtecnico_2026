CREATE POLICY "Admins read catalog media" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'catalog-media' AND (select public.has_role((select auth.uid()), 'admin')));