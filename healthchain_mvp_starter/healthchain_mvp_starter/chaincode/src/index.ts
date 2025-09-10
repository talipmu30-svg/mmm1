import { Context, Contract } from 'fabric-contract-api';

interface RecordRef {
  recordId: string;
  resourceType: string;
  uri: string;
  sha256: string;
  ownerPatientId: string;
  createdAt?: string;
  createdBy?: string;
  consentScopes: string[];
}

export class HealthChain extends Contract {
  private collection(ctx: Context, name: string) {
    return {
      name,
      get: async (k: string) => ctx.stub.getPrivateData(name, k),
      put: async (k: string, v: any) => ctx.stub.putPrivateData(name, k, Buffer.from(JSON.stringify(v)))
    };
  }

  public async submitRecord(ctx: Context, pdcName: string, key: string, refJson: string) {
    const cid = this.collection(ctx, pdcName);
    const exists = await cid.get(key);
    if (exists && exists.length) throw new Error('Record already exists');
    const ref: RecordRef = JSON.parse(refJson);
    if (!ref.sha256 || !ref.uri || !ref.recordId) throw new Error('Missing fields');
    ref.createdAt = new Date().toISOString();
    ref.createdBy = ctx.clientIdentity.getMSPID();
    await cid.put(key, ref);
    return 'OK';
  }

  public async grantConsent(ctx: Context, pdcName: string, key: string, scope: string) {
    const cid = this.collection(ctx, pdcName);
    const buf = await cid.get(key);
    if (!buf || !buf.length) throw new Error('Not found');
    const ref: RecordRef = JSON.parse(buf.toString());
    if (!ref.consentScopes) ref.consentScopes = [];
    if (!ref.consentScopes.includes(scope)) ref.consentScopes.push(scope);
    await cid.put(key, ref);
    return ref.consentScopes;
  }

  public async revokeConsent(ctx: Context, pdcName: string, key: string, scope: string) {
    const cid = this.collection(ctx, pdcName);
    const buf = await cid.get(key);
    if (!buf || !buf.length) throw new Error('Not found');
    const ref: RecordRef = JSON.parse(buf.toString());
    ref.consentScopes = (ref.consentScopes || []).filter((s) => s !== scope);
    await cid.put(key, ref);
    return ref.consentScopes;
  }

  public async verifyHash(ctx: Context, pdcName: string, key: string, sha256: string) {
    const cid = this.collection(ctx, pdcName);
    const buf = await cid.get(key);
    if (!buf || !buf.length) throw new Error('Not found');
    const ref: RecordRef = JSON.parse(buf.toString());
    return ref.sha256 === sha256;
  }
}
