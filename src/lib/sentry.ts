/**
 * Sentry init — opcional.
 * - Ativa somente se `VITE_SENTRY_DSN` estiver definido no build.
 * - Sem DSN, mantém stub inerte (não quebra build/dev).
 * - Sampling: 100% em dev, 10% em produção.
 * - Sem PII: query string removida, breadcrumbs de console filtradas.
 */
import { triageQualificationTags } from "./triageTelemetry";

type SentrySdk = typeof import("@sentry/react");

const DSN = (import.meta.env.VITE_SENTRY_DSN as string | undefined)?.trim();
const ENV = import.meta.env.MODE ?? "development";
const RELEASE =
  (import.meta.env.VITE_APP_VERSION as string | undefined) ?? undefined;

let sdk: SentrySdk | null = null;
let starting: Promise<SentrySdk | null> | null = null;
let pendingCaptures = 0;
const MAX_PENDING_CAPTURES = 20;

export function initSentry(): void {
  if (sdk || starting || !DSN) return;
  // Sem DSN, nem mesmo o chunk do SDK é carregado no browser.
  // Com DSN, iniciar imediatamente sem bloquear o bundle principal.
  starting = import("@sentry/react")
    .then((Sentry) => {
      Sentry.init({
        dsn: DSN,
        environment: ENV,
        release: RELEASE,
        integrations: [
          Sentry.browserTracingIntegration(),
        ],
        tracesSampleRate: ENV === "production" ? 0.1 : 1.0,
        sendDefaultPii: false,
        // Alertas críticos (configurados no dashboard Sentry → Alerts):
        //   1) "Critical error spike" → notifica Slack/Email quando
        //      `event.count():>10 in 5m` com `level:error OR level:fatal`.
        //   2) "Chunk load failure" → filtro `message:*Loading chunk*`
        //      OR `message:*Failed to fetch dynamically imported*`.
        //   Ambos usam as tags `route` e `environment` (env já é nativa)
        //   emitidas abaixo para roteamento por owner/página.
        beforeSend(event) {
          try {
            if (event.request?.url) {
              event.request.url = event.request.url.split("?")[0];
            }
            if (event.user) {
              // Nunca envia dados do usuário.
              delete event.user.email;
              delete event.user.ip_address;
              delete event.user.username;
            }
            // Tag `route` para roteamento de alertas por página.
            if (typeof window !== "undefined") {
              event.tags = {
                ...(event.tags ?? {}),
                route: window.location.pathname,
              };
            }
            // Marca erros de hidratação/chunk como críticos → dispara alerta #2.
            const msg = event.message ?? event.exception?.values?.[0]?.value ?? "";
            if (/Loading chunk|dynamically imported|ChunkLoadError|hydrat/i.test(msg)) {
              event.level = "error";
              event.tags = { ...(event.tags ?? {}), failure_kind: "chunk_or_hydration" };
            }
          } catch {
            /* noop */
          }
          return event;
        },
        beforeBreadcrumb(breadcrumb) {
          // Ignora breadcrumbs de console.log ruidosas
          if (breadcrumb.category === "console" && breadcrumb.level === "log") {
            return null;
          }
          return breadcrumb;
        },
      });
      sdk = Sentry;
      return Sentry;
    })
    .catch(() => null) // Nunca deixa o Sentry derrubar o app.
    .finally(() => {
      starting = null;
    });
}

// Capturas durante o carregamento inicial são encaminhadas após init;
// fila curta, em memória, sem persistir dados e sem bloquear a navegação.
function withSdk(action: (Sentry: SentrySdk) => void): void {
  const invoke = (client: SentrySdk) => {
    try {
      action(client);
    } catch {
      /* noop */
    }
  };
  if (sdk) {
    invoke(sdk);
    return;
  }
  if (!starting || pendingCaptures >= MAX_PENDING_CAPTURES) return;
  pendingCaptures += 1;
  void starting.then((client) => {
    pendingCaptures -= 1;
    if (client) invoke(client);
  });
}

export function captureHandledError(err: unknown, context?: Record<string, unknown>): void {
  withSdk((Sentry) => {
    Sentry.captureException(err, context ? { extra: context } : undefined);
  });
}

/** Registra somente IDs categóricos conhecidos; dados do contato não pertencem ao Sentry. */
export function captureTriageQualification(q: {
  firstName?: string;
  neighborhood?: string;
  symptom?: string;
  pageUrl?: string;
  urgency?: string;
  category?: string;
  route?: string;
}): void {
  const safe = triageQualificationTags(q);
  withSdk((Sentry) => {
    Sentry.setTags({
      triage_category: safe.category ?? "unknown",
      triage_urgency: safe.urgency ?? "unknown",
      triage_route: safe.route ?? "unknown",
    });
    Sentry.addBreadcrumb({
      category: "triage",
      level: "info",
      message: "triage_qualification",
      data: safe,
    });
  });
}
