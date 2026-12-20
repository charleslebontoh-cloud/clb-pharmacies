/* CREDERE · version 1.2 : leçons enrichies (exemples, à retenir, question de contrôle, simulateurs),
   dictionnaire avec recherche dans tout le contenu, cartes de révision, définitions au toucher, XP. */
"use strict";
P.read = P.read || {}; P.xp = P.xp || 0; P.known = P.known || {};
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const jsq = t => esc(String(t).replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
const strip = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
function addXp(n) { P.xp = (P.xp || 0) + n; save(); }
function confetti() {
 const cols = ["#D9B65E", "#2A5C8F", "#13845C", "#E8D29A", "#C0392B"];
 for (let i = 0; i < 46; i++) { const d = document.createElement("div"); d.className = "conf"; d.style.left = Math.random() * 100 + "vw"; d.style.background = cols[i % cols.length]; d.style.animationDelay = Math.random() * .5 + "s"; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
}
$("srch").onclick = () => show("dict");

/* ---------- fiche de définition ---------- */
function sheet(h) { $("sheetc").innerHTML = h; $("sheet").classList.add("on"); $("veil").classList.add("on"); }
function unsheet() { $("sheet").classList.remove("on"); $("veil").classList.remove("on"); }
$("veil").onclick = unsheet;
function showTerm(t) {
 const g = C.gloss.find(x => x[0] === t); if (!g) return; const m = g[2] && mod(g[2]);
 sheet(`<span class="badge gd">Définition</span><h1 class="t" style="margin:8px 0 6px">${esc(g[0])}</h1><div style="font-size:15px;line-height:1.55">${esc(g[1])}</div>
 ${m ? `<button class="btn l w" style="margin-top:14px" onclick="unsheet();openModule('${m.id}')">${m.ic} Voir le module : ${esc(m.t)}</button>` : ""}
 <button class="btn w" style="margin-top:8px" onclick="unsheet();DQ='${jsq(g[0])}';show('dict')">Chercher dans les cours</button>`);
}

/* ---------- définitions au toucher dans les leçons ---------- */
let TERM_RE = null, TMAP = null;
const ALIAS = { "fonds de roulement": "FR", "besoin en fonds de roulement": "BFR", "trésorerie nette": "TN", "excédent brut d'exploitation": "EBE", "capacité d'autofinancement": "CAF", "taux effectif global": "TEG", "soldes intermédiaires de gestion": "SIG", "Bureau d'information sur le crédit": "BIC", "Centrale des incidents de paiement": "CIP-UEMOA", "taux de l'usure": "Taux de l'usure", "chèques": "Chèque", "virements": "Virement", "nantissements": "Nantissement", "hypothèques": "Hypothèque", "cautions": "Caution de bonne exécution" };
function termRe() {
 if (TERM_RE !== null) return TERM_RE;
 try {
  TMAP = {}; C.gloss.forEach(g => { if (g[0].length >= 3 && !/[()]/.test(g[0])) TMAP[g[0].toLowerCase()] = g[0]; });
  delete TMAP["caution de bonne exécution"]; delete ALIAS.cautions;
  Object.entries(ALIAS).forEach(([a, t]) => { if (C.gloss.some(g => g[0] === t)) TMAP[a.toLowerCase()] = t; });
  const keys = Object.keys(TMAP).sort((a, b) => b.length - a.length);
  TERM_RE = new RegExp("(?<![\\p{L}\\p{N}])(" + keys.map(t => t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|") + ")(?![\\p{L}\\p{N}])", "giu");
 } catch (e) { TERM_RE = false; }
 return TERM_RE;
}
function linkTerms(root) {
 const re = termRe(); if (!re || !root) return; const used = new Set();
 const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest("button,a,.gt,h1,.badge") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
 const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
 nodes.forEach(n => {
  const t = n.nodeValue; re.lastIndex = 0; let m, last = 0, frag = null;
  while ((m = re.exec(t))) {
   const term = TMAP[m[1].toLowerCase()]; if (!term || used.has(term) || used.size >= 12) continue;
   used.add(term); frag = frag || document.createDocumentFragment();
   frag.appendChild(document.createTextNode(t.slice(last, m.index)));
   const sp = document.createElement("span"); sp.className = "gt"; sp.textContent = m[1]; sp.onclick = e => { e.stopPropagation(); showTerm(term); }; frag.appendChild(sp);
   last = m.index + m[1].length;
  }
  if (frag) { frag.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(frag, n); }
 });
}

/* ---------- module et leçon enrichis ---------- */
window.openModule = function (id) {
 const m = mod(id), b = P.best[id], cases = C.cases.filter(c => c.mod === id), nr = m.lessons.filter((_, i) => P.read[id + ":" + i]).length;
 learnShell(`<button class="back" onclick="LTAB='mods';R.learn()">‹ Tous les modules</button>
 <h1 class="t">${m.ic} ${esc(m.t)}</h1><div class="mu" style="margin:0 4px">${esc(m.intro)}</div>
 <div class="prog" style="margin:8px 4px"><div class="bar" style="flex:1"><i style="width:${nr / m.lessons.length * 100}%"></i></div><span>${nr}/${m.lessons.length} leçons</span></div>
 <div class="card">${m.lessons.map((l, i) => `<div class="li" onclick="openLesson('${id}',${i})"><div class="ic">${P.read[id + ":" + i] ? "✓" : i + 1}</div><div class="tx"><b>${esc(l.t)}</b><span>${l.s ? "Avec simulateur · " : ""}${Math.max(2, Math.round(strip(l.h + l.x).split(" ").length / 180))} min de lecture</span></div></div>`).join("")}</div>
 ${cases.length ? `<div class="card">${cases.map(c => `<div class="li" onclick="openCase('${c.id}')"><div class="ic">🗂️</div><div class="tx"><b>${esc(c.t)}</b><span>Cas pratique · ${c.lvl}</span></div></div>`).join("")}</div>` : ""}
 <button class="btn g w" onclick="startModuleTest('${id}')">Tester ce module${b != null ? " · meilleure note " + fmt(b, 1) + "/20" : ""}</button>`);
};
window.openLesson = function (id, i, isDaily) {
 const m = mod(id), L = m.lessons[i], key = id + ":" + i, c = L.c;
 const ord = c ? shuffle(c.o.map((_, j) => j)) : [];
 learnShell(`<button class="back" onclick="openModule('${id}')">‹ ${esc(m.t)}</button>
 <div class="card lesson" id="lsn"><span class="badge">${isDaily ? "Leçon du jour · " : ""}${m.ic} Leçon ${i + 1}/${m.lessons.length}</span>${P.read[key] ? ' <span class="badge ok">✓ Lue</span>' : ""}<h1 class="t" style="margin:10px 0 6px">${esc(L.t)}</h1>${L.h}
 <div class="mu" style="font-size:12px;margin-top:8px">Touche un mot souligné pour voir sa définition.</div></div>
 ${L.s ? `<div class="card sim" id="sim"></div>` : ""}
 ${L.x ? `<div class="card lesson ex" id="lex"><h4>💡 Exemple et pratique</h4>${L.x}</div>` : ""}
 ${L.r ? `<div class="card keep"><h4>À retenir</h4><ul>${L.r.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
 ${c ? `<div class="card"><h3>✅ Vérifie-toi</h3><div style="font-weight:600;font-size:15px">${esc(c.q)}</div><div id="lc">${ord.map(j => `<button class="opt" data-j="${j}">${esc(c.o[j])}</button>`).join("")}</div><div id="lce"></div></div>` : ""}
 ${isDaily ? `<button class="btn g w" onclick="dailyQuiz('${id}')">3 questions de plus pour retenir</button>` : ""}
 <div class="row" style="margin-top:10px">${i > 0 ? `<button class="btn l" onclick="openLesson('${id}',${i - 1})">‹ Précédente</button>` : ""}${i < m.lessons.length - 1 ? `<button class="btn l" onclick="openLesson('${id}',${i + 1})">Suivante ›</button>` : `<button class="btn" onclick="startModuleTest('${id}')">Tester le module</button>`}</div>`);
 if (L.s && SIM[L.s]) SIM[L.s]($("sim"));
 linkTerms($("lsn")); linkTerms($("lex"));
 if (c) document.querySelectorAll("#lc .opt").forEach(b => b.onclick = () => {
  if ($("lce").innerHTML) return; const j = +b.dataset.j, ok = j === c.a;
  document.querySelectorAll("#lc .opt").forEach(x => { const k = +x.dataset.j; if (k === c.a) x.classList.add("ok"); else if (k === j) x.classList.add("ko"); x.disabled = true; });
  $("lce").innerHTML = `<div class="expl"><b class="${ok ? "ok" : "ko"}">${ok ? "Bravo, +10 XP." : "Pas tout à fait."}</b> ${esc(c.e)}</div>`;
  if (!P.read[key]) { P.read[key] = 1; addXp(5); }
  if (ok) addXp(10);
  const s = (P.stat[id] = P.stat[id] || [0, 0]); s[0] += ok ? 1 : 0; s[1]++; save();
 });
 if (isDaily) markDaily();
};
const _endQuiz = window.endQuiz;
window.endQuiz = function () { const ok = QZ.ans.filter(a => a.ok).length, n = QZ.ans.length; _endQuiz(); addXp(ok * 5); if (n && ok / n >= 0.7) confetti(); };
const _endEx = window.endEx;
window.endEx = function (id) { _endEx(id); if ((P.dep[id] || 0) >= 14) confetti(); addXp(20); };
const _home = R.home;
R.home = () => {
 _home();
 const g4 = document.querySelector("#s-home .g4"); if (g4 && g4.children[3]) g4.children[3].innerHTML = `<b class="num">${P.xp || 0}</b><small>XP</small>`;
 const d = Math.floor(Date.now() / 864e5), w = C.gloss[(d * 13) % C.gloss.length];
 const h2 = [...document.querySelectorAll("#s-home h2")].find(x => x.textContent.includes("Leçon du jour"));
 if (h2) { const box = document.createElement("div"); box.innerHTML = `<h2>Le mot du jour</h2><div class="card" style="cursor:pointer" onclick="showTerm('${jsq(w[0])}')"><span class="badge gd">📖 Dictionnaire</span><h3 style="margin-top:8px">${esc(w[0])}</h3><div style="font-size:14px">${esc(w[1])}</div><div class="row" style="margin-top:10px"><button class="btn l" onclick="event.stopPropagation();show('dict')">Ouvrir le dictionnaire</button><button class="btn l" onclick="event.stopPropagation();startCards()">Cartes de révision</button></div></div>`; h2.parentNode.insertBefore(box, h2); }
};
const _learn = R.learn;
R.learn = () => { if (LTAB === "gloss") { LTAB = "mods"; show("dict"); return; } _learn(); };

/* ---------- DICTIONNAIRE ET RECHERCHE ---------- */
let DQ = "", DL = "", IDX = null;
function buildIdx() { IDX = []; C.mods.forEach(m => m.lessons.forEach((l, i) => IDX.push({ m, i, t: l.t, txt: strip(l.h + " " + (l.x || "") + " " + (l.r || []).join(" ")) }))); }
R.dict = () => {
 if (!IDX) buildIdx();
 $("s-dict").innerHTML = `<h1 class="t">Dictionnaire</h1><div class="mu" style="margin:0 4px">${C.gloss.length} définitions, et la recherche dans toutes les leçons.</div>
 <input class="f" id="dq" style="margin-top:12px;font-size:16px" placeholder="Rechercher : chèque, BFR, hypothèque, usure…" value="${esc(DQ)}" autocomplete="off">
 <div class="row" style="margin-top:10px"><button class="btn g" onclick="startCards()">🃏 Cartes de révision</button><button class="btn l" onclick="DQ='';DL='';R.dict()">Tout afficher</button></div>
 <div class="az">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(l => C.gloss.some(g => norm(g[0])[0] === l.toLowerCase())).map(l => `<button class="${DL === l ? "on" : ""}" onclick="DL=DL==='${l}'?'':'${l}';DQ='';R.dict()">${l}</button>`).join("")}</div>
 <div id="dres"></div>`;
 const inp = $("dq"); inp.oninput = () => { DQ = inp.value; DL = ""; drawRes(); }; drawRes();
};
function hl(text, q) { if (!q) return esc(text); const n = norm(text), k = n.indexOf(q); if (k < 0) return esc(text); return esc(text.slice(0, k)) + "<mark>" + esc(text.slice(k, k + q.length)) + "</mark>" + esc(text.slice(k + q.length)); }
function drawRes() {
 const q = norm(DQ.trim());
 let terms = C.gloss;
 if (q) terms = C.gloss.map(g => { const a = norm(g[0]), b = norm(g[1]); const s = a === q ? 0 : a.startsWith(q) ? 1 : a.includes(q) ? 2 : b.includes(q) ? 3 : 9; return [s, g]; }).filter(x => x[0] < 9).sort((x, y) => x[0] - y[0] || x[1][0].localeCompare(y[1][0])).map(x => x[1]);
 else if (DL) terms = C.gloss.filter(g => norm(g[0])[0] === DL.toLowerCase());
 let les = [];
 if (q.length >= 3) les = IDX.filter(x => norm(x.t).includes(q) || norm(x.txt).includes(q)).slice(0, 12);
 const tHtml = terms.map(g => `<div style="padding:10px 0;border-bottom:1px solid var(--line);cursor:pointer" onclick="showTerm('${jsq(g[0])}')"><b>${hl(g[0], q)}</b>${P.known[g[0]] ? ' <span class="badge ok">su</span>' : ""}<div style="font-size:13.5px;color:#33465A">${hl(g[1], q)}</div></div>`).join("");
 const lHtml = les.map(x => { const n = norm(x.txt), k = n.indexOf(q), a = Math.max(0, k - 70), snip = k >= 0 ? (a ? "… " : "") + x.txt.slice(a, k + q.length + 90) + " …" : ""; return `<div class="li" onclick="openLesson('${x.m.id}',${x.i})"><div class="ic">${x.m.ic}</div><div class="tx"><b>${hl(x.t, q)}</b><span>${hl(snip, q)}</span></div></div>`; }).join("");
 $("dres").innerHTML = (q || DL ? `<h2>Définitions (${terms.length})</h2>` : `<h2>Toutes les définitions</h2>`) + `<div class="card">${tHtml || '<div class="mu">Aucune définition pour cette recherche.</div>'}</div>` + (q.length >= 3 ? `<h2>Dans les leçons (${les.length})</h2><div class="card">${lHtml || '<div class="mu">Aucune leçon ne contient ce mot.</div>'}</div>` : "");
}

/* ---------- CARTES DE RÉVISION ---------- */
let FC = null;
function startCards() {
 const unk = shuffle(C.gloss.filter(g => !P.known[g[0]])), kn = shuffle(C.gloss.filter(g => P.known[g[0]]));
 FC = { deck: unk.concat(kn).slice(0, 15), i: 0, ok: 0 }; CUR = "dict";
 document.querySelectorAll(".sec").forEach(x => x.classList.toggle("on", x.id === "s-dict")); drawCard();
}
function drawCard() {
 if (FC.i >= FC.deck.length) { $("s-dict").innerHTML = `<h1 class="t">Cartes de révision</h1><div class="card" style="text-align:center"><div style="font-size:46px">🎓</div><h3>${FC.ok}/${FC.deck.length} définitions connues</h3><div class="mu">Les cartes « à revoir » reviendront en premier la prochaine fois.</div></div><div class="row"><button class="btn g" onclick="startCards()">Encore une série</button><button class="btn l" onclick="show('dict')">Dictionnaire</button></div>`; addXp(FC.ok * 2); if (FC.ok / FC.deck.length >= .7) confetti(); return; }
 const g = FC.deck[FC.i], m = g[2] && mod(g[2]);
 $("s-dict").innerHTML = `<button class="back" onclick="show('dict')">‹ Dictionnaire</button><div class="row" style="align-items:center;margin:2px 4px"><b style="flex:none">Cartes de révision</b><span class="mu" style="text-align:right">${FC.i + 1}/${FC.deck.length}</span></div>
 <div class="bar"><i style="width:${FC.i / FC.deck.length * 100}%"></i></div>
 <div class="fc" id="fc"><div class="in"><div class="f">${esc(g[0])}<div style="position:absolute;bottom:14px;left:0;right:0;font:600 12px system-ui;opacity:.7">Touche la carte pour la retourner</div></div><div class="b"><div><div style="line-height:1.55">${esc(g[1])}</div>${m ? `<div class="mu" style="font-size:12px;margin-top:10px">${m.ic} ${esc(m.t)}</div>` : ""}</div></div></div></div>
 <div class="row"><button class="btn l" onclick="cardAns(false)">À revoir</button><button class="btn" onclick="cardAns(true)">Je savais</button></div>`;
 $("fc").onclick = () => $("fc").classList.toggle("flip");
}
function cardAns(ok) { const g = FC.deck[FC.i]; if (ok) { FC.ok++; P.known[g[0]] = 1; } else delete P.known[g[0]]; save(); FC.i++; drawCard(); }

/* ---------- SIMULATEURS ---------- */
const rng = (id, lab, min, max, step, val, unit = "") => `<div class="lab"><span>${lab}</span><b id="${id}v">${fmt(val, step < 1 ? 1 : 0)}${unit}</b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
function bindSim(el, ids, fn, units) { const up = () => { ids.forEach((id, k) => { const v = +$(id).value; $(id + "v").textContent = fmt(v, +$(id).step < 1 ? 1 : 0) + (units[k] || ""); }); fn(...ids.map(id => +$(id).value)); }; ids.forEach(id => $(id).oninput = up); up(); }
const hbar = (lab, v, max, col) => `<div class="hb" style="width:${Math.max(8, Math.min(100, Math.abs(v) / max * 100))}%;background:${col}">${lab} ${fmt(v)}</div>`;
const SIM = {
 frbfr(el) {
  el.innerHTML = `<h4>🎛️ Simulateur : FR, BFR et trésorerie</h4><div class="mu" style="font-size:12.5px">En millions de FCFA. Fais bouger les masses du bilan.</div>
  ${rng("s1", "Ressources stables", 200, 1600, 10, 960)}${rng("s2", "Actif immobilisé", 100, 1600, 10, 840)}${rng("s3", "Actif circulant (stocks + créances)", 100, 1200, 10, 620)}${rng("s4", "Passif circulant (fournisseurs, dettes CT)", 50, 1000, 10, 350)}<div id="so" style="margin-top:12px"></div>`;
  bindSim(el, ["s1", "s2", "s3", "s4"], (rs, ai, ac, pc) => {
   const fr = rs - ai, bfr = ac - pc, tn = fr - bfr, mx = Math.max(Math.abs(fr), Math.abs(bfr), Math.abs(tn), 1);
   const msg = fr < 0 && bfr > 0 ? "Déséquilibre grave : des immobilisations sont financées à court terme." : tn >= 0 ? "Le fonds de roulement couvre le BFR : trésorerie positive." : "Le BFR dépasse le fonds de roulement : l'entreprise vit sur des crédits court terme. Vérifie qu'ils sont adaptés.";
   $("so").innerHTML = hbar("FR", fr, mx, fr >= 0 ? "#2A5C8F" : "#C0392B") + hbar("BFR", bfr, mx, "#B8913C") + hbar("TN", tn, mx, tn >= 0 ? "#13845C" : "#C0392B") + `<div class="note" style="margin-top:8px">${msg}</div>`;
  }, []);
 },
 cheque(el) {
  const Z = [["chèque", "Le mot « chèque » dans le texte du titre", 10, 10], ["ordre", "L'ordre pur et simple de payer une somme déterminée", 10, 46], ["tiré", "Le nom du tiré (la banque)", 10, 150], ["lieu", "Le lieu de paiement", 210, 150], ["date", "La date et le lieu de création", 200, 10], ["signature", "La signature manuscrite du tireur", 205, 112]];
  el.innerHTML = `<h4>🎛️ Les 6 mentions obligatoires</h4><div class="mu" style="font-size:12.5px">Touche chaque zone du chèque pour découvrir la mention.</div>
  <div class="chq" style="margin-top:10px">${Z.map((z, k) => `<div class="z" data-k="${k}" style="left:${z[2]}px;top:${z[3]}px">?</div>`).join("")}
  <div style="position:absolute;left:12px;top:80px;right:12px;border-bottom:1px solid #B9C8D8;padding-bottom:2px">Payez contre ce chèque : <i>deux millions sept cent cinquante mille francs CFA</i></div><div style="position:absolute;right:12px;top:46px;font-weight:800">2 750 000 F</div></div>
  <div id="cho" class="note" style="margin-top:8px">0/6 mentions trouvées.</div>`;
  const seen = new Set();
  el.querySelectorAll(".z").forEach(d => d.onclick = () => { const z = Z[+d.dataset.k]; d.classList.add("on"); d.textContent = "✓ " + z[0]; seen.add(d.dataset.k); $("cho").innerHTML = `<b>${esc(z[1])}.</b> ${seen.size}/6 mentions trouvées.${seen.size === 6 ? " Bravo, sans l'une d'elles le titre ne vaut pas comme chèque (art. 48 et 49)." : ""}`; if (seen.size === 6) addXp(5); });
 },
 amort(el) {
  el.innerHTML = `<h4>🎛️ Simulateur d'échéance</h4>${rng("a1", "Montant (millions FCFA)", 5, 300, 1, 36)}${rng("a2", "Taux nominal (%)", 4, 14, 0.5, 9, " %")}${rng("a3", "Durée (mois)", 6, 120, 6, 48)}
  <div class="row" style="margin-top:10px"><button class="chip on" id="am1">Annuités constantes</button><button class="chip" id="am2">Amortissement constant</button></div><div id="ao" style="margin-top:10px"></div>`;
  let mode = "a"; const go = () => { const M = +$("a1").value * 1e6, r = +$("a2").value / 1200, n = +$("a3").value, rows = schedule(M, +$("a2").value, n, 1, mode, 0, "p"), ti = rows.reduce((s, x) => s + x[1], 0), f = rows[0][3], l = rows[n - 1][3];
   $("ao").innerHTML = `<div class="res"><div><b>${fmt(f)}</b><small>1re échéance</small></div><div><b>${fmt(l)}</b><small>Dernière échéance</small></div><div><b>${fmt(ti)}</b><small>Total des intérêts</small></div></div>
   <div style="margin-top:10px">${hbar("Capital", M, M + ti, "#2A5C8F")}${hbar("Intérêts", ti, M + ti, "#B8913C")}</div>`; };
  bindSim(el, ["a1", "a2", "a3"], go, ["", " %", ""]);
  $("am1").onclick = () => { mode = "a"; $("am1").classList.add("on"); $("am2").classList.remove("on"); go(); };
  $("am2").onclick = () => { mode = "c"; $("am2").classList.add("on"); $("am1").classList.remove("on"); go(); };
 },
 dscr(el) {
  el.innerHTML = `<h4>🎛️ Simulateur : couverture des échéances</h4><div class="mu" style="font-size:12.5px">En millions de FCFA par an.</div>${rng("d1", "CAF prévisionnelle", 20, 400, 5, 180)}${rng("d2", "Échéances existantes", 0, 300, 5, 95)}${rng("d3", "Échéances du nouveau crédit", 0, 300, 5, 75)}${rng("d4", "Choc sur la CAF (%)", 0, 40, 5, 0, " %")}<div id="do" style="margin-top:12px"></div>`;
  bindSim(el, ["d1", "d2", "d3", "d4"], (caf, ex, nw, ch) => {
   const c = caf * (1 - ch / 100), t = ex + nw, cov = t ? c / t : 99, col = cov >= 1.5 ? "var(--ok)" : cov >= 1.2 ? "var(--warn)" : "var(--ko)";
   $("do").innerHTML = `<div class="res"><div><b style="color:${col}">${cov > 50 ? "∞" : fmt(cov, 2)}</b><small>Couverture</small></div><div><b>${fmt(c)}</b><small>CAF après choc</small></div><div><b>${fmt(t)}</b><small>Échéances totales</small></div></div><div class="note" style="margin-top:8px">${cov >= 1.5 ? "Confortable : la CAF absorbe un choc." : cov >= 1.2 ? "Acceptable, mais peu de marge : surveille et prévois des garanties." : cov >= 1 ? "Trop juste : le moindre choc fait un impayé. Réduis le montant, allonge la durée ou demande plus d'apport." : "La CAF ne couvre pas les échéances : le crédit n'est pas remboursable par l'activité."}</div>`;
  }, ["", "", "", " %"]);
 },
 prov(el) {
  el.innerHTML = `<h4>🎛️ Simulateur : provision d'une créance douteuse</h4>${rng("p1", "Mois depuis le passage en douteux", 0, 60, 1, 4)}<div class="row" style="margin-top:10px"><button class="chip on" id="pc0">Pas de garantie éligible</button><button class="chip" id="pc1">Hypothèque de 1er rang</button></div><div id="po" style="margin-top:12px"></div>`;
  let cov = false; const go = () => { const m = +$("p1").value; let p, t; if (cov) { p = m < 24 ? 0 : m < 36 ? 50 : 100; t = m < 24 ? "facultative les deux premières années" : m < 36 ? "au moins 50 % la troisième année" : "100 % à partir de la quatrième année"; } else { p = m < 3 ? 20 : m < 9 ? 50 : 100; t = m < 3 ? "au moins 20 % au transfert" : m < 9 ? "au moins 50 % à partir de trois mois" : "100 % à partir de neuf mois"; }
   $("po").innerHTML = `<div class="res"><div><b>${p} %</b><small>Provision minimale</small></div><div><b>${fmt(p)} M</b><small>Sur une créance de 100 M</small></div><div><b>${m >= 60 ? "Perte" : "Douteuse"}</b><small>${m >= 60 ? "au-delà du 5e exercice" : "Statut"}</small></div></div>${hbar("Provision", p, 100, p >= 100 ? "#C0392B" : "#B8913C")}<div class="note" style="margin-top:8px">Provision ${t}. Instruction BCEAO n°026-11-2016.</div>`; };
  bindSim(el, ["p1"], go, [""]);
  $("pc0").onclick = () => { cov = false; $("pc0").classList.add("on"); $("pc1").classList.remove("on"); go(); };
  $("pc1").onclick = () => { cov = true; $("pc1").classList.add("on"); $("pc0").classList.remove("on"); go(); };
 },
 couv(el) {
  el.innerHTML = `<h4>🎛️ Simulateur : valeur d'une hypothèque</h4><div class="mu" style="font-size:12.5px">En millions de FCFA.</div>${rng("h1", "Valeur vénale du bien", 20, 500, 5, 150)}${rng("h2", "Décote de vente forcée (%)", 0, 60, 5, 33, " %")}${rng("h3", "Créances inscrites avant toi (rangs précédents)", 0, 300, 5, 40)}${rng("h4", "Encours à couvrir", 10, 500, 5, 80)}<div id="ho" style="margin-top:12px"></div>`;
  bindSim(el, ["h1", "h2", "h3", "h4"], (v, d, r, e) => {
   const vf = v * (1 - d / 100), g = Math.max(0, vf - r), c = g / e * 100;
   $("ho").innerHTML = `<div class="res"><div><b>${fmt(vf)}</b><small>Vente forcée</small></div><div><b>${fmt(g)}</b><small>Ta part après les rangs précédents</small></div><div><b style="color:${c >= 100 ? "var(--ok)" : "var(--ko)"}">${fmt(c)} %</b><small>Couverture</small></div></div><div class="note" style="margin-top:8px">${c >= 100 ? "La garantie couvre l'encours, avant frais et délais de saisie." : "La garantie ne couvre pas tout l'encours : la capacité de remboursement reste décisive."}</div>`;
  }, ["", " %", "", ""]);
 },
};
