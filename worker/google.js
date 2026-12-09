const googleClientId = '431860882986-41vbulvig3a5cf5vu3is88bn08r5m4kh.apps.googleusercontent.com';
const sessionCookie = '__Host-tft-google';
const nonceCookie = '__Host-tft-nonce';
const sessionLifetime = 30 * 24 * 60 * 60;
const secureCookie = (name,value,maxAge) => `${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
const readCookie = (request,name) => (request.headers.get('Cookie') || '').split(';').map(part => part.trim()).find(part => part.startsWith(name+'='))?.slice(name.length+1);
const googleRandom = () => Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const digestToken = async value => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('');
const sameOrigin = request => request.headers.get('origin') === new URL(request.url).origin && request.headers.get('sec-fetch-site') !== 'cross-site';
const nowSeconds = () => Math.floor(Date.now()/1000);
let googleKeys = {expires:0,keys:[]};

async function googleSession(request,env) {
  const token = readCookie(request,sessionCookie);
  if (!env.DB || !/^[a-f0-9]{64}$/.test(token || '')) return null;
  return env.DB.prepare('SELECT owner_id FROM google_sessions WHERE token_hash = ? AND revoked = 0 AND expires_at > ?').bind(await digestToken(token),nowSeconds()).first();
}

function googleBytes(value) {
  if (!/^[\w-]+$/.test(value)) throw Error('invalid token encoding');
  return Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
}

async function verifyGoogleCredential(credential,nonce) {
  if (typeof credential !== 'string' || credential.length > 12000) throw Error('invalid token');
  const parts = credential.split('.');
  if (parts.length !== 3) throw Error('invalid token');
  const [header,payload,signature] = parts;
  const parse = part => JSON.parse(new TextDecoder().decode(googleBytes(part)));
  const {alg,kid} = parse(header);
  const claims = parse(payload);
  if (alg !== 'RS256' || typeof kid !== 'string' || claims.aud !== googleClientId ||
      !['accounts.google.com','https://accounts.google.com'].includes(claims.iss) ||
      !Number.isSafeInteger(claims.exp) || claims.exp <= nowSeconds() ||
      !Number.isSafeInteger(claims.iat) || Math.abs(claims.iat-nowSeconds()) > 600 ||
      claims.nonce !== nonce || !/^[\w-]{1,255}$/.test(claims.sub || '')) throw Error('invalid claims');
  if (googleKeys.expires <= nowSeconds()) {
    const response = await fetch('https://www.googleapis.com/oauth2/v3/certs',{signal:AbortSignal.timeout(6000)});
    if (!response.ok) throw Error('keys unavailable');
    googleKeys = {keys:(await response.json()).keys,expires:nowSeconds()+300};
  }
  const jwk = googleKeys.keys.find(key => key.kid === kid && key.kty === 'RSA' && key.alg === 'RS256');
  if (!jwk) throw Error('unknown key');
  const key = await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,googleBytes(signature),new TextEncoder().encode(header+'.'+payload))) throw Error('invalid signature');
  return 'google:' + claims.sub;
}

async function googleAuth(request,env,path) {
  if (!env.DB) return accountJson({error:'storage_unavailable'},503);
  if (request.method !== 'POST') return accountJson({error:'method_not_allowed'},405);
  if (!sameOrigin(request)) return accountJson({error:'forbidden_origin'},403);
  if (path === '/api/google/challenge') {
    const nonce = googleRandom();
    const response = accountJson({clientId:googleClientId,nonce});
    response.headers.append('Set-Cookie',secureCookie(nonceCookie,nonce,300));
    return response;
  }
  try {
    const token = readCookie(request,sessionCookie);
    if (path === '/api/google/logout') {
      if (/^[a-f0-9]{64}$/.test(token || '')) await env.DB.prepare('UPDATE google_sessions SET revoked = 1 WHERE token_hash = ?').bind(await digestToken(token)).run();
      const response = accountJson({ok:true});
      response.headers.append('Set-Cookie',secureCookie(sessionCookie,'',0));
      return response;
    }
    const nonce = readCookie(request,nonceCookie);
    if (!/^[a-f0-9]{64}$/.test(nonce || '') || request.headers.get('content-type')?.split(';')[0] !== 'application/json') return accountJson({error:'invalid_challenge'},400);
    const {credential} = await readBuildPayload(request);
    const owner = await verifyGoogleCredential(credential,nonce);
    const session = googleRandom();
    const statements = [
      env.DB.prepare('DELETE FROM google_sessions WHERE expires_at <= ?').bind(nowSeconds()),
      env.DB.prepare('INSERT INTO google_sessions (token_hash, owner_id, nonce, expires_at) VALUES (?, ?, ?, ?)').bind(await digestToken(session),owner,nonce,nowSeconds()+sessionLifetime),
    ];
    if (/^[a-f0-9]{64}$/.test(token || '')) statements.push(env.DB.prepare('UPDATE google_sessions SET revoked = 1 WHERE token_hash = ?').bind(await digestToken(token)));
    await env.DB.batch(statements);
    const response = accountJson({ok:true});
    response.headers.append('Set-Cookie',secureCookie(sessionCookie,session,sessionLifetime));
    response.headers.append('Set-Cookie',secureCookie(nonceCookie,'',0));
    return response;
  } catch {
    return accountJson({error:'google_auth_failed'},401);
  }
}
