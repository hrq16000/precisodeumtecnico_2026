import { useEffect, useRef, useState, useCallback } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MapPin,
  RotateCcw,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LOCATION_UPDATED_EVENT, useUserRegion } from "@/hooks/useUserRegion";
import { useLocation } from "@/lib/router-compat";
import { reverseGeocode } from "@/lib/reverseGeocode";
import { accuracyBucket, trackLocationEvent } from "@/lib/locationTelemetry";
import {
  FULL_LOCATION_KEY as KEY,
  REGION_LOCATION_KEY as REGION_KEY,
  LEGACY_REVERSE_CACHE_KEY,
  OPEN_SMART_LOCATION_EVENT,
  normalizeUf,
  readFullLocation,
  readRegionLocation,
  writeFullLocation,
  type StoredLocation,
} from "@/lib/locationStorage";

// Abertura e consulta de O.S. já têm fluxo e dados próprios; não interromper
// o preenchimento, o comprovante ou a consulta por protocolo com um popup global.
const BLOCKED_PATHS = [
  "/admin",
  "/auth",
  "/diagnostics",
  "/precos",
  "/abrir-os",
  "/ordem-de-servico",
  "/consultar-os",
  "/status-os",
  "/status-da-ordem-de-servico",
];

export function SmartLocationPrompt() {
  const { region } = useUserRegion();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [gpsWarning, setGpsWarning] = useState<string | null>(null);
  const [gpsSuccess, setGpsSuccess] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [form, setForm] = useState<StoredLocation>({});

  // Unconfirmed corrections stay in component memory only, including after Escape/outside click.
  const draftDirty = useRef(false);
  const request = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const cancelGps = useCallback(() => {
    request.current++;
    controller.current?.abort();
    controller.current = null;
  }, []);

  const blocked = BLOCKED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  useEffect(() => {
    if (blocked) {
      cancelGps();
      setGpsLoading(false);
      setOpen(false);
      return;
    }
    const openPrompt = () => {
      if (document.querySelector('[role="dialog"]')) return;
      cancelGps();
      trigger.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      if (!draftDirty.current) {
        const stored = readFullLocation() ?? readRegionLocation();
        setForm(
          stored ??
            (region.source === "default"
              ? {}
              : {
                  city: region.city,
                  uf: region.region,
                  source: region.source,
                }),
        );
      }
      setGpsError(null);
      setGpsWarning(null);
      setGpsSuccess(false);
      setGpsLoading(false);
      setConfirmReset(false);
      setOpen(true);
      trackLocationEvent("prompt_shown", { source: region.source });
    };
    window.addEventListener(OPEN_SMART_LOCATION_EVENT, openPrompt);
    return () =>
      window.removeEventListener(OPEN_SMART_LOCATION_EVENT, openPrompt);
  }, [blocked, region.city, region.region, region.source, cancelGps]);
  useEffect(() => {
    setOpen(false);
    setGpsLoading(false);
    return () => cancelGps();
  }, [pathname, cancelGps]);

  const persist = (payload: StoredLocation) => {
    const safe = writeFullLocation({
      ...payload,
      savedAt: new Date().toISOString(),
    });
    if (!safe) return;
    try {
      window.dispatchEvent(new Event(LOCATION_UPDATED_EVENT));
    } catch {
      /* noop */
    }
    trackLocationEvent("location_persisted", {
      source: safe.source,
      has_city: !!safe.city,
      has_neighborhood: !!safe.neighborhood,
      has_address: !!safe.street,
      has_coords: false,
    });
  };

  const save = () => {
    const uf = normalizeUf(form.uf);
    if (!form.city?.trim() || !uf) return;
    cancelGps();
    setGpsLoading(false);
    const source = form.source === "gps" ? "gps" : "manual";
    persist({ ...form, uf, source });
    draftDirty.current = false;
    trackLocationEvent("manual_save", { source, has_city: true });
    setOpen(false);
  };

  const useGps = () => {
    cancelGps();
    setGpsError(null);
    setGpsWarning(null);
    setGpsSuccess(false);
    if (!("geolocation" in navigator)) {
      setGpsError(
        "Geolocalização indisponível neste navegador. Preencha manualmente.",
      );
      trackLocationEvent("gps_error", {
        reason: "unavailable",
        fallback: "manual",
      });
      return;
    }
    const id = request.current;
    const initial = JSON.stringify(readFullLocation());
    const active = () => request.current === id;
    const newerManual = () => {
      const now = readFullLocation();
      return now?.source === "manual" && JSON.stringify(now) !== initial;
    };
    const ctl = new AbortController();
    controller.current = ctl;
    trackLocationEvent("gps_request");
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        if (!active()) return;
        trackLocationEvent("gps_success", {
          accuracy_bucket: accuracyBucket(pos.coords.accuracy),
        });
        const result = await reverseGeocode(
          pos.coords.latitude,
          pos.coords.longitude,
          { signal: ctl.signal },
        );
        if (!active()) return;
        setGpsLoading(false);
        controller.current = null;
        if (newerManual()) return;
        if (!result.ok || !result.data) {
          setGpsWarning(
            "Não foi possível confirmar a cidade pelo GPS. Confira a sugestão da rede ou ajuste manualmente.",
          );
          trackLocationEvent("reverse_geocode_fail", {
            duration_ms: result.durationMs,
            status: result.status,
            reason: result.reason,
            fallback: "manual",
            has_coords: false,
          });
          return;
        }
        // Do not persist or infer bairro, rua, número or CEP from coordinates.
        // Preserve an explicit address only if the visitor's municipality stayed the same.
        const sameCity =
          form.city?.trim().toLocaleLowerCase("pt-BR") ===
            result.data.city.toLocaleLowerCase("pt-BR") &&
          normalizeUf(form.uf) === result.data.uf;
        const keepManual = sameCity && form.source === "manual";
        const next: StoredLocation = keepManual
          ? {
              ...form,
              city: result.data.city,
              uf: result.data.uf,
              source: "manual",
            }
          : { city: result.data.city, uf: result.data.uf, source: "gps" };
        setForm(next);
        // A deliberate GPS request may save a municipality, but never confirms
        // an unsubmitted manual draft (especially an optional street address).
        if (!draftDirty.current) persist(next);
        setGpsSuccess(true);
        trackLocationEvent("reverse_geocode_ok", {
          from_cache: false,
          duration_ms: result.durationMs,
          status: result.status,
          has_city: true,
          has_neighborhood: !!next.neighborhood,
        });
      },
      (err) => {
        if (!active()) return;
        setGpsLoading(false);
        controller.current = null;
        const denied = err.code === err.PERMISSION_DENIED;
        const timeout = err.code === err.TIMEOUT;
        setGpsError(
          denied
            ? "Permissão negada. Preencha manualmente sua cidade e bairro."
            : "Não foi possível obter sua localização. Preencha manualmente.",
        );
        trackLocationEvent(denied ? "gps_denied" : "gps_error", {
          error: String(err.code),
          reason: denied
            ? "denied"
            : timeout
              ? "timeout"
              : "position_unavailable",
          fallback: "manual",
        });
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 0 },
    );
  };

  const updateField = (patch: Partial<StoredLocation>) => {
    draftDirty.current = true;
    cancelGps();
    setGpsLoading(false);
    setGpsSuccess(false);
    setGpsError(null);
    setGpsWarning(null);
    setForm((prev) => {
      const changedCity =
        (patch.city !== undefined && patch.city !== prev.city) ||
        (patch.uf !== undefined && patch.uf !== prev.uf);
      return {
        ...prev,
        ...(changedCity
          ? {
              neighborhood: undefined,
              street: undefined,
              number: undefined,
              complement: undefined,
            }
          : {}),
        ...patch,
        source: "manual",
      };
    });
    trackLocationEvent("manual_edit", { source: "manual" });
  };

  const resetLocation = () => {
    draftDirty.current = false;
    cancelGps();
    setGpsLoading(false);
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(REGION_KEY);
      localStorage.removeItem(LEGACY_REVERSE_CACHE_KEY);
    } catch {
      /* noop */
    }
    try {
      window.dispatchEvent(new Event(LOCATION_UPDATED_EVENT));
    } catch {
      /* noop */
    }
    trackLocationEvent("location_reset", { fallback: "ip" });
    setForm({});
    setGpsSuccess(false);
    setGpsError(null);
    setGpsWarning(null);
    setConfirmReset(false);
    setOpen(false);
  };
  const dismiss = () => {
    cancelGps();
    setGpsLoading(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? setOpen(v) : dismiss())}>
      <DialogContent
        className="sm:max-w-md"
        data-testid="smart-location-dialog"
        onCloseAutoFocus={(event) => {
          if (trigger.current?.isConnected) {
            event.preventDefault();
            trigger.current.focus();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Onde você está?
          </DialogTitle>
          <DialogDescription>
            Confirme sua localização para agilizarmos o atendimento e o
            orçamento. A localização automática identifica somente seu município
            e UF. Endereço é opcional e deve ser informado por você.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <Button
              type="button"
              variant="outline"
              onClick={useGps}
              disabled={gpsLoading}
              className="w-full"
              data-testid="smart-location-gps"
            >
              {gpsLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <MapPin className="w-4 h-4 mr-2" />
              )}
              {gpsLoading
                ? "Detectando..."
                : "Usar GPS se a cidade estiver incorreta"}
            </Button>
          </div>
          {gpsSuccess && (
            <p
              className="col-span-2 flex items-center gap-2 text-xs text-green-600"
              data-testid="smart-location-success"
              role="status"
            >
              <CheckCircle2 className="w-4 h-4" />
              {draftDirty.current
                ? "Cidade e UF detectadas. Confirme para salvar."
                : "Cidade e UF detectadas e salvas."}
            </p>
          )}
          {gpsSuccess && (
            <p
              className="col-span-2 text-xs text-muted-foreground"
              data-testid="smart-location-accuracy"
            >
              Localização aproximada, sem endereço inferido.
            </p>
          )}
          {gpsWarning && (
            <p
              className="col-span-2 flex items-center gap-2 text-xs text-amber-600"
              data-testid="smart-location-warning"
              role="status"
            >
              <AlertTriangle className="w-4 h-4" /> {gpsWarning}
            </p>
          )}
          {gpsError && (
            <p
              className="col-span-2 text-xs text-destructive"
              data-testid="smart-location-error"
              role="alert"
            >
              {gpsError}
            </p>
          )}
          <label className="col-span-2 text-xs text-muted-foreground">
            Cidade
          </label>
          <Input
            data-testid="smart-location-city"
            className="col-span-2"
            value={form.city ?? ""}
            onChange={(e) => updateField({ city: e.target.value })}
            placeholder="Cidade"
          />
          <Input
            value={form.uf ?? ""}
            onChange={(e) =>
              updateField({ uf: e.target.value.toUpperCase().slice(0, 2) })
            }
            placeholder="UF"
            maxLength={2}
          />
          <Input
            data-testid="smart-location-neighborhood"
            value={form.neighborhood ?? ""}
            onChange={(e) => updateField({ neighborhood: e.target.value })}
            placeholder="Bairro"
          />
          <Input
            className="col-span-2"
            data-testid="smart-location-street"
            value={form.street ?? ""}
            onChange={(e) => updateField({ street: e.target.value })}
            placeholder="Rua (opcional)"
          />
          <Input
            value={form.number ?? ""}
            onChange={(e) => updateField({ number: e.target.value })}
            placeholder="Número"
          />
          <Input
            value={form.complement ?? ""}
            onChange={(e) => updateField({ complement: e.target.value })}
            placeholder="Complemento"
          />
        </div>

        <DialogFooter className="gap-2 flex-wrap">
          {!confirmReset ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setConfirmReset(true)}
              data-testid="smart-location-reset"
              className="mr-auto text-xs"
            >
              <RotateCcw className="w-3 h-3 mr-1" /> Redefinir localização
            </Button>
          ) : (
            <div
              className="mr-auto flex items-center gap-2 text-xs"
              data-testid="smart-location-reset-confirm"
            >
              <span className="text-muted-foreground">Confirmar reset?</span>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={resetLocation}
              >
                Sim
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setConfirmReset(false)}
              >
                Não
              </Button>
            </div>
          )}
          <Button variant="ghost" onClick={dismiss}>
            Agora não
          </Button>
          <Button
            onClick={save}
            disabled={!form.city?.trim() || !normalizeUf(form.uf)}
          >
            {gpsSuccess && !draftDirty.current ? "Fechar" : "Confirmar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
