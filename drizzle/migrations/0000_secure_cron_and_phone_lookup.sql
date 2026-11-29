-- lovable-cron-fallback-reviewed: existing 10-min alert job, same cadence; only adds an auth header
REVOKE EXECUTE ON FUNCTION public.get_service_orders_by_phone(text) FROM PUBLIC, anon, authenticated;

CREATE TABLE public.internal_cron_tokens (
  name text PRIMARY KEY,
  token text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.internal_cron_tokens FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.internal_cron_tokens TO service_role;
ALTER TABLE public.internal_cron_tokens ENABLE ROW LEVEL SECURITY;
INSERT INTO public.internal_cron_tokens (name, token)
VALUES ('triage', encode(extensions.gen_random_bytes(32), 'hex'));

CREATE OR REPLACE FUNCTION public.verify_internal_cron_token(_token text)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT coalesce(length(_token), 0) >= 32 AND EXISTS (
    SELECT 1 FROM public.internal_cron_tokens WHERE name = 'triage' AND token = _token
  )
$$;
REVOKE EXECUTE ON FUNCTION public.verify_internal_cron_token(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.verify_internal_cron_token(text) TO service_role;

SELECT cron.unschedule('triage-media-cleanup-hourly')
  WHERE EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'triage-media-cleanup-hourly');
SELECT cron.schedule(
  'triage-media-cleanup-hourly',
  '15 * * * *',
  $c$
  SELECT net.http_post(
    url := 'https://fqqufspxwujutthpjymh.supabase.co/functions/v1/triage-media-cleanup',
    headers := jsonb_build_object(
      'Content-Type','application/json',
      'apikey','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxcXVmc3B4d3VqdXR0aHBqeW1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MDA5NjcsImV4cCI6MjA4MDM3Njk2N30.9hz5oXC2w9nJ5k3_BJ_xH4IuEkdDTUbqv2Cn9Ggi-Sg',
      'x-internal-cron-token',(SELECT token FROM public.internal_cron_tokens WHERE name = 'triage')
    ),
    body := jsonb_build_object('triggered_at', now())
  );
  $c$
);

SELECT cron.unschedule('triage-media-alerts-10min')
  WHERE EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'triage-media-alerts-10min');
SELECT cron.schedule(
  'triage-media-alerts-10min',
  '*/10 * * * *',
  $c$
  SELECT net.http_post(
    url := 'https://fqqufspxwujutthpjymh.supabase.co/functions/v1/triage-media-alerts',
    headers := jsonb_build_object(
      'Content-Type','application/json',
      'apikey','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxcXVmc3B4d3VqdXR0aHBqeW1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MDA5NjcsImV4cCI6MjA4MDM3Njk2N30.9hz5oXC2w9nJ5k3_BJ_xH4IuEkdDTUbqv2Cn9Ggi-Sg',
      'x-internal-cron-token',(SELECT token FROM public.internal_cron_tokens WHERE name = 'triage')
    ),
    body := jsonb_build_object('triggered_at', now())
  );
  $c$
);