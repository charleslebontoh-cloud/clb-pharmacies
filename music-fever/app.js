/* Music Fever · 1.1.2
   Deux pages, un seul script :
   - commande.html : le lien que le gérant envoie à ses clients (choix d'un pack ou besoin décrit) ;
   - index.html    : l'appli du gérant (commandes, cotation, pro forma, planning, paiements, bilan, clients).
   Stockage : base partagée Supabase si config.js est rempli, sinon mode démo dans le navigateur (localStorage). */
"use strict";
const VERSION = "1.1.2";
const MODE = window.MF_MODE === "client" ? "client" : "gerant";
const CFG = window.MF_CONFIG || {};
const REMOTE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
const LS = "mf-demo-v2", LS_SESSION = "mf-session";
const DEMO_WA = "2250000000000"; // numéro factice : le vrai numéro sera mis avec l'accord du gérant

/* ---------- Matériel (stock d'exemple, modifiable dans Réglages) ---------- */
const ITEMS = [
  ["cdouble", "Caisson basse double", 4], ["pcaisson", "Petit caisson basse", 2], ["colonne", "Colonne / line", 6],
  ["satellite", "Satellite", 6], ["retour", "Retour de scène", 6], ["rbatteur", "Caisson + satellite (retour batteur)", 1],
  ["mbal", "Micro baladeur", 8], ["mfil", "Micro à fil", 8], ["mpupitre", "Micro de pupitre", 2],
  ["t8", "Table de mixage 8 pistes", 2], ["t16", "Table de mixage 16 pistes", 1], ["t32", "Table de mixage 32 pistes", 1],
  ["batterie", "Batterie", 1], ["asolo", "Ampli guitare solo", 4], ["abasse", "Ampli guitare basse", 2], ["dj", "DJ Pro", 2],
];
const ITEM = Object.fromEntries(ITEMS.map(([id, n]) => [id, n]));

/* ---------- Les 7 packs (repris des visuels Music Fever) ---------- */
const PACKS = [
  { id: "basic", name: "Basic", price: 75000, color: "#F2A900", ideal: "Anniversaires, baptêmes et événements familiaux",
    items: { pcaisson: 2, satellite: 2, retour: 1, mbal: 2, t8: 1, dj: 1 },
    lines: ["02 petits caissons basse", "02 satellites", "01 retour de scène", "02 micros baladeurs", "01 table de mixage 08 pistes", "01 DJ pro"] },
  { id: "wedding", name: "Wedding", price: 130000, color: "#1E8E3E", ideal: "Cérémonie de mariage de 100 à 200 personnes",
    items: { cdouble: 2, colonne: 2, retour: 2, mbal: 2, dj: 1 },
    lines: ["02 caissons basse double", "02 colonnes", "02 retours de scène", "02 micros baladeurs", "01 DJ Pro"] },
  { id: "memorial", name: "Memorial Service", price: 50000, color: "#E39B00", ideal: "Réception de condoléances à domicile",
    items: { satellite: 2, retour: 1, mfil: 4, mbal: 2, t16: 1 },
    lines: ["02 satellites", "01 retour", "04 micros à fil", "02 micros baladeurs", "01 table de mixage 16 pistes"] },
  { id: "pro", name: "Professionnel", price: 80000, color: "#D81B60", ideal: "Conférences et réunions",
    items: { satellite: 3, mbal: 2, mpupitre: 1, t8: 1 },
    lines: ["03 satellites", "02 micros baladeurs", "01 micro de pupitre", "01 table de mixage 08 pistes"] },
  { id: "backline", name: "Backline", price: 50000, color: "#A3001B", ideal: "Groupe de musiciens",
    items: { batterie: 1, asolo: 4, abasse: 2 }, lines: ["01 batterie", "04 amplis solo", "02 amplis basse"] },
  { id: "musicos", name: "Musicos", price: 200000, color: "#2B6AAE", ideal: "Orchestre en salle ou en public",
    items: { cdouble: 2, colonne: 2, retour: 2, rbatteur: 1, batterie: 1, asolo: 1, abasse: 1, mfil: 2, mbal: 2, t32: 1 },
    lines: ["02 caissons double", "02 colonnes", "02 retours de scène", "01 caisson + satellite pour retour batteur", "01 batterie", "01 ampli guitare solo", "01 ampli guitare basse", "02 micros à fil", "02 micros baladeurs", "01 table de mixage 32 pistes"] },
  { id: "pleinair", name: "Plein air", price: 300000, color: "#C8102E", ideal: "Événement en plein air, environ 300 personnes",
    items: { cdouble: 2, colonne: 4, retour: 2, rbatteur: 1, batterie: 1, asolo: 1, abasse: 1, mfil: 2, mbal: 2, t32: 1 },
    lines: ["02 caissons doubles", "04 colonnes ou 04 lines", "02 retours de scène", "01 caisson + satellite pour retour batteur", "01 batterie", "01 ampli guitare solo", "01 ampli guitare basse", "02 micros à fil pour chœur", "02 micros baladeurs", "01 table de mixage 32 pistes"] },
];
const PACK = Object.fromEntries(PACKS.map(p => [p.id, p]));

const EVENTS = ["Mariage", "Baptême", "Anniversaire", "Réception", "Veillée", "Condoléances / funérailles", "Conférence / réunion", "Concert", "Festival", "Activité d'église", "Autre"];
const SPACES = ["Salle", "Plein air", "Villa / domicile", "Église", "Hôtel", "Autre"];
const ARTISTS = ["Aucun (DJ ou musique d'ambiance)", "Piano uniquement", "Chanteurs seuls", "Groupe / orchestre complet", "Instruments seulement (j'ai déjà la sono)"];
const STATUS = { nouvelle: "Nouvelle", envoyee: "Cotée", acompte: "Confirmée", solde: "Soldée", annulee: "Annulée" };
const STATUS_HELP = { nouvelle: "à coter", envoyee: "pro forma envoyée, en attente d'avance", acompte: "avance reçue", solde: "tout est payé", annulee: "" };
const MODES = ["Wave", "Orange Money", "Espèces", "Virement bancaire"];

/* ---------- Outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fcfa = n => (Math.round(+n || 0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " FCFA";
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const pad = n => String(n).padStart(2, "0");
const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const fromIso = s => { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
const dLong = s => s ? fromIso(s).toLocaleDateString("fr-FR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }) : "";
const dShort = s => s ? fromIso(s).toLocaleDateString("fr-FR") : "";
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
const hh = t => t ? t.replace(":", "h") : "";
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove("on"), 2800); }
function waNum(tel) { let d = String(tel || "").replace(/\D/g, ""); if (d.length === 10) d = "225" + d; return d; }
const clientLink = () => new URL("commande.html", location.href).href.split("#")[0];

/* Montant en lettres (français) */
function enLettres(n) {
  n = Math.round(n); if (n === 0) return "zéro";
  const U = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const D = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
  function c100(x) {
    if (x < 20) return U[x];
    const d = Math.floor(x / 10), u = x % 10;
    if (d === 7 || d === 9) return D[d] + (d === 7 && u === 1 ? " et " : "-") + U[10 + u];
    if (u === 0) return D[d] + (d === 8 ? "s" : "");
    return D[d] + (u === 1 && d !== 8 ? " et " : "-") + U[u];
  }
  function c1000(x) { const c = Math.floor(x / 100), r = x % 100; let s = ""; if (c) s = (c > 1 ? U[c] + " " : "") + "cent" + (c > 1 && r === 0 ? "s" : ""); if (r) s += (s ? " " : "") + c100(r); return s; }
  const parts = [], mi = Math.floor(n / 1e6), k = Math.floor((n % 1e6) / 1000), r = n % 1000;
  if (mi) parts.push(c1000(mi) + " million" + (mi > 1 ? "s" : ""));
  if (k) parts.push(k === 1 ? "mille" : c1000(k).replace(/(vingt|cent)s$/, "$1") + " mille");
  if (r) parts.push(c1000(r));
  return parts.join(" ");
}

/* =================== DONNÉES =================== */
function defaultSettings() { return { wa: DEMO_WA, gerant: "Le Gérant", adresse: "COCODY II PLATEAUX ENA", tel: "07 00 00 00 00 (démo)", avance: 50, seq: 7, stock: Object.fromEntries(ITEMS.map(([id, , q]) => [id, q])) }; }
let DB = { settings: defaultSettings(), reqs: [] };
const logAdd = (r, txt) => { (r.log = r.log || []).push({ t: new Date().toISOString(), txt }); };

/* --- Base partagée Supabase (API REST, sans bibliothèque) --- */
let SESSION = null; try { SESSION = JSON.parse(localStorage.getItem(LS_SESSION)); } catch (e) { }
async function sb(path, opts = {}, useSession = true, retried = false) {
  const h = { apikey: CFG.supabaseAnonKey, "Content-Type": "application/json", ...(opts.headers || {}) };
  // La clé publique (sb_publishable_… ou ancienne clé anon) va dans « apikey » ; « Authorization » ne porte que le jeton du gérant connecté
  if (useSession && SESSION) h.Authorization = "Bearer " + SESSION.access_token;
  const res = await fetch(CFG.supabaseUrl.replace(/\/$/, "") + path, { ...opts, headers: h });
  if (res.status === 401 && useSession && SESSION && !retried && await refreshSession()) return sb(path, opts, useSession, true);
  if (!res.ok) { let m = res.status + ""; try { const j = await res.json(); m = j.message || j.error_description || j.msg || m; } catch (e) { } throw new Error(m); }
  return res.status === 204 ? null : res.json().catch(() => null);
}
async function login(email, password) {
  const j = await sb("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) }, false);
  SESSION = j; localStorage.setItem(LS_SESSION, JSON.stringify(j));
}
async function refreshSession() {
  try { const j = await sb("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: SESSION.refresh_token }) }, false, true); SESSION = j; localStorage.setItem(LS_SESSION, JSON.stringify(j)); return true; }
  catch (e) { SESSION = null; localStorage.removeItem(LS_SESSION); return false; }
}
function logout() { SESSION = null; localStorage.removeItem(LS_SESSION); S.page = "cmd"; render(); }

const Store = {
  async load() {
    if (!REMOTE) {
      let d = null; try { d = JSON.parse(localStorage.getItem(LS)); } catch (e) { }
      DB = d && d.reqs ? d : { settings: defaultSettings(), reqs: sampleReqs() };
      DB.settings = { ...defaultSettings(), ...DB.settings }; this.flush(); return;
    }
    const rows = await sb("/rest/v1/commandes?select=id,data&order=created_at.asc");
    DB.reqs = rows.map(x => ({ ...x.data, id: x.id }));
    const st = await sb("/rest/v1/reglages?select=data&id=eq.1");
    DB.settings = { ...defaultSettings(), ...(st[0] ? st[0].data : {}) };
  },
  flush() { if (!REMOTE) localStorage.setItem(LS, JSON.stringify(DB)); },
  /* Commande envoyée depuis le lien client */
  async submit(r) {
    if (!REMOTE) { Store.load(); DB.reqs.push(r); Store.flush(); return; }
    await sb("/rest/v1/commandes", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ id: r.id, data: r }) }, false);
  },
  async save(r) {
    if (!DB.reqs.includes(r)) DB.reqs.push(r);
    this.flush();
    if (REMOTE) await sb("/rest/v1/commandes", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ id: r.id, data: r }) }).catch(e => toast("Non enregistré sur la base : " + e.message));
  },
  async del(id) {
    DB.reqs = DB.reqs.filter(x => x.id !== id); this.flush();
    if (REMOTE) await sb("/rest/v1/commandes?id=eq." + encodeURIComponent(id), { method: "DELETE" }).catch(e => toast("Suppression refusée : " + e.message));
  },
  async saveSettings() {
    this.flush();
    if (REMOTE) await sb("/rest/v1/reglages", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ id: 1, data: DB.settings }) }).catch(e => toast("Réglages non enregistrés : " + e.message));
  },
};

function sampleReqs() {
  const mk = (o) => {
    const p = o.pack ? PACK[o.pack] : null;
    const r = Object.assign({ id: uid(), created: "2026-12-" + (12 + o.n), items: p ? { ...p.items } : {}, lines: p ? [...p.lines] : [], price: o.status === "nouvelle" ? 0 : (p ? p.price : 0), transport: 0, remise: 0, payments: [], note: "", maps: "", demo: true, num: o.status === "nouvelle" ? null : pad(o.n) + "-12-2026", origin: "lien" }, o);
    r.log = [{ t: r.created + "T10:00:00.000Z", txt: "Commande reçue par le lien client" }];
    if (r.status !== "nouvelle") r.log.push({ t: r.created + "T15:00:00.000Z", txt: "Cotée à " + fcfa(total(r)) + ", pro forma N° " + r.num + " envoyée" });
    r.payments.forEach(p => r.log.push({ t: p.d + "T12:00:00.000Z", txt: "Versement de " + fcfa(p.m) + " (" + p.mode + ")" }));
    return r;
  };
  return [
    mk({ n: 1, pack: "memorial", event: "Condoléances / funérailles", label: "Réception de condoléances, famille N'Guessan", date: "2027-01-08", start: "15:00", end: "21:00", lieu: "Domicile familial, Bingerville", space: "Villa / domicile", artists: ARTISTS[2], people: 120, client: "Famille N'Guessan (exemple)", tel: "07 00 00 00 01", status: "acompte", payments: [{ d: "2026-12-22", m: 25000, mode: "Wave" }] }),
    mk({ n: 2, pack: "wedding", event: "Mariage", label: "Mariage de Kouassi et Aya", date: "2027-01-09", start: "14:00", end: "23:00", lieu: "Salle des fêtes, Riviera 3", space: "Salle", artists: ARTISTS[0], people: 180, client: "M. Kouassi (exemple)", tel: "07 00 00 00 02", status: "acompte", transport: 15000, payments: [{ d: "2026-12-20", m: 72500, mode: "Orange Money" }] }),
    mk({ n: 3, pack: "basic", event: "Baptême", label: "Baptême de la petite Grâce", date: "2027-01-10", start: "12:00", end: "18:00", lieu: "Villa, Angré 8e tranche", space: "Villa / domicile", artists: ARTISTS[0], people: 80, client: "Mme Yao (exemple)", tel: "07 00 00 00 03", status: "envoyee" }),
    mk({ n: 4, pack: "pro", event: "Conférence / réunion", label: "Séminaire annuel", date: "2027-01-14", start: "08:30", end: "17:00", lieu: "Salle de conférence, Plateau", space: "Hôtel", artists: ARTISTS[0], people: 60, client: "Société Atlas SARL (exemple)", tel: "07 00 00 00 04", status: "solde", payments: [{ d: "2026-12-18", m: 40000, mode: "Virement bancaire" }, { d: "2026-12-24", m: 40000, mode: "Virement bancaire" }] }),
    mk({ n: 5, pack: "musicos", event: "Concert", label: "Soirée orchestre", date: "2027-01-16", start: "19:00", end: "02:00", lieu: "Hôtel, Cocody", space: "Salle", artists: ARTISTS[3], people: 250, client: "Association Les Amis du Jazz (exemple)", tel: "07 00 00 00 05", status: "nouvelle" }),
    mk({ n: 6, pack: "pleinair", event: "Réception", label: "Fête de quartier", date: "2027-01-16", start: "16:00", end: "23:30", lieu: "Esplanade, Yopougon", space: "Plein air", artists: ARTISTS[3], people: 300, client: "Comité de quartier (exemple)", tel: "07 00 00 00 06", status: "nouvelle", note: "Arrivée après la Soirée orchestre du même jour." }),
    mk({ n: 7, pack: null, event: "Festival", label: "Festival des Lagunes (exemple)", date: "2027-02-20", start: "16:00", end: "23:59", lieu: "Plein air, Grand-Bassam", space: "Plein air", artists: ARTISTS[3], people: 2000, client: "Comité d'organisation (exemple)", tel: "07 00 00 00 07", status: "nouvelle", note: "Deux scènes, cinq groupes, deux soirs. Lumière à prévoir." }),
    mk({ n: 8, pack: "basic", event: "Anniversaire", label: "Anniversaire de M. Kouassi", date: "2026-11-21", start: "18:00", end: "23:00", lieu: "Villa, Riviera Palmeraie", space: "Villa / domicile", artists: ARTISTS[0], people: 70, client: "M. Kouassi (exemple)", tel: "07 00 00 00 02", status: "solde", created: "2026-11-10", payments: [{ d: "2026-11-12", m: 37500, mode: "Wave" }, { d: "2026-11-20", m: 37500, mode: "Wave" }] }),
  ];
}

/* ---------- Calculs ---------- */
const total = r => Math.max(0, (+r.price || 0) + (+r.transport || 0) - (+r.remise || 0));
const paid = r => (r.payments || []).reduce((s, p) => s + (+p.m || 0), 0);
const avance = r => Math.round(total(r) * (DB.settings.avance / 100) / 500) * 500;
const coted = r => +r.price > 0;
const active = r => r.status !== "annulee";
const confirmed = r => r.status === "acompte" || r.status === "solde";
function mins(t) { const [h, m] = (t || "00:00").split(":").map(Number); return h * 60 + m; }
function span(r) { const s = mins(r.start); let e = mins(r.end); if (e <= s) e += 1440; return [s, e]; }
/* Conflit : même date, créneaux qui se chevauchent, matériel demandé au-delà du stock */
function conflicts(r) {
  if (!active(r)) return [];
  const [s, e] = span(r);
  const same = DB.reqs.filter(o => o.id !== r.id && active(o) && o.date === r.date && (() => { const [a, b] = span(o); return a < e && s < b; })());
  if (!same.length) return [];
  const out = [];
  for (const [id, q] of Object.entries(r.items || {})) {
    if (!q) continue;
    const need = q + same.reduce((t, o) => t + (+(o.items || {})[id] || 0), 0), st = +DB.settings.stock[id] || 0;
    if (need > st) out.push({ id, need, st, with: same.filter(o => (o.items || {})[id]).map(o => o.label) });
  }
  return out;
}
function syncStatus(r) {
  if (!active(r)) return;
  const p = paid(r), t = total(r), before = r.status;
  if (t && p >= t) r.status = "solde";
  else if (p > 0 && p >= avance(r)) r.status = "acompte";
  if (before !== r.status) logAdd(r, "Statut : " + STATUS[r.status]);
}

/* ---------- Conseil de pack ---------- */
function suggest(f) {
  const n = +f.people || 0, ev = f.event || "", outdoor = f.space === "Plein air", art = f.artists || "";
  if (ev === "Festival" || n > 400) return { id: null, why: "Pour un festival ou plus de 400 personnes, Music Fever prépare une offre sur mesure selon le site, les scènes et le programme." };
  if (art === ARTISTS[4]) return { id: "backline", why: "Vous avez déjà la sono : le pack Backline apporte la batterie et les amplis pour les musiciens." };
  if (art === ARTISTS[3]) return outdoor ? { id: "pleinair", why: "Un orchestre en plein air demande plus de puissance et un retour batteur : c'est le pack Plein air." } : { id: "musicos", why: "Un orchestre complet en salle : le pack Musicos couvre la batterie, les amplis et la table 32 pistes." };
  if (ev === "Conférence / réunion") return { id: "pro", why: "Pour une conférence, le pack Professionnel prévoit un micro de pupitre et deux micros baladeurs." };
  if (ev === "Condoléances / funérailles" || ev === "Veillée") return { id: "memorial", why: "Pour des condoléances ou une veillée, le pack Memorial Service prévoit quatre micros à fil pour les prises de parole." };
  if (outdoor && n > 200) return { id: "pleinair", why: "Plus de 200 personnes en plein air : il faut la puissance du pack Plein air." };
  if (ev === "Mariage") return n > 200 ? { id: "pleinair", why: "Au-delà de 200 invités, le pack Plein air garde un son clair partout." } : { id: "wedding", why: "Le pack Wedding est prévu pour un mariage de 100 à 200 personnes, avec DJ." };
  if (n > 120) return { id: "wedding", why: "Avec plus de 120 personnes, les caissons doubles du pack Wedding conviennent mieux." };
  return { id: "basic", why: "Pour une fête familiale de cette taille, le pack Basic suffit, DJ compris." };
}

/* =================== NAVIGATION =================== */
const S = { page: MODE === "client" ? "home" : "cmd", sel: null, form: null, last: null, month: null, day: null, bm: null, filter: "avenir", q: "", openCli: null, loading: REMOTE && MODE === "gerant" };
function nav(p) { S.page = p; S.sel = null; render(); scrollTo(0, 0); }
function keep(fn) { const y = scrollY; fn(); render(); scrollTo(0, y); }
function render() {
  document.querySelectorAll("nav.tabs button").forEach(b => b.classList.toggle("on", b.dataset.p === S.page || (S.page === "detail" && b.dataset.p === "cmd")));
  const app = $("#app");
  if (MODE === "client") app.innerHTML = clientPage();
  else if (REMOTE && !SESSION) app.innerHTML = loginView();
  else if (S.loading) app.innerHTML = `<p class="muted" style="margin-top:30px;text-align:center">Chargement des commandes…</p>`;
  else app.innerHTML = gerantPage();
  bind();
}
const foot = () => `<footer class="v">Music Fever · ${VERSION}${REMOTE ? "" : " · démo"}</footer>`;

/* =================== FORMULAIRE DE COMMANDE (client, ou saisie par le gérant) =================== */
function startForm(packId) {
  S.form = { pack: packId, event: { wedding: "Mariage", memorial: "Condoléances / funérailles", pro: "Conférence / réunion" }[packId] || "", label: "", date: "", start: "", end: "", lieu: "", maps: "", space: packId === "pleinair" ? "Plein air" : "", artists: packId === "backline" ? ARTISTS[4] : (packId === "musicos" || packId === "pleinair") ? ARTISTS[3] : "", people: "", client: "", tel: "", note: "", custom: false, errors: [] };
  S.page = "form"; render(); scrollTo(0, 0);
}
function opt(list, v) { return `<option value="">Choisir…</option>` + list.map(x => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join(""); }
function formView() {
  const f = S.form, p = f.pack ? PACK[f.pack] : null, g = MODE === "gerant";
  const sg = !p && f.event && f.people && f.space && f.artists ? suggest(f) : null;
  return `<button class="back" onclick="${g ? "nav('cmd')" : "S.page='home';render()"}">‹ Retour</button>
  <h1>${g ? "Saisir une commande" : p ? "Pack " + esc(p.name) : "Décrivez votre événement"}</h1>
  <p class="lead">${g ? "Pour une commande reçue par téléphone ou en personne." : p ? "Décrivez votre événement. Music Fever vérifie la disponibilité et vous envoie votre devis." : "Répondez aux questions : on vous indique le pack qui convient, ou une offre sur mesure."}</p>
  ${p ? `<div class="sel" style="background:${p.color}"><div class="grow"><small>Pack choisi</small><br><b>${esc(p.name)} · ${fcfa(p.price)}</b></div><button onclick="keep(()=>{S.form.pack=null})">Changer</button></div>` : ""}
  ${g && !p ? `<label class="f"><span>Formule</span><select id="gPack"><option value="">À définir (conseil automatique)</option>${PACKS.map(x => `<option value="${x.id}">Pack ${x.name}</option>`).join("")}</select></label>` : ""}
  <div class="card">
    <label class="f"><span>Type d'événement</span><select data-k="event">${opt(EVENTS, f.event)}</select></label>
    <label class="f"><span>Nom de l'événement <i>(facultatif)</i></span><input data-k="label" value="${esc(f.label)}" placeholder="Ex. Mariage de Paul et Awa"></label>
    <label class="f"><span>Date</span><input type="date" data-k="date" value="${esc(f.date)}" min="${iso(new Date())}"></label>
    <div class="row2"><label class="f"><span>Heure de début</span><input type="time" data-k="start" value="${esc(f.start)}"></label>
    <label class="f"><span>Heure de fin</span><input type="time" data-k="end" value="${esc(f.end)}"></label></div>
    <label class="f"><span>Lieu de l'événement</span><input data-k="lieu" value="${esc(f.lieu)}" placeholder="Quartier, commune, nom de la salle"></label>
    <label class="f"><span>Lien Google Maps <i>(facultatif)</i></span><input data-k="maps" value="${esc(f.maps)}" placeholder="Collez le lien partagé depuis Maps" inputmode="url"></label>
    <div class="btns" style="margin:-4px 0 14px"><button class="btn sm alt" onclick="myPos()">${icon("pin")} Ma position actuelle</button><button class="btn sm ghost" onclick="openMaps()">Chercher le lieu sur Maps</button></div>
    <div class="f" role="group" aria-label="Espace à sonoriser"><span>Espace à sonoriser</span><div class="chips">${SPACES.map(x => `<button class="chip ${f.space === x ? "on" : ""}" data-chip="space" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>
    <label class="f"><span>Intervention d'artistes</span><select data-k="artists">${opt(ARTISTS, f.artists)}</select></label>
    <label class="f"><span>Nombre de personnes prévues</span><input type="number" min="1" inputmode="numeric" data-k="people" value="${esc(f.people)}" placeholder="Ex. 150"></label>
    <label class="f"><span>Autre chose à savoir ? <i>(facultatif)</i></span><textarea data-k="note" placeholder="Ex. deux chanteurs, un pianiste, un micro pour le prêtre">${esc(f.note)}</textarea></label>
  </div>
  <div id="advice">${sg ? adviceBox(sg) : ""}</div>
  <div class="card"><h3>${g ? "Client" : "Vos coordonnées"}</h3>
    <label class="f"><span>Nom ou structure</span><input data-k="client" value="${esc(f.client)}" placeholder="Ex. Famille Koné, Paroisse…" autocomplete="name"></label>
    <label class="f"><span>Téléphone WhatsApp</span><input type="tel" data-k="tel" value="${esc(f.tel)}" placeholder="07 00 00 00 00" autocomplete="tel"></label></div>
  ${f.errors.length ? `<div class="alert">${f.errors.map(esc).join("<br>")}</div>` : ""}
  <button class="btn full" style="padding:15px" id="sendBtn" onclick="submitForm()">${g ? "Enregistrer la commande" : "Envoyer ma commande"}</button>
  ${g ? "" : `<p class="small muted" style="text-align:center">Rien n'est à payer maintenant. Le prix final, transport compris, vous est confirmé par Music Fever.</p>`}${foot()}`;
}
/* Met à jour le conseil sans redessiner la page : un re-rendu pendant un tap ferait perdre ce tap */
function refreshAdvice() { const f = S.form, el = $("#advice"); if (!el) return; const sg = !f.pack && f.event && f.people && f.space && f.artists ? suggest(f) : null; el.innerHTML = sg ? adviceBox(sg) : ""; }
function adviceBox(sg) {
  if (!sg.id) return `<div class="advice"><small>Notre conseil</small><br><b class="n">Offre sur mesure</b><div class="why">${esc(sg.why)}</div></div>`;
  const p = PACK[sg.id];
  return `<div class="advice"><small>Notre conseil</small><br><b class="n">Pack ${esc(p.name)} · ${fcfa(p.price)}</b><div class="why">${esc(sg.why)}</div>
  <div class="btns"><button class="btn sm" onclick="keep(()=>{S.form.pack='${p.id}';S.form.custom=false})">Prendre ce pack</button>
  <button class="btn sm ${S.form.custom ? "" : "alt"}" onclick="keep(()=>{S.form.custom=!S.form.custom})">${S.form.custom ? "✓ Sur mesure choisi" : "Je préfère du sur mesure"}</button></div></div>`;
}
function myPos() {
  if (!navigator.geolocation) return toast("La localisation n'est pas disponible sur cet appareil.");
  toast("Recherche de votre position…");
  navigator.geolocation.getCurrentPosition(p => { S.form.maps = "https://maps.google.com/?q=" + p.coords.latitude.toFixed(6) + "," + p.coords.longitude.toFixed(6); keep(() => { }); toast("Position ajoutée"); },
    () => toast("Position refusée ou introuvable. Collez plutôt le lien Maps."), { enableHighAccuracy: true, timeout: 12000 });
}
function openMaps() { open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.form.lieu || "Abidjan"), "_blank"); }

async function submitForm() {
  const f = S.form, e = [];
  if (!f.event) e.push("Indiquez le type d'événement.");
  if (!f.date) e.push("Indiquez la date.");
  if (!f.start || !f.end) e.push("Indiquez l'heure de début et l'heure de fin.");
  if (!f.lieu.trim()) e.push("Indiquez le lieu.");
  if (!f.space) e.push("Choisissez l'espace à sonoriser.");
  if (!f.artists) e.push("Précisez l'intervention d'artistes.");
  if (!(+f.people > 0)) e.push("Indiquez le nombre de personnes.");
  if (!f.client.trim()) e.push("Indiquez le nom.");
  if (waNum(f.tel).length < 11) e.push("Indiquez un numéro de téléphone valable.");
  if (f.maps && !/^https:\/\/([a-z0-9-]+\.)*(google\.[a-z.]+|goo\.gl)\//i.test(f.maps.trim())) e.push("Le lien Maps doit venir de Google Maps.");
  f.errors = e; if (e.length) { render(); scrollTo(0, document.body.scrollHeight); return; }
  const gp = $("#gPack"); if (gp && gp.value) f.pack = gp.value;
  let pack = f.pack ? PACK[f.pack] : null, sg = null;
  if (!pack && !f.custom) { sg = suggest(f); if (sg.id) pack = PACK[sg.id]; }
  const r = {
    id: uid(), num: null, created: iso(new Date()), origin: MODE === "client" ? "lien" : "saisie", pack: pack ? pack.id : null, wanted: f.pack ? "pack" : f.custom ? "sur mesure" : sg && sg.id ? "conseil" : "sur mesure",
    event: f.event, label: f.label.trim().slice(0, 120) || f.event, date: f.date, start: f.start, end: f.end, lieu: f.lieu.trim().slice(0, 200), maps: (f.maps || "").trim().slice(0, 300),
    space: f.space, artists: f.artists, people: Math.min(100000, +f.people), client: f.client.trim().slice(0, 120), tel: f.tel.trim().slice(0, 30), note: (f.note || "").trim().slice(0, 1500),
    items: pack ? { ...pack.items } : {}, lines: pack ? [...pack.lines] : [], price: 0, transport: 0, remise: 0, payments: [], status: "nouvelle",
    log: [{ t: new Date().toISOString(), txt: MODE === "client" ? "Commande reçue par le lien client" : "Commande saisie par le gérant" }],
  };
  const b = $("#sendBtn"); if (b) { b.disabled = true; b.textContent = "Envoi…"; }
  try { await Store.submit(r); }
  catch (err) { if (b) { b.disabled = false; b.textContent = "Réessayer l'envoi"; } return toast("La commande n'est pas partie : " + err.message); }
  if (MODE === "gerant") { if (!DB.reqs.find(x => x.id === r.id)) DB.reqs.push(r); if (REMOTE) await Store.save(r); S.sel = r.id; S.page = "detail"; render(); scrollTo(0, 0); toast("Commande enregistrée"); return; }
  S.last = r; S.page = "sent"; render(); scrollTo(0, 0);
}

/* =================== PAGE CLIENT (lien envoyé par le gérant) =================== */
function clientPage() {
  if (S.page === "form") return formView();
  if (S.page === "sent") return sentView();
  return `<section class="hero"><span class="tag">LOCATION SONO</span>
    <h1>Votre événement, notre sono</h1>
    <p>Choisissez un pack ou décrivez votre événement. Music Fever vérifie la date et vous envoie votre devis sur WhatsApp.</p></section>
  <div class="choices">
    <button class="choice" onclick="document.getElementById('packs').scrollIntoView({behavior:'smooth'})"><div class="ic" style="background:var(--green)">${icon("grid")}</div><b>Choisir un pack</b><span>7 formules, prix indicatif affiché</span></button>
    <button class="choice" onclick="startForm(null)"><div class="ic" style="background:var(--blue)">${icon("edit")}</div><b>Décrire mon besoin</b><span>On vous conseille le bon matériel</span></button>
  </div>
  <h2 id="packs">Nos packs</h2>${packGrid()}
  <p class="small muted" style="margin-top:12px">Transport à négocier en fonction du lieu. Pour un festival ou un très grand événement, décrivez votre besoin : l'offre est faite sur mesure.</p>${foot()}`;
}
function packGrid() {
  return `<div class="packs">${PACKS.map(p => `<div class="pack"><div class="hd" style="background:${p.color}"><small>PACK</small><b>${p.name}</b></div>
    <div class="bd"><div class="ideal">Idéal pour : ${esc(p.ideal)}</div><ul>${p.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
    <div class="px">${fcfa(p.price).replace(" FCFA", "")} <span>FCFA</span></div><div class="nb">Transport à négocier selon le lieu</div>
    <button class="btn full" onclick="startForm('${p.id}')">Choisir ce pack</button></div></div>`).join("")}</div>`;
}
function sentView() {
  const r = S.last;
  return `<div class="ok-ic">${icon("check")}</div><h1>Commande envoyée</h1>
  <p class="lead">Merci ${esc(r.client)}. Music Fever vérifie la disponibilité du matériel et vous envoie le devis sur WhatsApp au ${esc(r.tel)}.</p>
  <div class="card summary"><dl><dt>Événement</dt><dd>${esc(r.label)}</dd><dt>Date</dt><dd>${cap(dLong(r.date))}</dd><dt>Horaires</dt><dd>${hh(r.start)} à ${hh(r.end)}</dd>
    <dt>Lieu</dt><dd>${esc(r.lieu)}</dd><dt>Formule</dt><dd>${r.pack ? "Pack " + esc(PACK[r.pack].name) : "Sur mesure"}</dd><dt>Personnes</dt><dd>${esc(r.people)}</dd></dl></div>
  ${REMOTE ? "" : `<div class="advice small">Démo : la commande est enregistrée dans ce téléphone. Ouvrez l'appli du gérant sur ce même téléphone pour la voir arriver.</div>`}
  <div class="btns" style="flex-direction:column"><button class="btn wa full" onclick="notifyMF()">${icon("wa")} Prévenir Music Fever sur WhatsApp</button>
  <button class="btn ghost full" onclick="S.page='home';render();scrollTo(0,0)">Faire une autre commande</button></div>${foot()}`;
}
function notifyMF() {
  const r = S.last;
  const t = [`Bonjour Music Fever, je viens d'envoyer une commande par votre lien.`, `${r.label} (${r.event}), ${dLong(r.date)}, de ${hh(r.start)} à ${hh(r.end)}`, `Lieu : ${r.lieu}`, `Formule : ${r.pack ? "Pack " + PACK[r.pack].name : "Sur mesure"}`, `Nom : ${r.client}`].join("\n");
  const wa = (window.MF_PUBLIC && window.MF_PUBLIC.wa) || DEMO_WA;
  if (wa === DEMO_WA) toast("Démo : le numéro WhatsApp est factice, le message ne partira pas.");
  open("https://wa.me/" + wa + "?text=" + encodeURIComponent(t), "_blank");
}

/* =================== APPLI DU GÉRANT =================== */
function loginView() {
  return `<h1 style="margin-top:24px">Connexion</h1><p class="lead">Espace réservé au gérant de Music Fever.</p>
  <div class="card"><label class="f"><span>E-mail</span><input id="lgE" type="email" autocomplete="username"></label>
  <label class="f"><span>Mot de passe</span><input id="lgP" type="password" autocomplete="current-password"></label>
  <button class="btn full" onclick="doLogin()">Se connecter</button></div>${foot()}`;
}
async function doLogin() {
  try { await login($("#lgE").value.trim(), $("#lgP").value); S.loading = true; render(); await Store.load(); S.loading = false; render(); }
  catch (e) { toast("Connexion refusée : " + e.message); }
}
function gerantPage() {
  const v = { cmd: listView, plan: agendaView, pay: payView, bilan: bilanView, cli: clientsView, set: setView, form: formView, detail: detailView }[S.page] || listView;
  return v();
}
const title = (t, sub) => `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:8px"><h1 style="margin-top:14px">${t}</h1>${sub || ""}</div>`;
function reqCard(r) {
  const d = fromIso(r.date), cf = conflicts(r).length, nc = r.status === "nouvelle";
  const col = cf ? "var(--bad)" : { nouvelle: "var(--blue)", envoyee: "var(--orange)", acompte: "var(--green)", solde: "var(--deep)", annulee: "#bbb" }[r.status];
  return `<div class="req" style="border-left-color:${col}" onclick="openReq('${r.id}')">
    <div class="d"><b>${pad(d.getDate())}</b><small>${d.toLocaleDateString("fr-FR", { month: "short" })}</small></div>
    <div class="m"><b>${esc(r.label)}</b><span>${esc(r.client)} · ${hh(r.start)}-${hh(r.end)}</span><br>
      <span class="st st-${nc && !r.pack ? "mesure" : r.status}">${nc ? (r.pack ? "Nouvelle, à coter" : "Sur mesure, à coter") : STATUS[r.status]}</span>${cf ? `<span class="cf">Conflit matériel</span>` : ""}</div>
    <div class="r">${coted(r) ? fcfa(total(r)) : "—"}<br><span class="small muted" style="font-weight:500">${r.pack ? esc(PACK[r.pack].name) : "Sur mesure"}</span></div></div>`;
}
function openReq(id) { S.sel = id; S.page = "detail"; render(); scrollTo(0, 0); }
function listView() {
  const today = iso(new Date());
  const all = [...DB.reqs].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const F = { avenir: r => active(r) && r.date >= today, nouvelles: r => r.status === "nouvelle", passees: r => r.date < today, toutes: () => true };
  const nb = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, all.filter(f).length]));
  const L = all.filter(F[S.filter]);
  const conf = all.filter(r => r.date >= today && conflicts(r).length).length;
  const late = all.filter(r => r.status === "envoyee" && r.date >= today && (fromIso(r.date) - new Date()) / 864e5 <= 7).length;
  return `${title("Commandes", REMOTE ? `<button class="btn sm alt" onclick="reload()">Actualiser</button>` : "")}
  <div class="card" style="background:var(--deep);color:#fff"><b>Lien à envoyer aux clients</b><div class="small" style="opacity:.85;word-break:break-all;margin:4px 0 10px">${esc(clientLink())}</div>
    <div class="btns"><button class="btn sm" style="background:#fff;color:var(--deep)" onclick="copyLink()">Copier</button><button class="btn sm wa" onclick="shareLink()">${icon("wa")} Envoyer</button><a class="btn sm alt" style="background:transparent;color:#fff;border-color:#fff" href="commande.html" target="_blank">Voir la page</a></div></div>
  <div class="kpis"><div class="kpi"><small>À coter</small><b>${nb.nouvelles}</b></div><div class="kpi"><small>Avance en retard</small><b>${late}</b></div><div class="kpi"><small>Conflits</small><b style="color:${conf ? "var(--bad)" : "inherit"}">${conf}</b></div></div>
  ${conf ? `<div class="alert"><b>${conf} commandes se disputent le même matériel.</b> Ouvrez-les pour changer le matériel ou proposer une autre date.</div>` : ""}
  <div class="btns" style="margin-bottom:10px;justify-content:space-between"><div class="chips">${[["avenir", "À venir"], ["nouvelles", "À coter"], ["passees", "Passées"], ["toutes", "Toutes"]].map(([k, n]) => `<button class="chip ${S.filter === k ? "on" : ""}" onclick="keep(()=>{S.filter='${k}'})">${n} (${nb[k]})</button>`).join("")}</div></div>
  <button class="btn alt full" style="margin-bottom:10px" onclick="startForm(null)">+ Saisir une commande reçue par téléphone</button>
  ${L.length ? L.map(reqCard).join("") : `<div class="card muted">Aucune commande dans cette liste.</div>`}${foot()}`;
}
async function reload() { try { await Store.load(); render(); toast("Commandes à jour"); } catch (e) { toast("Actualisation impossible : " + e.message); } }
function copyLink() { navigator.clipboard ? navigator.clipboard.writeText(clientLink()).then(() => toast("Lien copié"), () => toast(clientLink())) : toast(clientLink()); }
function shareLink() {
  const t = "Bonjour, voici le lien pour commander la sono de votre événement chez Music Fever : " + clientLink();
  if (navigator.share) navigator.share({ title: "Music Fever", text: t }).catch(() => { });
  else open("https://wa.me/?text=" + encodeURIComponent(t), "_blank");
}

/* ---------- Fiche d'une commande : cotation, planning, pro forma, paiements, journal ---------- */
const cur = () => DB.reqs.find(x => x.id === S.sel);
function detailView() {
  const r = cur(); if (!r) { S.page = "cmd"; return listView(); }
  const cf = conflicts(r), T = total(r), P = paid(r), A = avance(r), c = coted(r);
  const inv = ITEMS.map(([id, n]) => `<span>${esc(n)} <i class="small muted">(stock ${DB.settings.stock[id] || 0})</i></span><input type="number" min="0" inputmode="numeric" value="${(r.items || {})[id] || 0}" data-item="${id}">`).join("");
  return `<button class="back" onclick="nav('cmd')">‹ Commandes</button>
  <h1 style="font-size:22px">${esc(r.label)}</h1>
  <p class="lead">${esc(r.client)} · reçue le ${dShort(r.created)}${r.origin === "saisie" ? " (saisie)" : " par le lien"}${r.num ? " · pro forma N° " + esc(r.num) : ""}</p>
  ${cf.length ? `<div class="alert"><b>Conflit de matériel sur ce créneau</b><br>${cf.map(x => `${esc(ITEM[x.id])} : ${x.need} demandés pour ${x.st} en stock (avec ${x.with.map(esc).join(", ")})`).join("<br>")}</div>` : ""}
  <div class="card summary"><dl>
    <dt>Type</dt><dd>${esc(r.event)}</dd><dt>Date</dt><dd>${cap(dLong(r.date))}</dd><dt>Horaires</dt><dd>${hh(r.start)} à ${hh(r.end)}</dd>
    <dt>Lieu</dt><dd>${esc(r.lieu)}${r.maps ? ` · <a href="${esc(r.maps)}" target="_blank" rel="noopener">ouvrir le plan</a>` : ""}</dd>
    <dt>Espace</dt><dd>${esc(r.space)}</dd><dt>Artistes</dt><dd>${esc(r.artists)}</dd><dt>Personnes</dt><dd>${esc(r.people)}</dd>
    <dt>Demande</dt><dd>${r.wanted === "pack" ? "Pack choisi par le client" : r.wanted === "conseil" ? "Pack conseillé par l'appli" : r.wanted === "sur mesure" ? "Sur mesure" : "—"}</dd>
    ${r.note ? `<dt>Remarque</dt><dd>${esc(r.note)}</dd>` : ""}</dl>
    <div class="btns" style="margin-top:10px"><a class="btn sm wa" href="https://wa.me/${waNum(r.tel)}" target="_blank" rel="noopener">${icon("wa")} WhatsApp</a><a class="btn sm alt" href="tel:+${waNum(r.tel)}">Appeler ${esc(r.tel)}</a></div></div>
  <div class="card"><h3>Statut</h3><div class="chips">${Object.entries(STATUS).map(([k, n]) => `<button class="chip ${r.status === k ? "on" : ""}" onclick="setSt('${k}')">${n}</button>`).join("")}</div>
    ${STATUS_HELP[r.status] ? `<p class="small muted" style="margin:8px 0 0">${cap(STATUS_HELP[r.status])}.</p>` : ""}</div>
  <div class="card"><h3>1. Cotation</h3>
    <label class="f"><span>Formule</span><select id="dPack"><option value="">Sur mesure</option>${PACKS.map(p => `<option value="${p.id}" ${r.pack === p.id ? "selected" : ""}>Pack ${p.name} (${fcfa(p.price)})</option>`).join("")}</select></label>
    <div class="row3"><label class="f"><span>Prestation</span><input type="number" min="0" inputmode="numeric" data-d="price" value="${+r.price || 0}"></label>
    <label class="f"><span>Transport</span><input type="number" min="0" inputmode="numeric" data-d="transport" value="${+r.transport || 0}"></label>
    <label class="f"><span>Remise</span><input type="number" min="0" inputmode="numeric" data-d="remise" value="${+r.remise || 0}"></label></div>
    ${!c && r.pack ? `<button class="btn sm alt" onclick="usePackPrice()">Mettre le prix du pack (${fcfa(PACK[r.pack].price)})</button>` : ""}
    <p style="margin:8px 0 0"><b>Total ${fcfa(T)}</b> · avance ${fcfa(A)} · solde ${fcfa(T - A)}</p>
    <p class="small muted" style="margin:4px 0 0">Transport à 0 : la pro forma affiche « à négocier ».</p></div>
  <div class="card"><h3>2. Matériel engagé</h3><p class="small muted" style="margin:0 0 8px">Sert au contrôle des conflits dans le planning.</p><div class="inv">${inv}</div>
    <label class="f" style="margin-top:12px"><span>Lignes affichées sur la pro forma <i>(une par ligne)</i></span><textarea id="dLines" style="min-height:140px">${esc((r.lines || []).join("\n"))}</textarea></label>
    <button class="btn sm alt" onclick="linesFromItems()">Recalculer les lignes depuis le matériel</button></div>
  <div class="card"><h3>3. Pro forma</h3>
    ${c ? `<div class="pfwrap">${pfHTML(r)}</div>
    <div class="btns" style="flex-direction:column"><button class="btn wa full" onclick="sendToClient()">${icon("wa")} Envoyer au client sur WhatsApp</button>
    <button class="btn full" onclick="pdf('share')">${icon("share")} Partager le PDF</button><button class="btn alt full" onclick="pdf('save')">${icon("dl")} Télécharger le PDF</button></div>`
      : `<p class="muted small" style="margin:0">Indiquez le prix de la prestation pour faire la pro forma.</p>`}</div>
  <div class="card"><h3>4. Paiements</h3>
    ${c ? `<div class="bar"><i style="width:${T ? Math.min(100, P / T * 100) : 0}%"></i></div><p class="small" style="margin:0 0 8px">${fcfa(P)} reçus sur ${fcfa(T)} · reste ${fcfa(Math.max(0, T - P))}${P < A ? ` · avance attendue ${fcfa(A)}` : ""}</p>` : `<p class="muted small">Cotez d'abord la commande.</p>`}
    ${(r.payments || []).map((p, i) => `<div class="pay"><span>${dShort(p.d)} · ${esc(p.mode)}</span><span><b>${fcfa(p.m)}</b> <button class="btn ghost sm" onclick="delPay(${i})">Retirer</button></span></div>`).join("")}
    <div class="row3" style="margin-top:10px"><input type="number" min="0" inputmode="numeric" id="pM" placeholder="Montant"><select id="pMode">${MODES.map(x => `<option>${x}</option>`).join("")}</select><input type="date" id="pD" value="${iso(new Date())}"></div>
    <button class="btn sm" style="margin-top:8px" onclick="addPay()">Enregistrer le versement</button></div>
  <div class="card"><h3>Journal</h3>
    ${[...(r.log || [])].reverse().map(l => `<div class="pay"><span>${esc(l.txt)}</span><span class="small muted" style="white-space:nowrap">${new Date(l.t).toLocaleDateString("fr-FR")}</span></div>`).join("") || `<p class="small muted">Rien pour l'instant.</p>`}
    <div style="display:flex;gap:8px;margin-top:10px"><input id="nTxt" placeholder="Ajouter une note (appel, visite du lieu…)"><button class="btn sm" onclick="addNote()">Ajouter</button></div></div>
  <button class="btn ghost full" style="color:var(--bad)" onclick="delReq()">Supprimer cette commande</button>${foot()}`;
}
function commit(r) { Store.save(r); }
function setSt(k) { const r = cur(); if (r.status === k) return; r.status = k; logAdd(r, "Statut : " + STATUS[k]); commit(r); keep(() => { }); }
function usePackPrice() { const r = cur(); r.price = PACK[r.pack].price; logAdd(r, "Cotée au prix du pack : " + fcfa(total(r))); commit(r); keep(() => { }); }
function linesFromItems() { const r = cur(); r.lines = Object.entries(r.items).filter(([, q]) => q > 0).map(([id, q]) => pad(q) + " " + ITEM[id].toLowerCase()); commit(r); keep(() => { }); toast("Lignes recalculées"); }
function addPay() {
  const r = cur(), m = +$("#pM").value; if (!(m > 0)) return toast("Indiquez un montant.");
  const p = { m, mode: $("#pMode").value, d: $("#pD").value || iso(new Date()) }; r.payments.push(p);
  logAdd(r, "Versement de " + fcfa(m) + " (" + p.mode + ")"); syncStatus(r); commit(r); keep(() => { }); toast("Versement enregistré");
}
function delPay(i) { const r = cur(), p = r.payments.splice(i, 1)[0]; logAdd(r, "Versement retiré : " + fcfa(p.m)); commit(r); keep(() => { }); }
function addNote() { const v = $("#nTxt").value.trim(); if (!v) return; const r = cur(); logAdd(r, v.slice(0, 300)); commit(r); keep(() => { }); }
async function delReq() { if (!confirm("Supprimer cette commande ?")) return; await Store.del(S.sel); nav("cmd"); }
function ensureNum(r) { if (r.num) return; DB.settings.seq = (+DB.settings.seq || 0) + 1; const d = new Date(); r.num = pad(DB.settings.seq) + "-" + pad(d.getMonth() + 1) + "-" + d.getFullYear(); Store.saveSettings(); }
function sendToClient() {
  const r = cur(); ensureNum(r);
  if (r.status === "nouvelle") r.status = "envoyee";
  logAdd(r, "Pro forma N° " + r.num + " envoyée (" + fcfa(total(r)) + ")"); commit(r);
  const t = [`Bonjour ${r.client}, voici votre pro forma Music Fever N° ${r.num}.`, `${r.label}, ${dLong(r.date)}, de ${hh(r.start)} à ${hh(r.end)}, ${r.lieu}.`,
    `Total : ${fcfa(total(r))}${+r.transport ? " (transport compris)" : " (transport à négocier selon le lieu)"}.`,
    `Avance pour confirmer : ${fcfa(avance(r))}, à verser 7 jours avant l'événement (Wave ou Orange Money).`, `Solde avant le début : ${fcfa(total(r) - avance(r))}.`, `Je vous envoie le PDF.`].join("\n");
  open("https://wa.me/" + waNum(r.tel) + "?text=" + encodeURIComponent(t), "_blank");
  keep(() => { });
}

/* ---------- Planning ---------- */
function agendaView() {
  const t = new Date();
  if (!S.month) { const f = DB.reqs.filter(r => r.date >= iso(t) && active(r)).sort((a, b) => a.date.localeCompare(b.date))[0]; const d = f ? fromIso(f.date) : t; S.month = [d.getFullYear(), d.getMonth()]; S.day = f ? f.date : iso(t); }
  const [y, mo] = S.month, first = new Date(y, mo, 1), off = (first.getDay() + 6) % 7, start = new Date(y, mo, 1 - off), act = DB.reqs.filter(active);
  let cells = "";
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i); const k = iso(d), ev = act.filter(r => r.date === k), c = ev.some(r => conflicts(r).length);
    cells += `<button class="day ${d.getMonth() !== mo ? "o" : ""} ${k === iso(t) ? "t" : ""} ${k === S.day ? "s" : ""} ${c ? "c" : ""}" onclick="keep(()=>{S.day='${k}'})">${d.getDate()}${ev.length ? `<span class="dots">${ev.slice(0, 3).map(r => `<i style="${r.status === "nouvelle" ? "background:var(--sky)" : ""}"></i>`).join("")}</span>` : ""}</button>`;
  }
  const dayEv = act.filter(r => r.date === S.day).sort((a, b) => a.start.localeCompare(b.start));
  const use = {}; dayEv.forEach(r => Object.entries(r.items || {}).forEach(([id, q]) => use[id] = (use[id] || 0) + (+q || 0)));
  const used = Object.entries(use).filter(([, q]) => q);
  return `${title("Planning")}<div class="cal"><div class="mh"><button onclick="mv(-1)">‹</button><b>${first.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</b><button onclick="mv(1)">›</button></div>
    <div class="grid7">${["L", "M", "M", "J", "V", "S", "D"].map(x => `<div class="wd">${x}</div>`).join("")}${cells}</div>
    <p class="small muted" style="margin:8px 0 0">Point vert : confirmé ou coté. Point bleu clair : à coter. Case rouge : conflit de matériel.</p></div>
  <h2 style="text-transform:capitalize">${dLong(S.day)}</h2>
  ${dayEv.length ? dayEv.map(reqCard).join("") : `<div class="card muted">Aucun événement ce jour-là. Tout le matériel est libre.</div>`}
  ${used.length ? `<div class="card"><h3>Matériel sorti ce jour</h3><div class="inv">${used.map(([id, q]) => { const s = +DB.settings.stock[id] || 0; return `<span>${esc(ITEM[id])}</span><b style="text-align:center;color:${q > s ? "var(--bad)" : "inherit"}">${q} / ${s}</b>`; }).join("")}</div>
    <p class="small muted" style="margin:8px 0 0">Total de la journée. Deux événements qui ne se chevauchent pas peuvent partager le matériel.</p></div>` : ""}${foot()}`;
}
function mv(k) { let [y, m] = S.month; m += k; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.month = [y, m]; render(); }

/* ---------- Paiements ---------- */
function payView() {
  const today = iso(new Date()), L = DB.reqs.filter(r => active(r) && coted(r)).sort((a, b) => a.date.localeCompare(b.date));
  const T = L.reduce((s, r) => s + total(r), 0), P = L.reduce((s, r) => s + paid(r), 0);
  const days = r => (fromIso(r.date) - fromIso(today)) / 864e5;
  const lateAv = L.filter(r => r.date >= today && paid(r) < avance(r) && days(r) <= 7);
  const solde = L.filter(r => r.date >= today && paid(r) >= avance(r) && paid(r) < total(r) && days(r) <= 3);
  const unpaid = L.filter(r => r.date < today && paid(r) < total(r));
  const block = (t, arr, txt) => arr.length ? `<div class="alert"><b>${t}</b><br>${arr.map(r => `<a href="#" onclick="openReq('${r.id}');return false" style="color:inherit">${esc(r.label)}</a> · ${dShort(r.date)} · ${txt(r)}`).join("<br>")}</div>` : "";
  return `${title("Paiements")}<div class="kpis"><div class="kpi"><small>Facturé</small><b>${fcfa(T)}</b></div><div class="kpi"><small>Encaissé</small><b>${fcfa(P)}</b></div><div class="kpi"><small>Reste</small><b>${fcfa(T - P)}</b></div></div>
  ${block("Avance pas encore reçue, événement dans 7 jours ou moins", lateAv, r => "attendue " + fcfa(avance(r) - paid(r)))}
  ${block("Solde à encaisser avant l'événement", solde, r => "reste " + fcfa(total(r) - paid(r)))}
  ${block("Événements passés non soldés", unpaid, r => "reste " + fcfa(total(r) - paid(r)))}
  ${L.map(r => { const t = total(r), p = paid(r); return `<div class="card" style="cursor:pointer" onclick="openReq('${r.id}')"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(r.label)}</b><span class="st st-${r.status}">${STATUS[r.status]}</span></div>
    <div class="small muted">${dShort(r.date)} · ${esc(r.client)}</div><div class="bar"><i style="width:${t ? Math.min(100, p / t * 100) : 0}%"></i></div>
    <div class="small">${fcfa(p)} reçus sur ${fcfa(t)}${p < avance(r) ? ` · avance attendue ${fcfa(avance(r))}` : ""}</div></div>`; }).join("")}${foot()}`;
}

/* ---------- Bilan ---------- */
function bilanView() {
  if (!S.bm) { const d = new Date(); S.bm = [d.getFullYear(), d.getMonth()]; }
  const [y, m] = S.bm, year = m === -1, key = year ? String(y) : y + "-" + pad(m + 1);
  const inP = s => String(s || "").startsWith(key);
  const ev = DB.reqs.filter(r => active(r) && inP(r.date)), conf = ev.filter(confirmed);
  const recus = DB.reqs.filter(r => inP(r.created));
  const cotees = recus.filter(r => r.status !== "nouvelle"), gagn = recus.filter(confirmed);
  const enc = DB.reqs.reduce((s, r) => s + (r.payments || []).filter(p => inP(p.d)).reduce((a, p) => a + (+p.m || 0), 0), 0);
  const ca = conf.reduce((s, r) => s + total(r), 0);
  const by = (arr, f) => { const o = {}; arr.forEach(r => { const k = f(r); o[k] = o[k] || { n: 0, ca: 0 }; o[k].n++; o[k].ca += confirmed(r) ? total(r) : 0; }); return Object.entries(o).sort((a, b) => b[1].ca - a[1].ca || b[1].n - a[1].n); };
  const tbl = (rows) => rows.length ? `<div class="inv" style="grid-template-columns:1fr 40px 110px">${rows.map(([k, v]) => `<span>${esc(k)}</span><b style="text-align:center">${v.n}</b><span style="text-align:right">${fcfa(v.ca)}</span>`).join("")}</div>` : `<p class="small muted">Aucun événement.</p>`;
  const label = year ? "Année " + y : new Date(y, m, 1).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  return `${title("Bilan")}<div class="cal"><div class="mh"><button onclick="bmv(-1)">‹</button><b>${label}</b><button onclick="bmv(1)">›</button></div>
    <div class="chips"><button class="chip ${year ? "" : "on"}" onclick="bmode(false)">Mois</button><button class="chip ${year ? "on" : ""}" onclick="bmode(true)">Année</button></div></div>
  <div class="kpis"><div class="kpi"><small>Événements</small><b>${ev.length}</b></div><div class="kpi"><small>Chiffre confirmé</small><b>${fcfa(ca)}</b></div><div class="kpi"><small>Encaissé</small><b>${fcfa(enc)}</b></div></div>
  <div class="card"><h3>Commandes reçues sur la période</h3><p style="margin:0">${recus.length} reçues · ${cotees.length} cotées · ${gagn.length} confirmées${cotees.length ? ` · ${Math.round(gagn.length / cotees.length * 100)} % des devis acceptés` : ""}</p>
    <p class="small muted" style="margin:4px 0 0">${recus.filter(r => r.origin === "lien").length} par le lien client, ${recus.filter(r => r.origin === "saisie").length} saisies à la main.</p></div>
  <div class="card"><h3>Par pack <span class="small muted">(événements de la période)</span></h3>${tbl(by(ev, r => r.pack ? PACK[r.pack].name : "Sur mesure"))}</div>
  <div class="card"><h3>Par type d'événement</h3>${tbl(by(ev, r => r.event))}</div>
  <button class="btn alt full" onclick="exportCSV()">${icon("dl")} Exporter toutes les commandes (Excel, CSV)</button>${foot()}`;
}
function bmv(k) { let [y, m] = S.bm; if (m === -1) y += k; else { m += k; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } } S.bm = [y, m]; render(); }
function bmode(yr) { const [y] = S.bm; S.bm = [y, yr ? -1 : new Date().getMonth()]; render(); }
function exportCSV() {
  const cols = [["Réf. pro forma", r => r.num || ""], ["Reçue le", r => r.created], ["Origine", r => r.origin === "saisie" ? "Saisie" : "Lien"], ["Client", r => r.client], ["Téléphone", r => r.tel], ["Événement", r => r.label], ["Type", r => r.event], ["Date", r => r.date], ["Début", r => r.start], ["Fin", r => r.end], ["Lieu", r => r.lieu], ["Personnes", r => r.people], ["Formule", r => r.pack ? PACK[r.pack].name : "Sur mesure"], ["Statut", r => STATUS[r.status]], ["Prestation", r => +r.price || 0], ["Transport", r => +r.transport || 0], ["Remise", r => +r.remise || 0], ["Total", total], ["Encaissé", paid], ["Reste", r => total(r) - paid(r)]];
  const q = v => { let s = String(v ?? ""); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const csv = "\ufeff" + [cols.map(c => q(c[0])).join(";"), ...DB.reqs.map(r => cols.map(c => q(c[1](r))).join(";"))].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "Music Fever commandes " + iso(new Date()) + ".csv"; a.click();
}

/* ---------- Répertoire clients ---------- */
function clientsView() {
  const g = {};
  DB.reqs.forEach(r => { const k = waNum(r.tel) || r.client; (g[k] = g[k] || { k, name: r.client, tel: r.tel, list: [] }).list.push(r); });
  let L = Object.values(g).map(c => { c.list.sort((a, b) => b.date.localeCompare(a.date)); c.name = c.list[0].client; c.fact = c.list.filter(active).reduce((s, r) => s + (coted(r) ? total(r) : 0), 0); c.enc = c.list.reduce((s, r) => s + paid(r), 0); return c; });
  const q = S.q.trim().toLowerCase();
  if (q) L = L.filter(c => (c.name + " " + c.tel + " " + c.list.map(r => r.label).join(" ")).toLowerCase().includes(q));
  L.sort((a, b) => b.list[0].date.localeCompare(a.list[0].date));
  return `${title("Clients")}<input id="cliQ" placeholder="Rechercher un nom, un numéro, un événement" value="${esc(S.q)}" style="margin-bottom:12px">
  <p class="small muted" style="margin:0 0 10px">${L.length} clients. Le répertoire se remplit tout seul avec les commandes.</p>
  ${L.map(c => `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;cursor:pointer" onclick="keep(()=>{S.openCli=S.openCli==='${esc(c.k)}'?null:'${esc(c.k)}'})"><div><b>${esc(c.name)}</b><div class="small muted">${esc(c.tel)} · ${c.list.length} commande${c.list.length > 1 ? "s" : ""} · dernier événement le ${dShort(c.list[0].date)}</div></div>
    <div style="text-align:right;font-size:13px"><b>${fcfa(c.fact)}</b><div class="small muted">encaissé ${fcfa(c.enc)}</div></div></div>
    ${S.openCli === c.k ? `<div style="margin-top:10px">${c.list.map(reqCard).join("")}<div class="btns"><a class="btn sm wa" href="https://wa.me/${waNum(c.tel)}" target="_blank" rel="noopener">${icon("wa")} WhatsApp</a><a class="btn sm alt" href="tel:+${waNum(c.tel)}">Appeler</a></div></div>` : ""}</div>`).join("") || `<div class="card muted">Aucun client trouvé.</div>`}${foot()}`;
}

/* ---------- Réglages ---------- */
function setView() {
  const s = DB.settings;
  return `${title("Réglages")}
  <div class="card"><h3>Base de données</h3>${REMOTE ? `<p style="margin:0 0 10px">Connecté à la base partagée. Les commandes du lien client arrivent ici sur tous les appareils du gérant.</p><button class="btn sm alt" onclick="logout()">Se déconnecter</button>`
    : `<p style="margin:0">Mode démo : les données restent dans ce navigateur. Une commande faite sur un autre téléphone n'arrive pas ici tant que la base partagée n'est pas branchée.</p>`}</div>
  <div class="card"><h3>Coordonnées sur la pro forma</h3>
    <label class="f"><span>Adresse</span><input id="sAd" value="${esc(s.adresse)}"></label>
    <label class="f"><span>Téléphone</span><input id="sTel" value="${esc(s.tel)}"></label>
    <label class="f"><span>Signataire</span><input id="sGe" value="${esc(s.gerant)}"></label>
    <label class="f"><span>Avance demandée (%)</span><input type="number" min="0" max="100" id="sAv" value="${s.avance}"></label>
    <p class="small muted" style="margin:-4px 0 12px">Le numéro WhatsApp affiché aux clients est un numéro factice pour la démo.</p>
    <button class="btn sm" onclick="saveSet()">Enregistrer</button></div>
  <div class="card"><h3>Stock de matériel</h3><p class="small muted" style="margin:0 0 8px">Quantités d'exemple, à remplacer par le vrai parc de Music Fever.</p>
    <div class="inv">${ITEMS.map(([id, n]) => `<span>${esc(n)}</span><input type="number" min="0" inputmode="numeric" data-stock="${id}" value="${s.stock[id] || 0}">`).join("")}</div></div>
  ${REMOTE ? "" : `<div class="card"><h3>Données de démonstration</h3><p class="small muted" style="margin:0 0 8px">Remet les commandes d'exemple et efface celles créées sur cet appareil.</p>
    <button class="btn sm red" onclick="if(confirm('Réinitialiser la démo ?')){localStorage.removeItem(LS);Store.load();S.month=null;nav('cmd');toast('Démo réinitialisée')}">Réinitialiser la démo</button></div>`}${foot()}`;
}
function saveSet() {
  const s = DB.settings; s.adresse = $("#sAd").value.trim(); s.tel = $("#sTel").value.trim(); s.gerant = $("#sGe").value.trim() || "Le Gérant";
  s.avance = Math.min(100, Math.max(0, +$("#sAv").value || 0)); Store.saveSettings(); render(); toast("Réglages enregistrés");
}

/* =================== PRO FORMA (même mise en page que le modèle Word de Music Fever) =================== */
function pfHTML(r) {
  const st = DB.settings, T = total(r), A = avance(r), num = r.num || "(attribué à l'envoi)";
  const lines = r.lines && r.lines.length ? r.lines : Object.entries(r.items || {}).filter(([, q]) => q).map(([id, q]) => pad(q) + " " + ITEM[id]);
  return `<div class="pf"><img class="wm" src="logo.png" alt="">
  ${r.demo || !REMOTE ? `<div class="dm">DOCUMENT DE DÉMONSTRATION</div>` : ""}
  <div class="hd"><div class="lg"><img src="logo.png" alt="Music Fever"><div class="ad">${esc(st.adresse)}</div><div class="ph">${esc(st.tel)}</div></div>
    <div class="rt"><div class="ban">Location de sono &amp; Divers</div><div class="cli"><u>CLIENT</u>${esc(r.client).toUpperCase()}</div></div></div>
  <div class="obj"><b>OBJET</b> : FOURNITURE DE SONO / FACTURE PROFORMA N° ${esc(num)}</div>
  <table>
    <tr><td class="k">Description de l'activité</td><td colspan="2"><b>« ${esc(r.label)} »</b> · ${esc(r.event)}, environ ${esc(r.people)} personnes</td></tr>
    <tr><td class="k">Lieu de l'activité</td><td colspan="2"><b>${esc(r.lieu)}</b> · ${esc(r.space)}</td></tr>
    <tr><td class="k">Date &amp; durée de l'activité</td><td colspan="2">${cap(dLong(r.date))}, de ${hh(r.start)} à ${hh(r.end)}</td></tr>
    <tr><th></th><th>Descriptif</th><th>Coût</th></tr>
    <tr><td class="k">Sonorisation${r.pack ? `<br><span style="font-weight:500">Pack ${esc(PACK[r.pack].name)}</span>` : ""}</td>
      <td><ul>${lines.map(l => `<li>${esc(l)}</li>`).join("")}${r.artists && r.artists !== ARTISTS[0] ? `<li>Artistes : ${esc(r.artists)}</li>` : ""}</ul></td><td class="px">${fcfa(r.price)}</td></tr>
    <tr><td class="k">Transport</td><td>${+r.transport ? "Livraison, installation et reprise du matériel" : "À négocier en fonction du lieu"}</td><td class="px">${+r.transport ? fcfa(r.transport) : "—"}</td></tr>
    ${+r.remise ? `<tr><td class="k">Remise</td><td>Geste commercial</td><td class="px">- ${fcfa(r.remise)}</td></tr>` : ""}
    <tr><td class="k">Coût de la prestation</td><td colspan="2"><b>${cap(enLettres(T))} francs CFA (${fcfa(T).replace("FCFA", "Frs CFA")})</b></td></tr>
  </table>
  <table class="tot"><tr><td>TOTAL</td><td class="v">${fcfa(T)}</td></tr>
    <tr><td>Avance à verser pour confirmation (${st.avance} %)</td><td class="v" style="color:#1E9E3E">${fcfa(A)}</td></tr>
    <tr><td>Solde à payer avant le début de l'activité</td><td class="v" style="color:#E2001A">${fcfa(T - A)}</td></tr></table>
  <div class="nb">NB : Le paiement de l'avance doit se faire une semaine (7 jours) avant le début de l'activité.${+r.transport ? "" : " Le transport est à négocier en fonction du lieu."}</div>
  <div class="bot"><div class="paybox"><b class="t">PAIEMENT</b><img src="wave-om.jpg" alt="Wave, Orange Money"><div class="n">${esc(st.tel.replace(/\s*\(démo\)/, ""))}</div><div class="md">Wave · Orange Money · Espèces · Virement</div></div>
    <div class="sig"><u>${esc(st.gerant)}</u><div class="zone"></div>Music Fever</div></div>
  <div class="ft">Music Fever · Location de sono &amp; Divers · ${esc(st.adresse)}, Abidjan<br>Pro forma valable 15 jours à compter de son envoi</div></div>`;
}
function fitPreview() {
  document.querySelectorAll(".pfwrap").forEach(w => { const pf = w.querySelector(".pf"); if (!pf) return; const k = (w.clientWidth - 20) / 794; pf.style.transform = `scale(${k})`; pf.style.transformOrigin = "top left"; w.style.height = (1123 * k + 20) + "px"; });
}
async function pdf(how) {
  const r = cur(); if (!window.html2pdf) return toast("Le module PDF charge encore, réessayez dans un instant.");
  ensureNum(r); commit(r);
  const h = $("#pfHolder"); h.innerHTML = pfHTML(r);
  await Promise.all([...h.querySelectorAll("img")].map(i => i.complete ? 1 : new Promise(ok => { i.onload = i.onerror = ok; })));
  const name = "Proforma Music Fever " + r.num + ".pdf"; toast("Préparation du PDF…");
  const w = html2pdf().set({ margin: 0, filename: name, image: { type: "jpeg", quality: 0.93 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", windowWidth: 794 }, jsPDF: { unit: "px", format: [794, 1123], orientation: "portrait", hotfixes: ["px_scaling"] } }).from(h.firstElementChild);
  try {
    if (how === "share") {
      const blob = await w.outputPdf("blob"), file = new File([blob], name, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: name });
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); toast("Partage indisponible ici : le PDF est téléchargé."); }
    } else { await w.save(); toast("PDF téléchargé"); }
  } catch (e) { if (e && e.name !== "AbortError") toast("Le PDF n'a pas pu être créé."); }
  h.innerHTML = ""; keep(() => { });
}

/* =================== ÉCOUTEURS =================== */
function bind() {
  document.querySelectorAll("[data-k]").forEach(el => {
    el.addEventListener("input", () => { S.form[el.dataset.k] = el.value; });
    el.addEventListener("change", () => { S.form[el.dataset.k] = el.value; if (el.tagName === "SELECT" || el.dataset.k === "people") refreshAdvice(); });
  });
  document.querySelectorAll("[data-chip]").forEach(el => el.addEventListener("click", e => { e.preventDefault(); S.form[el.dataset.chip] = el.dataset.v; document.querySelectorAll(`[data-chip="${el.dataset.chip}"]`).forEach(b => b.classList.toggle("on", b === el)); refreshAdvice(); }));
  document.querySelectorAll("[data-d]").forEach(el => el.addEventListener("change", () => {
    const r = cur(), was = coted(r); r[el.dataset.d] = Math.max(0, +el.value || 0);
    logAdd(r, (was ? "Prix modifié" : "Cotée") + " : total " + fcfa(total(r))); syncStatus(r); commit(r); keep(() => { });
  }));
  document.querySelectorAll("[data-item]").forEach(el => el.addEventListener("change", () => { const r = cur(); r.items[el.dataset.item] = Math.max(0, +el.value || 0); commit(r); keep(() => { }); }));
  document.querySelectorAll("[data-stock]").forEach(el => el.addEventListener("change", () => { DB.settings.stock[el.dataset.stock] = Math.max(0, +el.value || 0); Store.saveSettings(); toast("Stock mis à jour"); }));
  const dp = $("#dPack"); if (dp) dp.addEventListener("change", () => { const r = cur(), p = PACK[dp.value]; r.pack = p ? p.id : null; if (p) { r.items = { ...p.items }; r.lines = [...p.lines]; logAdd(r, "Formule : pack " + p.name); } else logAdd(r, "Formule : sur mesure"); commit(r); keep(() => { }); });
  const dl = $("#dLines"); if (dl) dl.addEventListener("change", () => { const r = cur(); r.lines = dl.value.split("\n").map(x => x.trim()).filter(Boolean); commit(r); keep(() => { }); });
  const cq = $("#cliQ"); if (cq) cq.addEventListener("input", () => { S.q = cq.value; const p = cq.selectionStart; render(); const n = $("#cliQ"); n.focus(); n.setSelectionRange(p, p); });
  fitPreview();
}
addEventListener("resize", fitPreview);

/* ---------- Icônes ---------- */
function icon(n) {
  const P = { grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>', check: '<path d="M20 6 9 17l-5-5"/>', share: '<path d="M4 12v8h16v-8"/><path d="M12 3v13"/><path d="m7 8 5-5 5 5"/>', dl: '<path d="M12 3v13"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>', wa: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2Z"/>' }[n];
  const z = n === "check" ? 28 : 20;
  return `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P}</svg>`;
}

/* ---------- Démarrage ---------- */
(async () => {
  if (MODE === "client" || !REMOTE) { if (!REMOTE) await Store.load(); render(); return; }
  render();
  if (SESSION) {
    try { await Store.load(); } catch (e) { toast("Base injoignable : " + e.message); }
    S.loading = false; render();
    setInterval(() => { if (document.visibilityState === "visible" && S.page === "cmd") Store.load().then(render).catch(() => { }); }, 60000);
  }
})();
