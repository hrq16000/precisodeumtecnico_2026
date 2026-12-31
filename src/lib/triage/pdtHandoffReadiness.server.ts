/**
 * Candidate R3 server-side contract only. Not wired to any route, CTA or lead.
 * Never accept these attestations from a browser. The future authenticated
 * server adapter must independently establish them from durable records.
 * Core policy is supplied by a version-pinned trusted adapter; not copied.
 */
export const PDT_CORE_REFERENCE = {
  version: "2026-12-31.1",
  commit: "2fd5cb1c7ab872e7368d832b084347285a641ec7",
  portalId: "precisodeumtecnico",
} as const;
type Mode = "own-service" | "intermediation";
type Scope = {
  portalId: string;
  environment: string;
  requestId: string;
};
type TrustedLead = Scope & {
  durable: boolean;
  idempotencyConfirmed: boolean;
};
type TrustedSheet = Scope & {
  privateVerified: boolean;
  deduplicated: boolean;
  receiptConfirmed: boolean;
};
type TrustedChannel = {
  portalId: string;
  environment: string;
  profileMode: Mode;
  approved: boolean;
  serverProtected: boolean;
  configured: boolean;
};
export type PdtAttestations = Scope & {
  profileMode: Mode;
  profileApproved: boolean;
  triageComplete: boolean;
  termsAccepted: boolean;
  termsVersion: string;
  city: { id: string; name: string; uf: string; ibgeVerified: boolean };
  canonicalCities: Map<string, {name: string; uf: string}>;
  lead: TrustedLead | null;
  sheet: TrustedSheet | null;
  channel: TrustedChannel | null;
  evidenceRequired: boolean;
  evidenceConfirmed: boolean;
  paymentRequired: boolean;
  paymentConfirmed: boolean;
};
type CoreResult = {
  status: string;
  version: string;
  releaseChannel: boolean;
  mayBeginService: boolean;
  sheetSynced?: boolean;
};
// Evaluator must be provided by a trusted version-pinned server adapter, not client code.
type CoreEvaluator = {commit: string; evaluate: (attestations: unknown) => CoreResult};
type Decision = {
  status: "blocked" | "ready-for-handoff" | "awaiting-evidence" | "awaiting-payment";
  reason?: string;
  releaseChannel: boolean;
  mayBeginService: false;
};
const blocked = (reason: string): Decision => ({status:"blocked",reason,releaseChannel:false,mayBeginService:false});
const nonempty = (s: unknown): s is string => typeof s === "string" && !!s.trim();
const sameScope = (a: Scope, b: Scope | null) => !!b && a.portalId===b.portalId &&
  a.environment===b.environment && a.requestId===b.requestId;
/** No destination is returned; release is only permission for a later user-initiated action. */
export function evaluatePdtHandoffCandidate(a: PdtAttestations, core: CoreEvaluator | null): Decision {
  if (!a || a.portalId!==PDT_CORE_REFERENCE.portalId ||
      !nonempty(a.environment) || !nonempty(a.requestId) ||
      !["own-service","intermediation"].includes(a.profileMode) || a.profileApproved!==true)
    return blocked("profile-unconfirmed");
  if (!core || core.commit!==PDT_CORE_REFERENCE.commit || typeof core.evaluate!=="function")
    return blocked("core-not-homologated");
  if (a.triageComplete!==true || a.termsAccepted!==true || !nonempty(a.termsVersion))
    return blocked("triage-unconfirmed");
  if (!sameScope(a,a.lead) || a.lead?.durable!==true || a.lead.idempotencyConfirmed!==true)
    return blocked("lead-unconfirmed");
  // Strict receipt until an explicitly approved and proven durable outbox exists.
  if (!sameScope(a,a.sheet) || a.sheet?.privateVerified!==true ||
      a.sheet.deduplicated!==true || a.sheet.receiptConfirmed!==true)
    return blocked("sheet-unconfirmed");
  if (!a.channel || a.channel.portalId!==a.portalId || a.channel.environment!==a.environment ||
      a.channel.profileMode!==a.profileMode || a.channel.approved!==true ||
      a.channel.configured!==true || a.channel.serverProtected!==true)
    return blocked("channel-unconfirmed");
  try {
    const result=core.evaluate({
      portalId:a.portalId,environment:a.environment,
      profile:{mode:a.profileMode,policyVersion:PDT_CORE_REFERENCE.version,handoffApproved:true},
      city:a.city,canonicalCities:a.canonicalCities,triageComplete:a.triageComplete,
      termsAccepted:a.termsAccepted,termsVersion:a.termsVersion,
      lead:{portalId:a.portalId,environment:a.environment,durable:true,sameRequest:true,idempotencyConfirmed:true},
      sheets:{portalId:a.portalId,environment:a.environment,privateVerified:true,sameRequest:true,deduplicated:true,receiptConfirmed:true},
      channel:{portalId:a.portalId,environment:a.environment,profileMode:a.profileMode,approved:true,configured:true,serverProtected:true},
      evidenceRequired:a.evidenceRequired,evidenceConfirmed:a.evidenceConfirmed,
      paymentRequired:a.paymentRequired,paymentConfirmed:a.paymentConfirmed,
    });
    if(result?.version!==PDT_CORE_REFERENCE.version || result.releaseChannel!==true ||
        result.mayBeginService!==false || result.sheetSynced!==true) return blocked("core-denied");
    const status=result.status;
    if(status!=="ready-for-handoff" && status!=="awaiting-evidence" && status!=="awaiting-payment")
      return blocked("core-invalid-state");
    return {status,releaseChannel:true,mayBeginService:false};
  } catch { return blocked("core-unavailable"); }
}
