import { describe, expect, it, vi } from "vitest";
import { evaluatePdtHandoffCandidate, PDT_CORE_REFERENCE, type PdtAttestations } from "./pdtHandoffReadiness.server";
const scope={portalId:PDT_CORE_REFERENCE.portalId,environment:"synthetic",requestId:"opaque-fixture"};
const fixture: PdtAttestations={
  ...scope,profileMode:"own-service",profileApproved:true,triageComplete:true,
  termsAccepted:true,termsVersion:"fixture-v1",
  city:{id:"4106902",name:"Curitiba",uf:"PR",ibgeVerified:true},
  canonicalCities:new Map([["4106902",{name:"Curitiba",uf:"PR"}]]),
  lead:{...scope,durable:true,idempotencyConfirmed:true},
  sheet:{...scope,privateVerified:true,deduplicated:true,receiptConfirmed:true},
  channel:{portalId:scope.portalId,environment:scope.environment,profileMode:"own-service",approved:true,serverProtected:true,configured:true},
  evidenceRequired:true,evidenceConfirmed:true,paymentRequired:false,paymentConfirmed:false,
};
const candidate=(over:Partial<PdtAttestations>={})=>({...fixture,...over});
const evaluator=(over:Record<string,unknown>={})=>({commit:PDT_CORE_REFERENCE.commit,
  evaluate:vi.fn(()=>({status:"ready-for-handoff",version:PDT_CORE_REFERENCE.version,
    releaseChannel:true,mayBeginService:false,sheetSynced:true,...over}))});
describe("PDT R3 server-only readiness contract (not runtime wired)",()=>{
  it("requires exact Core commit and profile",()=>{
    expect(evaluatePdtHandoffCandidate(fixture,null).releaseChannel).toBe(false);
    const core=evaluator();
    expect(evaluatePdtHandoffCandidate(fixture,{...core,commit:"wrong"}).releaseChannel).toBe(false);
    expect(evaluatePdtHandoffCandidate(candidate({profileApproved:false}),core).releaseChannel).toBe(false);
    expect(core.evaluate).not.toHaveBeenCalled();
  });
  it("blocks incomplete triage or rejected terms before evaluator",()=>{
    const core=evaluator();
    for(const a of [candidate({triageComplete:false}),candidate({termsAccepted:false}),candidate({termsVersion:""})])
      expect(evaluatePdtHandoffCandidate(a,core).releaseChannel).toBe(false);
    expect(core.evaluate).not.toHaveBeenCalled();
  });
  it("blocks missing, failed and cross-request durable lead",()=>{
    const core=evaluator();
    for(const lead of [null,{...fixture.lead!,durable:false},{...fixture.lead!,idempotencyConfirmed:false},{...fixture.lead!,requestId:"other"},{...fixture.lead!,portalId:"other"}])
      expect(evaluatePdtHandoffCandidate(candidate({lead}),core).releaseChannel).toBe(false);
    expect(core.evaluate).not.toHaveBeenCalled();
  });
  it("requires private receipt on same request and environment, not only an external task",()=>{
    const core=evaluator();
    for(const sheet of [null,{...fixture.sheet!,receiptConfirmed:false},{...fixture.sheet!,privateVerified:false},{...fixture.sheet!,deduplicated:false},{...fixture.sheet!,environment:"production"},{...fixture.sheet!,requestId:"other"}])
      expect(evaluatePdtHandoffCandidate(candidate({sheet}),core).releaseChannel).toBe(false);
    expect(core.evaluate).not.toHaveBeenCalled();
  });
  it("cannot release shared, public or mismatched destination",()=>{
    const core=evaluator();
    for(const channel of [null,{...fixture.channel!,serverProtected:false},{...fixture.channel!,portalId:"other"},{...fixture.channel!,profileMode:"intermediation" as const}])
      expect(evaluatePdtHandoffCandidate(candidate({channel}),core).releaseChannel).toBe(false);
    expect(core.evaluate).not.toHaveBeenCalled();
  });
  it("passes a minimal versioned Core payload and returns no destination or request ID",()=>{
    const core=evaluator();
    const r=evaluatePdtHandoffCandidate(fixture,core);
    expect(r).toEqual({status:"ready-for-handoff",releaseChannel:true,mayBeginService:false});
    expect(core.evaluate).toHaveBeenCalledWith(expect.objectContaining({profile:expect.objectContaining({mode:"own-service",policyVersion:PDT_CORE_REFERENCE.version}),city:fixture.city,canonicalCities:fixture.canonicalCities}));
    expect(JSON.stringify(core.evaluate.mock.calls)).not.toContain(scope.requestId);
    expect(JSON.stringify(r)).not.toContain(scope.requestId);
  });
  it("honors Core negative/unknown results and preserves pending states",()=>{
    for(const x of [{releaseChannel:false},{version:"older"},{sheetSynced:false},{mayBeginService:true},{status:"unknown"}])
      expect(evaluatePdtHandoffCandidate(fixture,evaluator(x)).releaseChannel).toBe(false);
    for(const status of ["awaiting-evidence","awaiting-payment"])
      expect(evaluatePdtHandoffCandidate(fixture,evaluator({status})).status).toBe(status);
    expect(evaluatePdtHandoffCandidate(fixture,{commit:PDT_CORE_REFERENCE.commit,evaluate:()=>{throw new Error("offline")}}).releaseChannel).toBe(false);
  });
});
