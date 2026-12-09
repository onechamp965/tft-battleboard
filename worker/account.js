const maxBuildBytes = 512 * 1024;
const maxPlans = 200;
const accountHeaders = {'cache-control':'private, no-store',vary:'Cookie','x-content-type-options':'nosniff'};

function accountJson(data,status = 200) {
  return Response.json(data,{status,headers:accountHeaders});
}

function accountOwner(request) {
  const owner = request.headers.get('oai-authenticated-user-id');
  return owner && request.headers.get('oai-authenticated-user-email') ? owner : null;
}

async function readBuildPayload(request) {
  if (Number(request.headers.get('content-length')) > maxBuildBytes) throw new RangeError();
  if (!request.body) throw new SyntaxError();
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8',{fatal:true});
  const chunks = [];
  let bytes = 0;
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBuildBytes) {
        await reader.cancel();
        throw new RangeError();
      }
      chunks.push(decoder.decode(value,{stream:true}));
    }
    chunks.push(decoder.decode());
    return JSON.parse(chunks.join(''));
  } finally {
    reader.releaseLock();
  }
}

function validBuildCollection(builds) {
  if (!Array.isArray(builds?.plans) || !builds.plans.length || builds.plans.length > maxPlans) return false;
  const ids = new Set();
  const valid = builds.plans.every(plan => {
    if (!plan || typeof plan.id !== 'string' || !/^[\w-]{1,80}$/.test(plan.id) || ids.has(plan.id) ||
        typeof plan.name !== 'string' || !plan.name.trim() || plan.name.length > 35 ||
        !['value','reroll'].includes(plan.folder) || !['','ap','ad','mixed'].includes(plan.type || '')) return false;
    ids.add(plan.id);
    const comp = plan.board;
    return Array.isArray(comp?.board) && comp.board.length === 28 && Array.isArray(comp.augments) &&
      comp.board.every(unit => unit === null || (unit && typeof unit.id === 'string' && Array.isArray(unit.items)));
  });
  return valid && ids.has(builds.activePlanId);
}

async function accountFetch(request,env,path) {
  let google;
  try { google = await googleSession(request,env); }
  catch { return accountJson({error:'storage_unavailable'},503); }
  const owner = google?.owner_id || accountOwner(request);
  const provider = google ? 'google' : 'chatgpt';
  if (path === '/api/account' && request.method === 'GET') return accountJson({signedIn:Boolean(owner),...(owner ? {provider} : {})});
  if (!owner) return accountJson({error:'sign_in_required'},401);
  if (!env.DB) return accountJson({error:'storage_unavailable'},503);
  try {
    const scope = await digestToken('tft-owner:'+owner);
    if (request.method === 'GET') {
      const row = await env.DB.prepare('SELECT revision, payload FROM account_builds WHERE owner_id = ?').bind(owner).first();
      return accountJson({revision:row?.revision || 0,builds:row ? JSON.parse(row.payload) : null,scope});
    }
    if (request.method !== 'PUT' || path !== '/api/my-builds') return accountJson({error:'method_not_allowed'},405);
    if (request.headers.get('origin') !== new URL(request.url).origin ||
        request.headers.get('sec-fetch-site') === 'cross-site') return accountJson({error:'forbidden_origin'},403);
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return accountJson({error:'expected_json'},415);
    let body;
    try { body = await readBuildPayload(request); }
    catch (error) { return accountJson({error:'invalid_payload'},error instanceof RangeError ? 413 : 400); }
    const {revision,builds} = body || {};
    if (!Number.isSafeInteger(revision) || revision < 0 || !validBuildCollection(builds)) {
      return accountJson({error:'invalid_builds'},400);
    }
    if (body.scope !== scope) return accountJson({error:'account_changed'},409);
    const payload = JSON.stringify(builds);
    const result = revision === 0
      ? await env.DB.prepare('INSERT OR IGNORE INTO account_builds (owner_id, revision, payload) VALUES (?, 1, ?)').bind(owner,payload).run()
      : await env.DB.prepare('UPDATE account_builds SET revision = revision + 1, payload = ? WHERE owner_id = ? AND revision = ?').bind(payload,owner,revision).run();
    return result.meta.changes === 1 ? accountJson({revision:revision + 1}) : accountJson({error:'revision_conflict'},409);
  } catch (error) {
    console.error('Account storage failed',error.name);
    return accountJson({error:'storage_unavailable'},503);
  }
}
