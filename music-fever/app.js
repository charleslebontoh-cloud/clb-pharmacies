/* Music Fever · démo 1.0.0
   Appli statique (GitHub Pages) : tout est stocké dans le navigateur (localStorage).
   Côté client : choix d'un pack ou description du besoin, puis pro forma en PDF.
   Côté gérant : demandes, agenda avec contrôle du matériel, prix, acomptes. */
"use strict";
const VERSION = "1.0.0";
const LS = "mf-demo-v1";
const DEMO_WA = "2250000000000"; // numéro factice : à remplacer par le vrai avec l'accord du gérant

/* ---------- Matériel (stock de démonstration, modifiable dans Réglages) ---------- */
const ITEMS = [
  ["cdouble", "Caisson basse double", 4],
  ["pcaisson", "Petit caisson basse", 2],
  ["colonne", "Colonne / line", 6],
  ["satellite", "Satellite", 6],
  ["retour", "Retour de scène", 6],
  ["rbatteur", "Caisson + satellite (retour batteur)", 1],
  ["mbal", "Micro baladeur", 8],
  ["mfil", "Micro à fil", 8],
  ["mpupitre", "Micro de pupitre", 2],
  ["t8", "Table de mixage 8 pistes", 2],
  ["t16", "Table de mixage 16 pistes", 1],
  ["t32", "Table de mixage 32 pistes", 1],
  ["batterie", "Batterie", 1],
  ["asolo", "Ampli guitare solo", 4],
  ["abasse", "Ampli guitare basse", 2],
  ["dj", "DJ Pro", 2],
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
    items: { batterie: 1, asolo: 4, abasse: 2 },
    lines: ["01 batterie", "04 amplis solo", "02 amplis basse"] },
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
const STATUS = { nouvelle: "Nouvelle", envoyee: "Pro forma envoyée", acompte: "Acompte reçu", solde: "Soldée", annulee: "Annulée" };
const MODES = ["Wave", "Orange Money", "Espèces", "Virement bancaire"];

/* ---------- Outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fcfa = n => (Math.round(+n || 0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " FCFA";
const uid = () => Math.random().toString(36).slice(2, 9);
const pad = n => String(n).padStart(2, "0");
const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const fromIso = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const dLong = s => s ? fromIso(s).toLocaleDateString("fr-FR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }) : "";
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const hh = t => t ? t.replace(":", "h") : "";
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove("on"), 2600); }
function waNum(tel) { let d = String(tel || "").replace(/\D/g, ""); if (d.length === 10) d = "225" + d; return d; }

/* Montant en lettres (français), ex. 300000 → « trois cent mille » */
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
  function c1000(x) {
    const c = Math.floor(x / 100), r = x % 100; let s = "";
    if (c) s = (c > 1 ? U[c] + " " : "") + "cent" + (c > 1 && r === 0 ? "s" : "");
    if (r) s += (s ? " " : "") + c100(r);
    return s;
  }
  const parts = []; const mi = Math.floor(n / 1e6), k = Math.floor((n % 1e6) / 1000), r = n % 1000;
  if (mi) parts.push(c1000(mi) + " million" + (mi > 1 ? "s" : ""));
  if (k) parts.push(k === 1 ? "mille" : c1000(k).replace(/(vingt|cent)s$/, "$1") + " mille");
  if (r) parts.push(c1000(r));
  return parts.join(" ");
}

/* ---------- Données ---------- */
let DB;
function defaults() {
  return {
    settings: { wa: DEMO_WA, gerant: "Le Gérant", adresse: "COCODY II PLATEAUX ENA", tel: "07 00 00 00 00 (démo)", avance: 50, stock: Object.fromEntries(ITEMS.map(([id, , q]) => [id, q])) },
    seq: 7,
    reqs: sampleReqs(),
  };
}
function load() { try { DB = JSON.parse(localStorage.getItem(LS)); } catch (e) { DB = null; } if (!DB || !DB.reqs) { DB = defaults(); save(); } }
function save() { localStorage.setItem(LS, JSON.stringify(DB)); }
function nextNum() { DB.seq++; const d = new Date(); return pad(DB.seq) + "-" + pad(d.getMonth() + 1) + "-" + d.getFullYear(); }

function sampleReqs() {
  const mk = (o) => {
    const p = o.pack ? PACK[o.pack] : null;
    return Object.assign({ id: uid(), created: "2026-12-" + (12 + o.n), items: p ? { ...p.items } : {}, lines: p ? [...p.lines] : [], price: p ? p.price : 0, transport: 0, remise: 0, payments: [], note: "", maps: "", mode: p ? "pack" : "mesure", demo: true }, o);
  };
  return [
    mk({ n: 1, num: "01-12-2026", pack: "memorial", event: "Condoléances / funérailles", label: "Réception de condoléances, famille N'Guessan", date: "2027-01-08", start: "15:00", end: "21:00", lieu: "Domicile familial, Bingerville", space: "Villa / domicile", artists: ARTISTS[2], people: 120, client: "Famille N'Guessan (exemple)", tel: "07 00 00 00 01", status: "acompte", payments: [{ d: "2026-12-22", m: 25000, mode: "Wave" }] }),
    mk({ n: 2, num: "02-12-2026", pack: "wedding", event: "Mariage", label: "Mariage de Kouassi et Aya", date: "2027-01-09", start: "14:00", end: "23:00", lieu: "Salle des fêtes, Riviera 3", space: "Salle", artists: ARTISTS[0], people: 180, client: "M. Kouassi (exemple)", tel: "07 00 00 00 02", status: "acompte", transport: 15000, payments: [{ d: "2026-12-20", m: 72500, mode: "Orange Money" }] }),
    mk({ n: 3, num: "03-12-2026", pack: "basic", event: "Baptême", label: "Baptême de la petite Grâce", date: "2027-01-10", start: "12:00", end: "18:00", lieu: "Villa, Angré 8e tranche", space: "Villa / domicile", artists: ARTISTS[0], people: 80, client: "Mme Yao (exemple)", tel: "07 00 00 00 03", status: "envoyee" }),
    mk({ n: 4, num: "04-12-2026", pack: "pro", event: "Conférence / réunion", label: "Séminaire annuel", date: "2027-01-14", start: "08:30", end: "17:00", lieu: "Salle de conférence, Plateau", space: "Hôtel", artists: ARTISTS[0], people: 60, client: "Société Atlas SARL (exemple)", tel: "07 00 00 00 04", status: "solde", payments: [{ d: "2026-12-18", m: 40000, mode: "Virement bancaire" }, { d: "2026-12-24", m: 40000, mode: "Virement bancaire" }] }),
    mk({ n: 5, num: "05-12-2026", pack: "musicos", event: "Concert", label: "Soirée orchestre", date: "2027-01-16", start: "19:00", end: "02:00", lieu: "Hôtel, Cocody", space: "Salle", artists: ARTISTS[3], people: 250, client: "Association Les Amis du Jazz (exemple)", tel: "07 00 00 00 05", status: "nouvelle" }),
    mk({ n: 6, num: "06-12-2026", pack: "pleinair", event: "Réception", label: "Fête de quartier", date: "2027-01-16", start: "16:00", end: "23:30", lieu: "Esplanade, Yopougon", space: "Plein air", artists: ARTISTS[3], people: 300, client: "Comité de quartier (exemple)", tel: "07 00 00 00 06", status: "nouvelle", note: "Demande arrivée après la Soirée orchestre du même jour." }),
    mk({ n: 7, num: "07-12-2026", pack: null, mode: "mesure", event: "Festival", label: "Festival des Lagunes (exemple)", date: "2027-02-20", start: "16:00", end: "23:59", lieu: "Plein air, Grand-Bassam", space: "Plein air", artists: ARTISTS[3], people: 2000, client: "Comité d'organisation (exemple)", tel: "07 00 00 00 07", status: "nouvelle", note: "Deux scènes, cinq groupes, deux soirs. Besoin de lumière à prévoir." }),
  ];
}

/* ---------- Calculs ---------- */
const total = r => Math.max(0, (+r.price || 0) + (+r.transport || 0) - (+r.remise || 0));
const paid = r => (r.payments || []).reduce((s, p) => s + (+p.m || 0), 0);
const avance = r => Math.round(total(r) * (DB.settings.avance / 100) / 500) * 500;
const isMesure = r => r.mode === "mesure" && !(+r.price);
function mins(t) { const [h, m] = (t || "00:00").split(":").map(Number); return h * 60 + m; }
function span(r) { const s = mins(r.start); let e = mins(r.end); if (e <= s) e += 1440; return [s, e]; }
/* Conflit : sur une même date, si des créneaux se chevauchent et que le matériel demandé dépasse le stock */
function conflicts(r) {
  if (r.status === "annulee") return [];
  const [s, e] = span(r);
  const same = DB.reqs.filter(o => o.id !== r.id && o.status !== "annulee" && o.date === r.date && (() => { const [a, b] = span(o); return a < e && s < b; })());
  if (!same.length) return [];
  const out = [];
  for (const [id, q] of Object.entries(r.items || {})) {
    if (!q) continue;
    const need = q + same.reduce((t, o) => t + (+(o.items || {})[id] || 0), 0);
    const st = +DB.settings.stock[id] || 0;
    if (need > st) out.push({ id, need, st, with: same.filter(o => (o.items || {})[id]).map(o => o.label) });
  }
  return out;
}
function syncStatus(r) {
  if (r.status === "annulee") return;
  const p = paid(r), t = total(r);
  if (t && p >= t) r.status = "solde";
  else if (p > 0 && p >= avance(r) && r.status !== "solde") r.status = "acompte";
}

/* ---------- Conseil de pack à partir de la description ---------- */
function suggest(f) {
  const n = +f.people || 0, ev = f.event || "", sp = f.space || "", art = f.artists || "";
  const outdoor = sp === "Plein air";
  const band = art === ARTISTS[3];
  if (ev === "Festival" || n > 400) return { id: null, why: "Pour un festival ou plus de 400 personnes, Music Fever prépare une offre sur mesure selon le site, les scènes et le programme." };
  if (art === ARTISTS[4]) return { id: "backline", why: "Vous avez déjà la sono : le pack Backline apporte la batterie et les amplis pour les musiciens." };
  if (band) return outdoor ? { id: "pleinair", why: "Un orchestre en plein air demande plus de puissance et un retour batteur : c'est le pack Plein air." }
    : { id: "musicos", why: "Un orchestre complet en salle : le pack Musicos couvre la batterie, les amplis et la table 32 pistes." };
  if (ev === "Conférence / réunion") return { id: "pro", why: "Pour une conférence, le pack Professionnel prévoit un micro de pupitre et deux micros baladeurs." };
  if (ev === "Condoléances / funérailles" || ev === "Veillée") return { id: "memorial", why: "Pour des condoléances ou une veillée, le pack Memorial Service prévoit quatre micros à fil pour les prises de parole." };
  if (outdoor && n > 200) return { id: "pleinair", why: "Plus de 200 personnes en plein air : il faut la puissance du pack Plein air." };
  if (ev === "Mariage") return n > 200 ? { id: "pleinair", why: "Au-delà de 200 invités, le pack Plein air garde un son clair partout." } : { id: "wedding", why: "Le pack Wedding est prévu pour un mariage de 100 à 200 personnes, avec DJ." };
  if (n > 120) return { id: "wedding", why: "Avec plus de 120 personnes, les caissons doubles du pack Wedding conviennent mieux." };
  return { id: "basic", why: "Pour une fête familiale de cette taille, le pack Basic suffit, DJ compris." };
}

/* ---------- Navigation ---------- */
let S = { tab: "client", view: "home", adminView: "list", sel: null, form: null, last: null, month: null, day: null };
function go(tab) { S.tab = tab; if (tab === "client" && S.view === "done") S.view = "home"; render(); scrollTo(0, 0); }
function render() {
  $("#tabClient").classList.toggle("on", S.tab === "client");
  $("#tabAdmin").classList.toggle("on", S.tab === "admin");
  $("#app").innerHTML = S.tab === "client" ? client() : admin();
  bind();
}
const foot = () => `<footer class="v">Music Fever · démo ${VERSION}</footer>`;

/* =================== CÔTÉ CLIENT =================== */
function client() {
  if (S.view === "packs") return packsView();
  if (S.view === "form") return formView();
  if (S.view === "done") return doneView();
  return `
  <section class="hero"><span class="tag">LOCATION SONO</span>
    <h1>La sono de votre événement, sans appel ni attente</h1>
    <p>Choisissez un pack ou décrivez votre événement. Vous recevez votre facture pro forma tout de suite.</p></section>
  <div class="choices">
    <button class="choice" onclick="S.view='packs';render();scrollTo(0,0)"><div class="ic" style="background:var(--green)">${icon("grid")}</div><b>Choisir un pack</b><span>7 formules prêtes, prix affiché</span></button>
    <button class="choice" onclick="startForm(null)"><div class="ic" style="background:var(--blue)">${icon("edit")}</div><b>Décrire mon besoin</b><span>On vous conseille le bon matériel</span></button>
  </div>
  <h2>Nos packs</h2>${packGrid()}
  <p class="small muted" style="margin-top:12px">Transport à négocier en fonction du lieu. Pour un festival ou un très grand événement, demandez une offre sur mesure.</p>${foot()}`;
}
function packGrid() {
  return `<div class="packs">${PACKS.map(p => `
    <div class="pack"><div class="hd" style="background:${p.color}"><small>PACK</small><b>${p.name}</b></div>
    <div class="bd"><div class="ideal">Idéal pour : ${esc(p.ideal)}</div><ul>${p.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
    <div class="px">${fcfa(p.price).replace(" FCFA", "")} <span>FCFA</span></div><div class="nb">Transport à négocier selon le lieu</div>
    <button class="btn full" onclick="startForm('${p.id}')">Réserver ce pack</button></div></div>`).join("")}</div>`;
}
function packsView() { return `<button class="back" onclick="S.view='home';render()">‹ Retour</button><h1>Nos packs</h1><p class="lead">Les prix comprennent le matériel et le DJ quand il est indiqué.</p>${packGrid()}${foot()}`; }

function startForm(packId) {
  S.form = { mode: packId ? "pack" : "besoin", pack: packId, event: packId === "wedding" ? "Mariage" : packId === "memorial" ? "Condoléances / funérailles" : packId === "pro" ? "Conférence / réunion" : "", label: "", date: "", start: "", end: "", lieu: "", maps: "", space: packId === "pleinair" ? "Plein air" : "", artists: packId === "backline" ? ARTISTS[4] : (packId === "musicos" || packId === "pleinair") ? ARTISTS[3] : "", people: "", client: "", tel: "", note: "", errors: [] };
  S.view = "form"; render(); scrollTo(0, 0);
}
function opt(list, v) { return `<option value="">Choisir…</option>` + list.map(x => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join(""); }
function formView() {
  const f = S.form, p = f.pack ? PACK[f.pack] : null;
  const sg = f.mode === "besoin" && f.event && f.people && f.space && f.artists ? suggest(f) : null;
  return `<button class="back" onclick="S.view='home';render()">‹ Retour</button>
  <h1>${p ? "Réserver le pack " + esc(p.name) : "Décrivez votre événement"}</h1>
  <p class="lead">${p ? "Quelques informations sur votre événement, et la pro forma est prête." : "Répondez aux questions : l'appli vous propose le pack qui convient, ou une offre sur mesure."}</p>
  ${p ? `<div class="sel" style="background:${p.color}"><div class="grow"><small>Pack choisi</small><br><b>${esc(p.name)} · ${fcfa(p.price)}</b></div><button onclick="S.form.pack=null;S.form.mode='besoin';render()">Changer</button></div>` : ""}
  <div class="card">
    <label class="f"><span>Type d'événement</span><select data-k="event">${opt(EVENTS, f.event)}</select></label>
    <label class="f"><span>Nom de l'événement <i>(facultatif)</i></span><input data-k="label" value="${esc(f.label)}" placeholder="Ex. Mariage de Paul et Awa"></label>
    <label class="f"><span>Date</span><input type="date" data-k="date" value="${esc(f.date)}" min="${iso(new Date())}"></label>
    <div class="row2"><label class="f"><span>Heure de début</span><input type="time" data-k="start" value="${esc(f.start)}"></label>
    <label class="f"><span>Heure de fin</span><input type="time" data-k="end" value="${esc(f.end)}"></label></div>
    <label class="f"><span>Lieu de l'événement</span><input data-k="lieu" value="${esc(f.lieu)}" placeholder="Quartier, commune, nom de la salle"></label>
    <label class="f"><span>Lien Google Maps <i>(facultatif)</i></span><input data-k="maps" value="${esc(f.maps)}" placeholder="Collez le lien partagé depuis Maps" inputmode="url"></label>
    <div class="btns" style="margin:-4px 0 14px"><button class="btn sm alt" onclick="myPos()">${icon("pin")} Ma position actuelle</button>
      <button class="btn sm ghost" onclick="openMaps()">Chercher le lieu sur Maps</button></div>
    <div class="f" role="group" aria-label="Espace à sonoriser"><span>Espace à sonoriser</span><div class="chips">${SPACES.map(x => `<button class="chip ${f.space === x ? "on" : ""}" data-chip="space" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>
    <label class="f"><span>Intervention d'artistes</span><select data-k="artists">${opt(ARTISTS, f.artists)}</select></label>
    <label class="f"><span>Nombre de personnes prévues</span><input type="number" min="1" inputmode="numeric" data-k="people" value="${esc(f.people)}" placeholder="Ex. 150"></label>
    ${f.mode === "besoin" ? `<label class="f"><span>Autre chose à savoir ? <i>(facultatif)</i></span><textarea data-k="note" placeholder="Ex. deux chanteurs, un pianiste, besoin d'un micro pour le prêtre">${esc(f.note)}</textarea></label>` : ""}
  </div>
  ${sg ? adviceBox(sg) : ""}
  <div class="card"><h3>Vos coordonnées</h3>
    <label class="f"><span>Nom ou structure</span><input data-k="client" value="${esc(f.client)}" placeholder="Ex. Famille Koné, Paroisse…" autocomplete="name"></label>
    <label class="f"><span>Téléphone WhatsApp</span><input type="tel" data-k="tel" value="${esc(f.tel)}" placeholder="07 00 00 00 00" autocomplete="tel"></label>
    ${f.mode === "pack" ? `<label class="f"><span>Remarque <i>(facultatif)</i></span><textarea data-k="note">${esc(f.note)}</textarea></label>` : ""}
  </div>
  ${f.errors.length ? `<div class="alert">${f.errors.map(esc).join("<br>")}</div>` : ""}
  <button class="btn full" style="padding:15px" onclick="submitForm()">${f.pack ? "Obtenir ma pro forma" : sg && !sg.id ? "Envoyer ma demande sur mesure" : "Obtenir ma pro forma"}</button>
  ${foot()}`;
}
function adviceBox(sg) {
  if (!sg.id) return `<div class="advice"><small>Notre conseil</small><br><b class="n">Offre sur mesure</b><div class="why">${esc(sg.why)}</div><div class="small">Votre demande part chez Music Fever, qui vous renvoie une pro forma chiffrée.</div></div>`;
  const p = PACK[sg.id];
  return `<div class="advice"><small>Notre conseil</small><br><b class="n">Pack ${esc(p.name)} · ${fcfa(p.price)}</b><div class="why">${esc(sg.why)}</div>
  <div class="btns"><button class="btn sm" onclick="S.form.pack='${p.id}';S.form.mode='pack';render()">Prendre ce pack</button>
  <button class="btn sm alt" onclick="S.form.custom=true;submitForm()">Je préfère du sur mesure</button></div></div>`;
}
function myPos() {
  if (!navigator.geolocation) return toast("La localisation n'est pas disponible sur cet appareil.");
  toast("Recherche de votre position…");
  navigator.geolocation.getCurrentPosition(p => {
    S.form.maps = "https://maps.google.com/?q=" + p.coords.latitude.toFixed(6) + "," + p.coords.longitude.toFixed(6);
    render(); toast("Position ajoutée");
  }, () => toast("Position refusée ou introuvable. Collez plutôt le lien Maps."), { enableHighAccuracy: true, timeout: 12000 });
}
function openMaps() { const q = S.form.lieu || "Abidjan"; open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q), "_blank"); }

function submitForm() {
  const f = S.form, e = [];
  if (!f.event) e.push("Indiquez le type d'événement.");
  if (!f.date) e.push("Indiquez la date.");
  if (!f.start || !f.end) e.push("Indiquez l'heure de début et l'heure de fin.");
  if (!f.lieu.trim()) e.push("Indiquez le lieu.");
  if (!f.space) e.push("Choisissez l'espace à sonoriser.");
  if (!f.artists) e.push("Précisez l'intervention d'artistes.");
  if (!(+f.people > 0)) e.push("Indiquez le nombre de personnes.");
  if (!f.client.trim()) e.push("Indiquez votre nom.");
  if (waNum(f.tel).length < 11) e.push("Indiquez un numéro de téléphone valable.");
  if (f.maps && !/^https:\/\/([a-z0-9-]+\.)*(google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)\//i.test(f.maps.trim())) e.push("Le lien Maps doit venir de Google Maps.");
  f.errors = e; if (e.length) { render(); scrollTo(0, document.body.scrollHeight); return; }
  let pack = f.pack ? PACK[f.pack] : null;
  if (!pack && !f.custom) { const sg = suggest(f); if (sg.id) pack = PACK[sg.id]; }
  const r = {
    id: uid(), num: nextNum(), created: iso(new Date()), mode: pack ? "pack" : "mesure", pack: pack ? pack.id : null,
    event: f.event, label: f.label.trim() || f.event, date: f.date, start: f.start, end: f.end, lieu: f.lieu.trim(), maps: (f.maps || "").trim(),
    space: f.space, artists: f.artists, people: +f.people, client: f.client.trim(), tel: f.tel.trim(), note: (f.note || "").trim(),
    items: pack ? { ...pack.items } : {}, lines: pack ? [...pack.lines] : [], price: pack ? pack.price : 0, transport: 0, remise: 0, payments: [], status: "nouvelle",
  };
  DB.reqs.push(r); save(); S.last = r.id; S.view = "done"; render(); scrollTo(0, 0);
}
function doneView() {
  const r = DB.reqs.find(x => x.id === S.last); if (!r) { S.view = "home"; return client(); }
  const m = isMesure(r);
  return `<div class="ok-ic">${icon("check")}</div>
  <h1>${m ? "Demande envoyée" : "Votre pro forma est prête"}</h1>
  <p class="lead">${m ? "Music Fever étudie votre besoin et vous renvoie une pro forma chiffrée sur WhatsApp." : "Le prix du transport sera fixé avec Music Fever selon le lieu. Pour confirmer, versez l'avance indiquée."}</p>
  <div class="card summary"><dl>
    <dt>N°</dt><dd>${esc(r.num)}</dd><dt>Événement</dt><dd>${esc(r.label)}</dd><dt>Date</dt><dd>${cap(dLong(r.date))}</dd>
    <dt>Horaires</dt><dd>${hh(r.start)} à ${hh(r.end)}</dd><dt>Lieu</dt><dd>${esc(r.lieu)}</dd>
    <dt>Formule</dt><dd>${r.pack ? "Pack " + esc(PACK[r.pack].name) : "Sur mesure"}</dd>
    ${m ? "" : `<dt>Montant</dt><dd>${fcfa(total(r))}</dd><dt>Avance</dt><dd>${fcfa(avance(r))}</dd>`}</dl></div>
  <div class="pfwrap" id="pfPrev">${pfHTML(r)}</div>
  <div class="btns" style="flex-direction:column">
    <button class="btn wa full" onclick="sendToMF('${r.id}')">${icon("wa")} Envoyer ma demande à Music Fever</button>
    <button class="btn full" onclick="pdf('${r.id}','share')">${icon("share")} Partager la pro forma (PDF)</button>
    <button class="btn alt full" onclick="pdf('${r.id}','save')">${icon("dl")} Télécharger le PDF</button>
    <button class="btn ghost full" onclick="S.view='home';render();scrollTo(0,0)">Faire une autre demande</button>
  </div>${foot()}`;
}
function sendToMF(id) {
  const r = DB.reqs.find(x => x.id === id);
  const t = [`Bonjour Music Fever, voici ma demande (pro forma N° ${r.num}).`,
    `Événement : ${r.label} (${r.event})`, `Date : ${cap(dLong(r.date))}, de ${hh(r.start)} à ${hh(r.end)}`,
    `Lieu : ${r.lieu}${r.maps ? " · " + r.maps : ""}`, `Espace : ${r.space}`, `Artistes : ${r.artists}`, `Personnes : ${r.people}`,
    `Formule : ${r.pack ? "Pack " + PACK[r.pack].name + " (" + fcfa(r.price) + ")" : "Sur mesure"}`,
    r.note ? `Remarque : ${r.note}` : "", `Nom : ${r.client} · ${r.tel}`].filter(Boolean).join("\n");
  if (DB.settings.wa === DEMO_WA) toast("Démo : le numéro WhatsApp est factice, le message ne partira pas.");
  open("https://wa.me/" + DB.settings.wa + "?text=" + encodeURIComponent(t), "_blank");
}

/* =================== PRO FORMA =================== */
function pfHTML(r) {
  const st = DB.settings, m = isMesure(r), T = total(r), A = avance(r);
  const lines = (r.lines && r.lines.length ? r.lines : Object.entries(r.items || {}).filter(([, q]) => q).map(([id, q]) => pad(q) + " " + ITEM[id]));
  return `<div class="pf">
  <img class="wm" src="logo.png" alt="">
  ${r.demo || st.wa === DEMO_WA ? `<div class="dm">DOCUMENT DE DÉMONSTRATION</div>` : ""}
  <div class="hd"><div class="lg"><img src="logo.png" alt="Music Fever"><div class="ad">${esc(st.adresse)}</div><div class="ph">${esc(st.tel)}</div></div>
    <div class="rt"><div class="ban">Location de sono &amp; Divers</div><div class="cli"><u>CLIENT</u>${esc(r.client).toUpperCase()}</div></div></div>
  <div class="obj"><b>OBJET</b> : FOURNITURE DE SONO / FACTURE PROFORMA N° ${esc(r.num)}</div>
  <table>
    <tr><td class="k">Description de l'activité</td><td colspan="2"><b>« ${esc(r.label)} »</b> · ${esc(r.event)}, environ ${esc(r.people)} personnes</td></tr>
    <tr><td class="k">Lieu de l'activité</td><td colspan="2"><b>${esc(r.lieu)}</b> · ${esc(r.space)}</td></tr>
    <tr><td class="k">Date &amp; durée de l'activité</td><td colspan="2">${cap(dLong(r.date))}, de ${hh(r.start)} à ${hh(r.end)}</td></tr>
    <tr><th></th><th>Descriptif</th><th>Coût</th></tr>
    <tr><td class="k">Sonorisation${r.pack ? `<br><span style="font-weight:500">Pack ${esc(PACK[r.pack].name)}</span>` : ""}</td>
      <td><ul>${m && !lines.length ? `<li>Matériel défini selon votre besoin</li>` : lines.map(l => `<li>${esc(l)}</li>`).join("")}${r.artists && r.artists !== ARTISTS[0] ? `<li>Artistes : ${esc(r.artists)}</li>` : ""}</ul></td>
      <td class="px">${m ? "À chiffrer" : fcfa(r.price)}</td></tr>
    <tr><td class="k">Transport</td><td>${+r.transport ? "Livraison, installation et reprise du matériel" : "À négocier en fonction du lieu"}</td><td class="px">${+r.transport ? fcfa(r.transport) : "—"}</td></tr>
    ${+r.remise ? `<tr><td class="k">Remise</td><td>Geste commercial</td><td class="px">- ${fcfa(r.remise)}</td></tr>` : ""}
    <tr><td class="k">Coût de la prestation</td><td colspan="2"><b>${m ? "Prix communiqué par Music Fever après étude de la demande" : cap(enLettres(T)) + " francs CFA (" + fcfa(T).replace("FCFA", "Frs CFA") + ")"}</b></td></tr>
  </table>
  <table class="tot">
    <tr><td>TOTAL</td><td class="v">${m ? "À chiffrer" : fcfa(T)}</td></tr>
    <tr><td>Avance à verser pour confirmation (${st.avance} %)</td><td class="v" style="color:#1E9E3E">${m ? "—" : fcfa(A)}</td></tr>
    <tr><td>Solde à payer avant le début de l'activité</td><td class="v" style="color:#E2001A">${m ? "—" : fcfa(T - A)}</td></tr>
  </table>
  <div class="nb">NB : Le paiement de l'avance doit se faire une semaine (7 jours) avant le début de l'activité.${+r.transport ? "" : " Le transport est à négocier en fonction du lieu."}</div>
  <div class="bot"><div class="paybox"><b class="t">PAIEMENT</b><img src="wave-om.jpg" alt="Wave, Orange Money"><div class="n">${esc(st.tel.replace(/\s*\(démo\)/, ""))}</div><div class="md">Wave · Orange Money · Espèces · Virement</div></div>
    <div class="sig"><u>${esc(st.gerant)}</u><div class="zone"></div>Music Fever</div></div>
  <div class="ft">Music Fever · Location de sono &amp; Divers · ${esc(st.adresse)}, Abidjan<br>Pro forma valable 15 jours à compter du ${new Date((r.created || iso(new Date())) + "T12:00").toLocaleDateString("fr-FR")}</div>
  </div>`;
}
function fitPreview() {
  document.querySelectorAll(".pfwrap").forEach(w => {
    const pf = w.querySelector(".pf"); if (!pf) return;
    const k = (w.clientWidth - 20) / 794; pf.style.transform = `scale(${k})`; pf.style.transformOrigin = "top left";
    w.style.height = (1123 * k + 20) + "px";
  });
}
async function pdf(id, how) {
  const r = DB.reqs.find(x => x.id === id);
  if (!window.html2pdf) return toast("Le module PDF charge encore, réessayez dans un instant.");
  const h = $("#pfHolder"); h.innerHTML = pfHTML(r);
  await Promise.all([...h.querySelectorAll("img")].map(i => i.complete ? 1 : new Promise(ok => { i.onload = i.onerror = ok; })));
  const name = "Proforma Music Fever " + r.num + ".pdf";
  toast("Préparation du PDF…");
  const worker = html2pdf().set({ margin: 0, filename: name, image: { type: "jpeg", quality: 0.93 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", windowWidth: 794 }, jsPDF: { unit: "px", format: [794, 1123], orientation: "portrait", hotfixes: ["px_scaling"] } }).from(h.firstElementChild);
  try {
    if (how === "share") {
      const blob = await worker.outputPdf("blob");
      const file = new File([blob], name, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); }
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); toast("Partage indisponible ici : le PDF est téléchargé."); }
    } else { await worker.save(); toast("PDF téléchargé"); }
  } catch (e) { if (e && e.name !== "AbortError") toast("Le PDF n'a pas pu être créé."); }
  h.innerHTML = "";
}

/* =================== ESPACE GÉRANT =================== */
function admin() {
  const head = `<div class="sub">${[["list", "Demandes"], ["agenda", "Agenda"], ["pay", "Acomptes"], ["set", "Réglages"]].map(([k, n]) => `<button class="${S.adminView === k ? "on" : ""}" onclick="S.adminView='${k}';S.sel=null;render()">${n}</button>`).join("")}</div>`;
  if (S.sel) return detailView();
  const body = S.adminView === "agenda" ? agendaView() : S.adminView === "pay" ? payView() : S.adminView === "set" ? setView() : listView();
  return `<h1 style="margin-top:14px">Espace gérant</h1><p class="small muted" style="margin:0">Dans la vraie version, cet espace sera protégé par un code.</p>${head}${body}${foot()}`;
}
function reqCard(r) {
  const d = fromIso(r.date), cf = conflicts(r).length, m = isMesure(r);
  const col = cf ? "var(--bad)" : { nouvelle: "var(--blue)", envoyee: "var(--orange)", acompte: "var(--green)", solde: "var(--deep)", annulee: "#bbb" }[r.status];
  return `<div class="req" style="border-left-color:${col}" onclick="S.sel='${r.id}';render();scrollTo(0,0)">
    <div class="d"><b>${pad(d.getDate())}</b><small>${d.toLocaleDateString("fr-FR", { month: "short" })}</small></div>
    <div class="m"><b>${esc(r.label)}</b><span>${esc(r.client)} · ${hh(r.start)}-${hh(r.end)}</span><br>
      <span class="st st-${m && r.status === "nouvelle" ? "mesure" : r.status}">${m && r.status === "nouvelle" ? "Sur mesure à chiffrer" : STATUS[r.status]}</span>${cf ? `<span class="cf">Conflit matériel</span>` : ""}</div>
    <div class="r">${m ? "—" : fcfa(total(r))}<br><span class="small muted" style="font-weight:500">${r.pack ? esc(PACK[r.pack].name) : "Sur mesure"}</span></div></div>`;
}
let F = "actives";
function listView() {
  const today = iso(new Date());
  let L = [...DB.reqs].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const nb = { actives: L.filter(r => r.status !== "annulee" && r.date >= today).length, nouvelles: L.filter(r => r.status === "nouvelle").length, passees: L.filter(r => r.date < today).length, toutes: L.length };
  if (F === "actives") L = L.filter(r => r.status !== "annulee" && r.date >= today);
  if (F === "nouvelles") L = L.filter(r => r.status === "nouvelle");
  if (F === "passees") L = L.filter(r => r.date < today);
  const conf = DB.reqs.filter(r => conflicts(r).length && r.date >= today);
  const enc = DB.reqs.filter(r => r.status !== "annulee").reduce((s, r) => s + paid(r), 0);
  const att = DB.reqs.filter(r => r.status !== "annulee" && !isMesure(r)).reduce((s, r) => s + Math.max(0, total(r) - paid(r)), 0);
  return `<div class="kpis"><div class="kpi"><small>À traiter</small><b>${nb.nouvelles}</b></div><div class="kpi"><small>Encaissé</small><b>${fcfa(enc)}</b></div><div class="kpi"><small>Reste à encaisser</small><b>${fcfa(att)}</b></div></div>
  ${conf.length ? `<div class="alert"><b>${conf.length} demandes se disputent le même matériel.</b> Ouvrez-les pour ajuster le matériel ou proposer une autre date.</div>` : ""}
  <div class="chips" style="margin-bottom:10px">${[["actives", "À venir"], ["nouvelles", "Nouvelles"], ["passees", "Passées"], ["toutes", "Toutes"]].map(([k, n]) => `<button class="chip ${F === k ? "on" : ""}" onclick="F='${k}';render()">${n} (${nb[k]})</button>`).join("")}</div>
  ${L.length ? L.map(reqCard).join("") : `<div class="card muted">Aucune demande dans cette liste.</div>`}`;
}
function detailView() {
  const r = DB.reqs.find(x => x.id === S.sel); if (!r) { S.sel = null; return admin(); }
  const cf = conflicts(r), T = total(r), P = paid(r), A = avance(r), m = isMesure(r);
  const inv = ITEMS.map(([id, n]) => `<span>${esc(n)} <i class="small muted">(stock ${DB.settings.stock[id] || 0})</i></span><input type="number" min="0" inputmode="numeric" value="${(r.items || {})[id] || 0}" data-item="${id}">`).join("");
  return `<button class="back" onclick="S.sel=null;render()">‹ Toutes les demandes</button>
  <h1 style="font-size:22px">${esc(r.label)}</h1>
  <p class="lead">${esc(r.client)} · pro forma N° ${esc(r.num)}</p>
  ${cf.length ? `<div class="alert"><b>Conflit de matériel ce jour-là</b><br>${cf.map(c => `${esc(ITEM[c.id])} : ${c.need} demandés pour ${c.st} en stock (avec ${c.with.map(esc).join(", ")})`).join("<br>")}</div>` : ""}
  <div class="card summary"><dl>
    <dt>Type</dt><dd>${esc(r.event)}</dd><dt>Date</dt><dd>${cap(dLong(r.date))}</dd><dt>Horaires</dt><dd>${hh(r.start)} à ${hh(r.end)}</dd>
    <dt>Lieu</dt><dd>${esc(r.lieu)}${r.maps ? ` · <a href="${esc(r.maps)}" target="_blank" rel="noopener">ouvrir le plan</a>` : ""}</dd>
    <dt>Espace</dt><dd>${esc(r.space)}</dd><dt>Artistes</dt><dd>${esc(r.artists)}</dd><dt>Personnes</dt><dd>${esc(r.people)}</dd>
    <dt>Téléphone</dt><dd><a href="tel:+${waNum(r.tel)}">${esc(r.tel)}</a></dd>${r.note ? `<dt>Remarque</dt><dd>${esc(r.note)}</dd>` : ""}</dl></div>
  <div class="card"><h3>Statut</h3><div class="chips">${Object.entries(STATUS).map(([k, n]) => `<button class="chip ${r.status === k ? "on" : ""}" onclick="setSt('${k}')">${n}</button>`).join("")}</div></div>
  <div class="card"><h3>Prix de la pro forma</h3>
    <label class="f"><span>Formule</span><select id="dPack"><option value="">Sur mesure</option>${PACKS.map(p => `<option value="${p.id}" ${r.pack === p.id ? "selected" : ""}>Pack ${p.name} (${fcfa(p.price)})</option>`).join("")}</select></label>
    <div class="row3"><label class="f"><span>Prestation</span><input type="number" min="0" inputmode="numeric" data-d="price" value="${+r.price || 0}"></label>
    <label class="f"><span>Transport</span><input type="number" min="0" inputmode="numeric" data-d="transport" value="${+r.transport || 0}"></label>
    <label class="f"><span>Remise</span><input type="number" min="0" inputmode="numeric" data-d="remise" value="${+r.remise || 0}"></label></div>
    <p style="margin:0"><b>Total ${fcfa(T)}</b> · avance ${fcfa(A)} · solde ${fcfa(T - A)}</p>
    <p class="small muted" style="margin:4px 0 0">Laissez le transport à 0 pour afficher « à négocier » sur la pro forma.</p></div>
  <div class="card"><h3>Matériel engagé</h3><p class="small muted" style="margin:0 0 8px">Sert au contrôle des conflits dans l'agenda.</p><div class="inv">${inv}</div>
    <label class="f" style="margin-top:12px"><span>Lignes affichées sur la pro forma <i>(une par ligne)</i></span><textarea id="dLines" style="min-height:140px">${esc((r.lines || []).join("\n"))}</textarea></label>
    <button class="btn sm alt" onclick="linesFromItems()">Recalculer les lignes depuis le matériel</button></div>
  <div class="card"><h3>Acomptes</h3>
    ${m ? `<p class="muted small">Chiffrez d'abord la demande.</p>` : `<div class="bar"><i style="width:${T ? Math.min(100, P / T * 100) : 0}%"></i></div><p class="small" style="margin:0 0 8px">${fcfa(P)} reçus sur ${fcfa(T)} · reste ${fcfa(Math.max(0, T - P))}${P < A ? ` · avance attendue ${fcfa(A)}` : ""}</p>`}
    ${(r.payments || []).map((p, i) => `<div class="pay"><span>${new Date(p.d + "T12:00").toLocaleDateString("fr-FR")} · ${esc(p.mode)}</span><span><b>${fcfa(p.m)}</b> <button class="btn ghost sm" onclick="delPay(${i})">Retirer</button></span></div>`).join("")}
    <div class="row3" style="margin-top:10px"><input type="number" min="0" inputmode="numeric" id="pM" placeholder="Montant"><select id="pMode">${MODES.map(x => `<option>${x}</option>`).join("")}</select><input type="date" id="pD" value="${iso(new Date())}"></div>
    <button class="btn sm" style="margin-top:8px" onclick="addPay()">Enregistrer le versement</button></div>
  <div class="pfwrap">${pfHTML(r)}</div>
  <div class="btns" style="flex-direction:column">
    <button class="btn wa full" onclick="sendToClient()">${icon("wa")} Envoyer la pro forma au client</button>
    <button class="btn full" onclick="pdf('${r.id}','share')">${icon("share")} Partager le PDF</button>
    <button class="btn alt full" onclick="pdf('${r.id}','save')">${icon("dl")} Télécharger le PDF</button>
    <button class="btn ghost full" style="color:var(--bad)" onclick="delReq()">Supprimer cette demande</button></div>`;
}
const cur = () => DB.reqs.find(x => x.id === S.sel);
function setSt(k) { cur().status = k; save(); render(); }
function linesFromItems() { const r = cur(); r.lines = Object.entries(r.items).filter(([, q]) => q > 0).map(([id, q]) => pad(q) + " " + ITEM[id].toLowerCase()); save(); render(); toast("Lignes recalculées"); }
function addPay() {
  const r = cur(), m = +$("#pM").value; if (!(m > 0)) return toast("Indiquez un montant.");
  r.payments.push({ m, mode: $("#pMode").value, d: $("#pD").value || iso(new Date()) }); syncStatus(r); save(); render(); toast("Versement enregistré");
}
function delPay(i) { const r = cur(); r.payments.splice(i, 1); save(); render(); }
function delReq() { if (!confirm("Supprimer cette demande ?")) return; DB.reqs = DB.reqs.filter(x => x.id !== S.sel); S.sel = null; save(); render(); }
function sendToClient() {
  const r = cur(), m = isMesure(r);
  if (m) return toast("Indiquez d'abord le prix de la prestation.");
  if (r.status === "nouvelle") { r.status = "envoyee"; save(); }
  const t = [`Bonjour ${r.client}, voici votre pro forma Music Fever N° ${r.num}.`, `${r.label}, ${dLong(r.date)}, de ${hh(r.start)} à ${hh(r.end)}, ${r.lieu}.`,
    `Total : ${fcfa(total(r))}${+r.transport ? " (transport compris)" : " (transport à négocier selon le lieu)"}.`,
    `Avance pour confirmer : ${fcfa(avance(r))}, à verser 7 jours avant l'événement (Wave ou Orange Money).`, `Solde avant le début : ${fcfa(total(r) - avance(r))}.`, `Le PDF suit.`].join("\n");
  open("https://wa.me/" + waNum(r.tel) + "?text=" + encodeURIComponent(t), "_blank");
  render();
}

function agendaView() {
  const t = new Date();
  if (!S.month) { const f = DB.reqs.filter(r => r.date >= iso(t) && r.status !== "annulee").sort((a, b) => a.date.localeCompare(b.date))[0]; const d = f ? fromIso(f.date) : t; S.month = [d.getFullYear(), d.getMonth()]; S.day = f ? f.date : iso(t); }
  const [y, mo] = S.month, first = new Date(y, mo, 1), off = (first.getDay() + 6) % 7, start = new Date(y, mo, 1 - off);
  const act = DB.reqs.filter(r => r.status !== "annulee");
  let cells = "";
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i); const k = iso(d);
    const ev = act.filter(r => r.date === k); const c = ev.some(r => conflicts(r).length);
    cells += `<button class="day ${d.getMonth() !== mo ? "o" : ""} ${k === iso(t) ? "t" : ""} ${k === S.day ? "s" : ""} ${c ? "c" : ""}" onclick="S.day='${k}';render()">${d.getDate()}${ev.length ? `<span class="dots">${ev.slice(0, 3).map(() => "<i></i>").join("")}</span>` : ""}</button>`;
  }
  const dayEv = act.filter(r => r.date === S.day).sort((a, b) => a.start.localeCompare(b.start));
  const use = {}; dayEv.forEach(r => Object.entries(r.items || {}).forEach(([id, q]) => use[id] = (use[id] || 0) + (+q || 0)));
  const used = Object.entries(use).filter(([, q]) => q);
  return `<div class="cal"><div class="mh"><button onclick="mv(-1)">‹</button><b>${first.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</b><button onclick="mv(1)">›</button></div>
    <div class="grid7">${["L", "M", "M", "J", "V", "S", "D"].map(x => `<div class="wd">${x}</div>`).join("")}${cells}</div></div>
  <h2 style="text-transform:capitalize">${dLong(S.day)}</h2>
  ${dayEv.length ? dayEv.map(reqCard).join("") : `<div class="card muted">Aucun événement ce jour-là. Tout le matériel est disponible.</div>`}
  ${used.length ? `<div class="card"><h3>Matériel sorti ce jour</h3><div class="inv">${used.map(([id, q]) => { const s = +DB.settings.stock[id] || 0; return `<span>${esc(ITEM[id])}</span><b style="text-align:center;color:${q > s ? "var(--bad)" : "inherit"}">${q} / ${s}</b>`; }).join("")}</div>
    <p class="small muted" style="margin:8px 0 0">Total sur la journée. Le contrôle des conflits tient compte des horaires : deux événements qui ne se chevauchent pas peuvent partager le matériel.</p></div>` : ""}`;
}
function mv(k) { let [y, m] = S.month; m += k; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.month = [y, m]; render(); }

function payView() {
  const L = DB.reqs.filter(r => r.status !== "annulee" && !isMesure(r)).sort((a, b) => a.date.localeCompare(b.date));
  const T = L.reduce((s, r) => s + total(r), 0), P = L.reduce((s, r) => s + paid(r), 0);
  const late = L.filter(r => paid(r) < avance(r) && (fromIso(r.date) - new Date()) / 864e5 <= 7 && r.date >= iso(new Date()));
  return `<div class="kpis"><div class="kpi"><small>Pro forma</small><b>${fcfa(T)}</b></div><div class="kpi"><small>Encaissé</small><b>${fcfa(P)}</b></div><div class="kpi"><small>Reste</small><b>${fcfa(T - P)}</b></div></div>
  ${late.length ? `<div class="alert"><b>Avance non reçue à moins de 7 jours :</b><br>${late.map(r => esc(r.label) + " (" + fromIso(r.date).toLocaleDateString("fr-FR") + ")").join("<br>")}</div>` : ""}
  ${L.map(r => { const t = total(r), p = paid(r); return `<div class="card" style="cursor:pointer" onclick="S.sel='${r.id}';render();scrollTo(0,0)"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(r.label)}</b><span class="st st-${r.status}">${STATUS[r.status]}</span></div>
    <div class="small muted">${fromIso(r.date).toLocaleDateString("fr-FR")} · ${esc(r.client)}</div><div class="bar"><i style="width:${t ? Math.min(100, p / t * 100) : 0}%"></i></div>
    <div class="small">${fcfa(p)} reçus sur ${fcfa(t)}${p < avance(r) ? ` · avance attendue ${fcfa(avance(r))}` : ""}</div></div>`; }).join("")}`;
}
function setView() {
  const s = DB.settings;
  return `<div class="card"><h3>Coordonnées</h3>
    <label class="f"><span>Numéro WhatsApp qui reçoit les demandes</span><input id="sWa" value="${esc(s.wa)}" inputmode="tel"></label>
    <p class="small muted" style="margin:-6px 0 12px">${s.wa === DEMO_WA ? "Numéro factice de démonstration. Le vrai numéro sera mis avec l'accord du gérant." : ""}</p>
    <label class="f"><span>Adresse sur la pro forma</span><input id="sAd" value="${esc(s.adresse)}"></label>
    <label class="f"><span>Téléphone sur la pro forma</span><input id="sTel" value="${esc(s.tel)}"></label>
    <label class="f"><span>Nom du signataire</span><input id="sGe" value="${esc(s.gerant)}"></label>
    <label class="f"><span>Avance demandée (%)</span><input type="number" min="0" max="100" id="sAv" value="${s.avance}"></label>
    <button class="btn sm" onclick="saveSet()">Enregistrer</button></div>
  <div class="card"><h3>Stock de matériel</h3><p class="small muted" style="margin:0 0 8px">Quantités d'exemple, à remplacer par le vrai parc de Music Fever.</p>
    <div class="inv">${ITEMS.map(([id, n]) => `<span>${esc(n)}</span><input type="number" min="0" inputmode="numeric" data-stock="${id}" value="${s.stock[id] || 0}">`).join("")}</div></div>
  <div class="card"><h3>Données de démonstration</h3><p class="small muted" style="margin:0 0 8px">Remet les 7 demandes d'exemple et efface celles créées sur cet appareil.</p>
    <button class="btn sm red" onclick="if(confirm('Réinitialiser la démo ?')){DB=defaults();save();S.sel=null;S.month=null;render();toast('Démo réinitialisée')}">Réinitialiser la démo</button></div>`;
}
function saveSet() {
  const s = DB.settings; s.wa = waNum($("#sWa").value) || DEMO_WA; s.adresse = $("#sAd").value.trim(); s.tel = $("#sTel").value.trim(); s.gerant = $("#sGe").value.trim() || "Le Gérant";
  s.avance = Math.min(100, Math.max(0, +$("#sAv").value || 0)); save(); render(); toast("Réglages enregistrés");
}

/* ---------- Écouteurs ---------- */
function bind() {
  // Saisie : on mémorise sans re-rendre (le champ garde le focus) ; on re-rend au « change » des champs qui modifient le conseil
  document.querySelectorAll("[data-k]").forEach(el => {
    el.addEventListener("input", () => { S.form[el.dataset.k] = el.value; });
    el.addEventListener("change", () => { S.form[el.dataset.k] = el.value; if (el.tagName === "SELECT" || el.dataset.k === "people") { const y = scrollY; render(); scrollTo(0, y); } });
  });
  document.querySelectorAll("[data-chip]").forEach(el => el.addEventListener("click", e => { e.preventDefault(); S.form[el.dataset.chip] = el.dataset.v; const y = scrollY; render(); scrollTo(0, y); }));
  document.querySelectorAll("[data-d]").forEach(el => el.addEventListener("change", () => { const r = cur(); r[el.dataset.d] = Math.max(0, +el.value || 0); if (r.price) r.mode = r.pack ? "pack" : "mesure"; syncStatus(r); save(); const y = scrollY; render(); scrollTo(0, y); }));
  document.querySelectorAll("[data-item]").forEach(el => el.addEventListener("change", () => { const r = cur(); r.items[el.dataset.item] = Math.max(0, +el.value || 0); save(); const y = scrollY; render(); scrollTo(0, y); }));
  document.querySelectorAll("[data-stock]").forEach(el => el.addEventListener("change", () => { DB.settings.stock[el.dataset.stock] = Math.max(0, +el.value || 0); save(); toast("Stock mis à jour"); }));
  const dp = $("#dPack"); if (dp) dp.addEventListener("change", () => { const r = cur(), p = PACK[dp.value]; r.pack = p ? p.id : null; if (p) { r.mode = "pack"; r.items = { ...p.items }; r.lines = [...p.lines]; r.price = p.price; } else { r.mode = "mesure"; } save(); const y = scrollY; render(); scrollTo(0, y); });
  const dl = $("#dLines"); if (dl) dl.addEventListener("change", () => { cur().lines = dl.value.split("\n").map(x => x.trim()).filter(Boolean); save(); const y = scrollY; render(); scrollTo(0, y); });
  fitPreview();
}
addEventListener("resize", fitPreview);

/* ---------- Icônes ---------- */
function icon(n) {
  const P = { grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>', check: '<path d="M20 6 9 17l-5-5"/>', share: '<path d="M4 12v8h16v-8"/><path d="M12 3v13"/><path d="m7 8 5-5 5 5"/>', dl: '<path d="M12 3v13"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>', wa: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2Z"/>' }[n];
  return `<svg width="${n === "check" ? 28 : 20}" height="${n === "check" ? 28 : 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P}</svg>`;
}

load(); render();
