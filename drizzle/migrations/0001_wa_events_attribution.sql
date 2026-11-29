ALTER TABLE public.wa_bypass_events
  ADD COLUMN utm_source text,
  ADD COLUMN utm_medium text,
  ADD COLUMN utm_campaign text,
  ADD COLUMN referrer_host text,
  ADD COLUMN channel text;

DROP POLICY IF EXISTS "anyone can insert wa audit event" ON public.wa_bypass_events;
CREATE POLICY "anyone can insert wa audit event" ON public.wa_bypass_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  kind = ANY (ARRAY['whatsapp'::text, 'phone'::text])
  AND (source IS NULL OR length(source) <= 120)
  AND (href IS NULL OR length(href) <= 2048)
  AND (category IS NULL OR length(category) <= 80)
  AND (page_path IS NULL OR length(page_path) <= 2048)
  AND (user_agent IS NULL OR length(user_agent) <= 500)
  AND (session_id IS NULL OR length(session_id) <= 128)
  AND (utm_source IS NULL OR length(utm_source) <= 100)
  AND (utm_medium IS NULL OR length(utm_medium) <= 100)
  AND (utm_campaign IS NULL OR length(utm_campaign) <= 150)
  AND (referrer_host IS NULL OR length(referrer_host) <= 255)
  AND (channel IS NULL OR channel = ANY (ARRAY['direto','organico','pago','social','referencia','email','outro']))
);

CREATE INDEX IF NOT EXISTS wa_bypass_events_created_at_idx ON public.wa_bypass_events (created_at DESC);