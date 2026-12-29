// TITAN t'appelle · serveur de notifications pour CLB Voix
// Cloudflare Workers, offre gratuite. Aucune clé à copier : le serveur crée ses propres clés de notification au premier usage.
// À brancher dans le tableau de bord Cloudflare :
//   - une base KV liée sous le nom TITAN
//   - un secret CODE (le code d'accès que tu tapes aussi dans CLB Voix)
//   - un déclencheur Cron "* * * * *" (vérifie chaque minute les appels programmés)

const ORIGIN = "https://charleslebontoh-cloud.github.io";
const CORS = { "Access-Control-Allow-Origin": ORIGIN, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const te = new TextEncoder();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };

async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

/* VAPID keys, made once and kept in KV */
async function vapid(env) {
  let k = await env.TITAN.get("vapid", "json");
  if (!k) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    k = { priv: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)) };
    await env.TITAN.put("vapid", JSON.stringify(k));
  }
  return k;
}
async function vapidAuth(endpoint, k) {
  const h = b64u(te.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const p = b64u(te.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: ORIGIN + "/clb-pharmacies/voix/" })));
  const key = await crypto.subtle.importKey("jwk", k.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, te.encode(h + "." + p));
  return `vapid t=${h}.${p}.${b64u(sig)}, k=${k.pub}`;
}

/* RFC 8291 payload encryption (aes128gcm) */
export async function encrypt(sub, text) {
  const uaPub = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, ecdh);
  const ikm = await hmac(prkKey, cat(te.encode("WebPush: info\0"), uaPub, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, te.encode("Content-Encoding: aes128gcm\0\x01"))).slice(0, 16);
  const nonce = (await hmac(prk, te.encode("Content-Encoding: nonce\0\x01"))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(te.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub, ct);
}

async function ring(env, texte) {
  const k = await vapid(env);
  const subs = (await env.TITAN.get("subs", "json")) || [];
  const msg = JSON.stringify({ title: "📞 TITAN t'appelle", body: texte || "Djo veut te parler.", url: "./?appel=1&m=" + encodeURIComponent(texte || "") });
  let ok = 0; const keep = []; const errs = [];
  for (const s of subs) {
    try {
      const r = await fetch(s.endpoint, { method: "POST", headers: { Authorization: await vapidAuth(s.endpoint, k), TTL: "300", Urgency: "high", "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream" }, body: await encrypt(s, msg) });
      if (r.status === 404 || r.status === 410) continue; // abonnement périmé : on l'oublie
      keep.push(s);
      if (r.ok) ok++; else errs.push(r.status + " " + (await r.text()).slice(0, 120));
    } catch (e) { keep.push(s); errs.push(String(e).slice(0, 120)); }
  }
  if (keep.length !== subs.length) await env.TITAN.put("subs", JSON.stringify(keep));
  return { envoyes: ok, appareils: keep.length, erreurs: errs };
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const path = new URL(req.url).pathname;
    if (!env.TITAN || !env.CODE) return json({ erreur: "Serveur pas encore branché : il manque la base KV TITAN ou le secret CODE." }, 500);
    if (req.method === "GET" && path === "/cle") return json({ cle: (await vapid(env)).pub });
    if (req.method !== "POST") return json({ ok: true, service: "TITAN t'appelle" });
    let b = {}; try { b = await req.json(); } catch {}
    if (b.code !== env.CODE) return json({ erreur: "Code d'accès incorrect." }, 401);
    const texte = String(b.texte || "").slice(0, 200);
    if (path === "/abonner") {
      const s = b.abonnement;
      if (!s || !s.endpoint || !s.keys || !s.keys.p256dh || !s.keys.auth) return json({ erreur: "Abonnement invalide." }, 400);
      const subs = ((await env.TITAN.get("subs", "json")) || []).filter(x => x.endpoint !== s.endpoint);
      subs.push({ endpoint: s.endpoint, keys: s.keys, depuis: Date.now() });
      await env.TITAN.put("subs", JSON.stringify(subs.slice(-5)));
      return json({ ok: true, appareils: Math.min(subs.length, 5) });
    }
    if (path === "/appeler") return json({ ok: true, ...(await ring(env, texte)) });
    if (path === "/programmer") {
      const quand = Number(b.quand);
      if (!quand || quand < Date.now() - 60000) return json({ erreur: "Heure invalide ou déjà passée." }, 400);
      const plan = (await env.TITAN.get("plan", "json")) || [];
      const id = crypto.randomUUID().slice(0, 8);
      plan.push({ id, quand, texte });
      plan.sort((a, z) => a.quand - z.quand);
      await env.TITAN.put("plan", JSON.stringify(plan.slice(0, 50)));
      return json({ ok: true, id, plan });
    }
    if (path === "/liste") return json({ ok: true, plan: (await env.TITAN.get("plan", "json")) || [] });
    if (path === "/annuler") {
      const plan = ((await env.TITAN.get("plan", "json")) || []).filter(x => x.id !== b.id);
      await env.TITAN.put("plan", JSON.stringify(plan));
      return json({ ok: true, plan });
    }
    return json({ erreur: "Adresse inconnue." }, 404);
  },
  async scheduled(event, env, ctx) {
    if (!env.TITAN) return;
    const plan = (await env.TITAN.get("plan", "json")) || [];
    const now = Date.now();
    const due = plan.filter(x => x.quand <= now);
    if (!due.length) return;
    await env.TITAN.put("plan", JSON.stringify(plan.filter(x => x.quand > now)));
    for (const x of due) await ring(env, x.texte);
  }
};
