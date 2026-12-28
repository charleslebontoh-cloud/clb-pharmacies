/* CREDERE · Parcours encadré (1.3.0)
   - Les modules se suivent dans l'ordre : le suivant reste fermé tant que le test du précédent n'est pas validé (14/20).
   - Un cours est terminé quand toutes ses leçons sont lues et vérifiées. Le formateur en est prévenu.
   - Le test de fin de module n'est lancé que par le formateur, depuis son espace, quand tous les stagiaires
     de la promotion ont terminé le cours.
   Transport : les mêmes serveurs MQTT publics que l'Arène. Seuls transitent des prénoms et des avancements
   (leçons lues, notes aux tests). Jamais de donnée de client. */
"use strict";
const Gate = (() => {
 const BROKERS = window.CREDERE_BROKERS || ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt", "wss://mqtt.eclipseprojects.io:443/mqtt"];
 const KEY_H = "3cf11a08902f29bee850488e32f13f13cea850869335bbd190a5c88b32582680";
 const SALT = "credere-secours-v1";
 const PASS = 14, NQ = 10, QSEC = 45;
 const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ";
 const ROOT = "credere/v1/p/";
 let clis = [], started = false, ready = false, waiters = [];
 let TP = {}; // statuts reçus par le formateur : TP[code][pid] = statut
 let GO = LS.get("go", {}); // lancements reçus par le stagiaire : {mid:{id,at}}
 const rid = () => Math.random().toString(36).slice(2, 10);
 function out(t, title, msg) {
  if (navigator.share) { navigator.share({ title, text: t }).catch(() => {}); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(() => toast(msg)).catch(() => {}); return; }
  sheet(`<h3>${esc(title)}</h3><textarea class="f" id="outx" rows="10" style="width:100%">${esc(t)}</textarea><button class="btn l w" style="margin-top:8px" onclick="unsheet()">Fermer</button>`);
 }

 P.gate = P.gate || {}; P.done = P.done || {}; P.tries = P.tries || {};
 const admin = () => !!LS.get("admin", false);
 const promo = () => LS.get("promo", null);
 const tpromos = () => LS.get("tpromos", []);
 const idx = mid => C.mods.findIndex(m => m.id === mid);
 const passed = mid => !!(P.gate[mid] && P.gate[mid].ok);
 const unlocked = mid => admin() || passed(mid) || C.mods.slice(0, Math.max(0, idx(mid))).every(m => passed(m.id));
 const nread = mid => mod(mid).lessons.filter((_, i) => P.read[mid + ":" + i]).length;
 const complete = mid => nread(mid) === mod(mid).lessons.length;
 const curMod = () => C.mods.find(m => !passed(m.id)) || C.mods[C.mods.length - 1];

 /* ---------- empreintes ---------- */
 async function sha(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
 }
 function fnv(t) { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; }
 const rescue = (mid, day) => String(fnv(SALT + "|" + mid + "|" + (day || dayKey())) % 1000000).padStart(6, "0");

 /* ---------- connexion ---------- */
 function loadLib() {
  return new Promise((res, rej) => { if (window.mqtt) return res(); const s = document.createElement("script"); s.src = "lib/mqtt.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
 }
 /* 1.6.4 : connexion simultanée à tous les serveurs ; chaque message part sur chacun, les doublons sont ignorés.
    Si un serveur est coupé ou bloqué par le réseau (wifi d'entreprise), les autres prennent le relais. */
 const hub = {
  publish(t, m, o) { clis.forEach(c => { try { c.publish(t, m, o); } catch (e) {} }); },
  once(ev, f) { if (ready) f(); else waiters.push(f); }
 };
 const cnxHtml = (st) => `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;${st || ""}"><span class="cnx mu" style="font-size:12.5px;${st || ""}">${clis.some(c => c.ok) ? "🟢 Suivi en ligne" : "⏳ Connexion au suivi…"}</span>${admin() ? `<button class="chip" style="padding:3px 10px;font-size:12px" onclick="event.stopPropagation();Gate.refresh(1)">🔄 Actualiser</button>` : ""}</div>`;
 function setConn() {
  const n = clis.filter(c => c.ok).length;
  document.querySelectorAll(".cnx").forEach(e => { e.textContent = n ? "🟢 Suivi en ligne" : "🔴 Suivi hors ligne : vérifie internet, ou change de réseau"; });
 }
 async function ensure() {
  if (started) return hub;
  started = true;
  try { await loadLib(); } catch (e) { started = false; throw e; }
  BROKERS.forEach(u => {
   const c = mqtt.connect(u, { clientId: "creg_" + rid(), keepalive: 30, clean: true, reconnectPeriod: 4000, connectTimeout: 10000, timerVariant: "native" });
   c.on("connect", () => { c.ok = true; ready = true; subscribeAll(c); pushStatus(); setConn(); waiters.splice(0).forEach(f => { try { f(); } catch (e) {} }); });
   c.on("close", () => { c.ok = false; ready = clis.some(x => x.ok); setConn(); });
   c.on("error", () => {});
   c.on("message", (tp, msg) => { let d; try { d = JSON.parse(msg.toString()); } catch (e) { return; } onMsg(tp, d); });
   clis.push(c);
  });
  return hub;
 }
 function subscribeAll(only) {
  const list = only ? [only] : clis.filter(c => c.ok);
  list.forEach(cl => {
   const p = promo(); if (p) { cl.subscribe(ROOT + p.code + "/go", { qos: 1 }); cl.subscribe(ROOT + p.code + "/res/" + p.pid, { qos: 1 }); cl.subscribe(ROOT + p.code + "/plan", { qos: 1 }); cl.subscribe(ROOT + p.code + "/nudge", { qos: 1 }); }
   if (admin()) tpromos().forEach(t => cl.subscribe(ROOT + t.code + "/st/+", { qos: 1 }));
  });
 }
 function connectFor() {
  const p = promo(), t = tpromos();
  const code = p ? p.code : (admin() && t.length ? t[0].code : null);
  if (!code) return;
  ensure(+code.slice(-1) - 1).catch(() => {});
 }

 /* ---------- côté stagiaire ---------- */
 function status() {
  const p = promo(); if (!p) return null;
  const rd = {}; C.mods.forEach(m => { const n = nread(m.id); if (n) rd[m.id] = n; });
  return { pid: p.pid, name: p.name, j: p.j, v: VERSION, rd, done: P.done, gate: P.gate, lv: lvInfo(), tests: (P.hist || []).slice(0, 25).map(h => ({ t: h.title, k: h.kind, sc: h.sc, ok: h.ok, n: h.n, d: h.d })), late: lateList().length, at: Date.now() };
 }
 /* niveau : le dernier test de niveau, même passé avant la 1.6.2 (note retrouvée dans l'historique du téléphone) */
 function lvInfo() {
  if (P.lvr) return P.lvr;
  const h = (P.hist || []).find(x => x.kind === "niveau");
  if (h) return { l: P.level || "Non calculé", sc: h.sc, ok: h.ok, n: h.n, at: Date.parse(h.d) || null, old: 1 };
  return P.level ? { l: P.level } : null;
 }
 let pushT = null;
 function pushStatus() {
  clearTimeout(pushT);
  pushT = setTimeout(() => { const p = promo(), s = status(); if (p && s && clis.length) hub.publish(ROOT + p.code + "/st/" + p.pid, JSON.stringify(s), { qos: 1, retain: true }); }, 300);
 }
 function onMsg(tp, d) {
  const parts = tp.slice(ROOT.length).split("/"), code = parts[0];
  if (parts[1] === "go") {
   const p = promo(); if (!p || p.code !== code) return;
   const old = JSON.stringify(GO); GO = d.mods || {}; LS.set("go", GO);
   if (JSON.stringify(GO) !== old) {
    const m = C.mods.find(x => GO[x.id] && complete(x.id) && !passed(x.id) && !P.tries[GO[x.id].id]);
    if (m) { toast("Ton formateur a lancé le test : " + m.t); invite(m.id); }
   }
   return;
  }
  if (parts[1] === "plan") { const p = promo(); if (!p || p.code !== code) return; const old = JSON.stringify(LS.get("plan_" + code, null)); LS.set("plan_" + code, d.plan || null); if (old !== JSON.stringify(d.plan || null)) { if (d.plan) toast("📅 Ton formateur a fixé ton planning de leçons"); if (CUR === "home") R.home(); pushStatus(); } return; }
  if (parts[1] === "nudge") { const p = promo(); if (!p || p.code !== code || !(d.pids || []).includes(p.pid) || LS.get("nudge_at", 0) >= d.at) return; LS.set("nudge_at", d.at); LS.set("nudge", d); remindNow("🔔 Rappel de ton formateur : " + (d.msg || "tu as des leçons en retard sur ton planning.")); if (CUR === "home") R.home(); return; }
  if (parts[1] === "res") { const p = promo(); if (!p || p.code !== code || parts[2] !== p.pid) return; gotResults(d.res || {}); return; }
  if (parts[1] === "st" && admin()) {
   const prev = (TP[code] || {})[d.pid];
   if (prev && prev.at && d.at && d.at <= prev.at) return;
   d.done = Object.assign({}, d.done || {}); C.mods.forEach(m => { if (!d.done[m.id] && ((d.rd || {})[m.id] || 0) >= m.lessons.length) d.done[m.id] = dayKey(); });
   d.first = (prev && prev.first) || d.j || Date.now();
   (TP[code] = TP[code] || {})[d.pid] = d; LS.set("tp_" + code, TP[code]);
   alerts(code, prev, d);
   redraw();
  }
 }
 function invite(mid) {
  const m = mod(mid);
  sheet(`<h3>🔔 Test lancé par ton formateur</h3><p><b>${m.ic} ${esc(m.t)}</b></p><p class="mu">${Math.min(NQ, m.quiz.length)} questions, ${QSEC} secondes chacune, une seule tentative. Il faut ${PASS}/20 pour ouvrir le module suivant.</p>
  <button class="btn g w" onclick="unsheet();Gate.start('${mid}')">Commencer maintenant</button><button class="btn l w" style="margin-top:8px" onclick="unsheet()">Plus tard</button>`);
 }
 function afterRead(mid) {
  if (!complete(mid) || P.done[mid]) { pushStatus(); return; }
  P.done[mid] = dayKey(); save(); pushStatus();
  const nxt = admin() ? "" : (promo() ? " Ton formateur est prévenu : il lancera le test quand toute la promotion aura terminé." : " Rejoins ta promotion (accueil) pour que ton formateur puisse lancer le test.");
  sheet(`<h3>🎓 Cours terminé</h3><p>Tu as lu et vérifié toutes les leçons de « ${esc(mod(mid).t)} ».${nxt}</p><button class="btn w" onclick="unsheet()">D'accord</button>`);
  if (typeof confetti === "function") confetti();
  burst(["🎓", "🎉", "✨", "🚀", "💪"]);
 }
 function start(mid, via) {
  const m = mod(mid), g = GO[mid];
  if (!admin()) {
   if (!complete(mid)) { toast("Termine d'abord toutes les leçons"); return; }
   if (passed(mid)) { toast("Module déjà validé"); return; }
  }
  const tid = via || (g && g.id) || ("admin-" + Date.now());
  if (!admin() && P.tries[tid]) { toast("Tentative déjà utilisée : attends que ton formateur relance le test"); return; }
  const qs = shuffle(QB.filter(q => q.m === mid)).slice(0, NQ);
  P.tries[tid] = Date.now();
  if (!passed(mid)) P.gate[mid] = { tid, d: dayKey(), n: qs.length, a: [], run: 1 };
  save(); pushStatus();
  startQuiz({ title: "Test de fin de module · " + m.t, kind: "gate", mid, tid, qs, timed: QSEC });
 }
 const gstate = mid => { const g = P.gate[mid]; if (!g) return "none"; if (g.ok) return "ok"; if (g.run) return "run"; if (g.sent) return "ko"; if (g.sub) return "sub"; return "none"; };
 function testEntry(mid) {
  if (admin()) { toast("Mode formateur : les tests se lancent depuis Stagiaires."); return; }
  const m = mod(mid), g = GO[mid], n = nread(mid), L = m.lessons.length, st = gstate(mid);
  let body;
  if (st === "ok") body = `<div class="note">✅ Module validé avec ${fmt(P.gate[mid].sc, 1)}/20.</div>${P.gate[mid].a ? `<button class="btn l w" style="margin-top:8px" onclick="unsheet();Gate.myCopy('${mid}')">Voir ma copie corrigée</button>` : ""}`;
  else if (st === "sub") body = `<div class="note">📨 Copie rendue. Ton formateur t'enverra ta note et la correction.</div>`;
  else if (!complete(mid)) body = `<p>Termine d'abord le cours : ${n}/${L} leçons lues et vérifiées.</p><div class="note">Une leçon compte quand tu as répondu à sa question « Vérifie-toi ».</div>`;
  else if (g && !P.tries[g.id]) body = `${st === "ko" ? `<div class="warnbox">Dernière note : ${fmt(P.gate[mid].sc, 1)}/20. Ton formateur a relancé le test.</div>` : "<p>Ton formateur a lancé le test.</p>"}<button class="btn g w" style="margin-top:8px" onclick="unsheet();Gate.start('${mid}')">Commencer le test</button>`;
  else body = `${st === "ko" ? `<div class="warnbox">Note reçue : ${fmt(P.gate[mid].sc, 1)}/20, il fallait ${PASS}. Suis ta formation de rattrapage, puis passe seul le test de rattrapage.</div><button class="btn g w" style="margin-top:8px" onclick="unsheet();Gate.remed('${mid}')">Ma formation de rattrapage</button><button class="btn l w" style="margin-top:8px" onclick="unsheet();Gate.myCopy('${mid}')">Voir ma copie corrigée</button>` : `<p>Cours terminé ✅. Le test sera lancé par ton formateur quand toute la promotion aura terminé.</p>`}
   ${promo() ? "" : `<div class="warnbox">Tu n'as pas encore rejoint ta promotion. Demande le code à ton formateur.</div><button class="btn w" style="margin-top:8px" onclick="unsheet();Gate.joinSheet()">Rejoindre ma promotion</button>`}
   <details style="margin-top:10px"><summary class="mu">Pas de réseau ? Code de secours du formateur</summary><div class="row" style="margin-top:8px"><input class="f" id="rsc" inputmode="numeric" maxlength="6" placeholder="6 chiffres"><button class="btn" style="flex:none" onclick="Gate.useRescue('${mid}')">Valider</button></div></details>`;
  sheet(`<h3>${m.ic} Test de fin de module</h3><p><b>${esc(m.t)}</b></p>${body}<button class="btn l w" style="margin-top:8px" onclick="unsheet()">Fermer</button>`);
 }
 function useRescue(mid) {
  const v = ($("rsc").value || "").trim();
  if (v !== rescue(mid)) { toast("Code incorrect"); return; }
  const tid = "rescue:" + mid + ":" + dayKey();
  if (P.tries[tid]) { toast("Ce code a déjà servi aujourd'hui"); return; }
  unsheet(); start(mid, tid);
 }
 function lockedSheet(mid) {
  const k = idx(mid), prev = C.mods[k - 1];
  sheet(`<h3>🔒 Module fermé</h3><p><b>${esc(mod(mid).t)}</b> s'ouvre quand tu as validé le test de « ${esc(prev.t)} » (au moins ${PASS}/20).</p><button class="btn w" onclick="unsheet();openModule('${prev.id}')">Aller au module précédent</button><button class="btn l w" style="margin-top:8px" onclick="unsheet()">Fermer</button>`);
 }
 function joinSheet(code) {
  sheet(`<h3>Rejoindre ma promotion</h3><p class="mu">Ton formateur te donne un code. Il verra ton avancement et lancera les tests de fin de module.</p>
  <label class="lb">Code de la promotion</label><input class="f" id="pc" maxlength="5" value="${esc(code || "")}" placeholder="Ex. KQMT1" style="text-transform:uppercase;font-weight:800;letter-spacing:.2em">
  <label class="lb">Ton prénom et ton nom</label><input class="f" id="pn" maxlength="40" value="${esc(P.name)}">
  <button class="btn g w" style="margin-top:12px" onclick="Gate.join()">Rejoindre</button><button class="btn l w" style="margin-top:8px" onclick="unsheet()">Annuler</button>`);
 }
 function join() {
  const code = ($("pc").value || "").trim().toUpperCase(), name = ($("pn").value || "").trim().slice(0, 40);
  if (!/^[A-Z]{4}[12]$/.test(code)) { toast("Code invalide"); return; }
  if (!name) { toast("Indique ton prénom"); return; }
  const old = promo();
  LS.set("promo", { code, name, pid: old && old.code === code ? old.pid : rid(), j: old && old.code === code && old.j ? old.j : Date.now() });
  P.name = P.name || name; save(); unsheet();
  GO = {}; LS.set("go", GO);
  ensure(+code.slice(-1) - 1).then(() => { subscribeAll(); pushStatus(); }).catch(() => toast("Pas de connexion, ton avancement partira plus tard"));
  toast("Promotion " + code + " rejointe"); if (CUR === "home") R.home();
 }

 /* ---------- formation de rattrapage ---------- */
 P.rem = P.rem || {};
 const words = t => (strip(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]{5,}/g) || []);
 function lessonFor(q) {
  const w = new Set(words(q.q + " " + q.e)), m = mod(q.m); let best = 0, bi = 0;
  m.lessons.forEach((l, i) => { const lw = words(l.t + " " + l.t + " " + l.h + " " + (l.r || []).join(" ")); const sc = lw.filter(x => w.has(x)).length / Math.sqrt(lw.length + 1); if (sc > best) { best = sc; bi = i; } });
  return bi;
 }
 const wrongOf = g => (g.a || []).filter(([id, j]) => { const q = QB.find(x => x.id === id); return q && q.a !== j; }).map(([id, j]) => [QB.find(x => x.id === id), j]);
 function remed(mid) {
  const g = P.gate[mid], m = mod(mid); if (!g || gstate(mid) !== "ko") { toast("Pas de formation de rattrapage en cours"); return; }
  const R0 = P.rem[mid] = P.rem[mid] && P.rem[mid].tid === g.tid ? P.rem[mid] : { tid: g.tid, seen: {} }; save();
  const wr = wrongOf(g), nAll = Object.keys(R0.seen).length >= wr.length;
  CUR = "learn"; document.querySelectorAll(".sec").forEach(x => x.classList.toggle("on", x.id === "s-learn"));
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.s === "learn"));
  $("s-learn").innerHTML = `<h1 class="t">Ma formation de rattrapage</h1><div class="card hero"><div class="k">◆ ${esc(m.t.toUpperCase())}</div><div class="big">${wr.length} point(s) à reprendre</div>
   <p>Ton test a donné ${fmt(g.sc, 1)}/20. Voici, pour chaque erreur, l'idée à comprendre, expliquée simplement. Quand tu as tout vu, tu passes seul le test de rattrapage. Ton formateur reçoit ta copie et t'envoie ta note.</p>
   <div class="prog" style="margin-top:8px"><div class="bar" style="flex:1"><i style="width:${Object.keys(R0.seen).length / Math.max(1, wr.length) * 100}%"></i></div><span>${Object.keys(R0.seen).length}/${wr.length}</span></div></div>
   ${wr.map(([q, j], k) => { const li = lessonFor(q), L = m.lessons[li], seen = R0.seen[k];
    return `<div class="card rem"><div class="row" style="align-items:center"><b style="flex:none">Point ${k + 1}</b>${seen ? '<span class="badge ok" style="flex:none;margin-left:auto">✓ Compris</span>' : ""}</div>
    <div class="ill"><div class="c1"><i>❓</i><b>La question</b><span>${esc(q.q)}</span></div><div class="c2"><i>✗</i><b>Ton choix</b><span>${j < 0 ? "Pas de réponse" : esc(q.o[j])}</span></div><div class="c3"><i>✓</i><b>La bonne idée</b><span>${esc(q.o[q.a])}</span></div></div>
    <h4>En clair</h4><p>${esc(q.e)}</p>
    <h4>📘 ${esc(L.t)}</h4>${L.r && L.r.length ? `<ul>${L.r.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${L.x ? `<details><summary><b>Voir l'exemple chiffré</b></summary><div class="lesson">${L.x}</div></details>` : ""}
    <div class="row" style="margin-top:10px"><button class="btn l" onclick="openLesson('${mid}',${li})">${L.s ? "Leçon et simulateur" : "Relire la leçon"}</button>${seen ? "" : `<button class="btn" onclick="Gate.remSeen('${mid}',${k})">J'ai compris</button>`}</div></div>`; }).join("")}
   <button class="btn g w" ${nAll ? "" : 'disabled style="opacity:.45"'} onclick="Gate.remTest('${mid}')">Passer le test de rattrapage</button>
   ${nAll ? "" : '<div class="mu" style="text-align:center;font-size:12.5px;margin-top:6px">Marque chaque point « J\'ai compris » pour débloquer le test.</div>'}`;
  window.scrollTo(0, 0);
 }
 function remSeen(mid, k) { const R0 = P.rem[mid]; if (!R0) return; R0.seen[k] = 1; save(); const y = window.scrollY; remed(mid); window.scrollTo(0, y); }
 function remTest(mid) {
  const g = P.gate[mid], R0 = P.rem[mid];
  if (!g || gstate(mid) !== "ko" || !R0 || R0.tid !== g.tid || Object.keys(R0.seen).length < wrongOf(g).length) { toast("Termine d'abord ta formation de rattrapage"); return; }
  const wr = wrongOf(g).map(([q]) => q), rest = shuffle(QB.filter(q => q.m === mid && !wr.includes(q)));
  const qs = shuffle(wr.concat(rest).slice(0, NQ)), tid = "rem:" + mid + ":" + Date.now();
  P.tries[tid] = Date.now(); P.gate[mid] = { tid, d: dayKey(), n: qs.length, a: [], run: 1, rem: 1 }; save(); pushStatus();
  startQuiz({ title: "Test de rattrapage · " + mod(mid).t, kind: "gate", mid, tid, qs, timed: QSEC });
 }

 /* ---------- copie du stagiaire ---------- */
 function gAnswer(j) {
  if (QZ.locked) return; QZ.locked = true; clearInterval(QZ.tm);
  const q = QZ.qs[QZ.i], g = P.gate[QZ.mid];
  QZ.ans.push({ id: q.id, m: q.m, n: q.n, ok: j === q.a });
  if (g && g.run) { g.a.push([q.id, j]); save(); pushStatus(); }
  document.querySelectorAll("#opts .opt").forEach(b => { if (+b.dataset.j === j) b.classList.add("sel"); b.disabled = true; });
  $("qe").innerHTML = `<div class="expl">Réponse enregistrée. Ta note et la correction viendront de ton formateur.</div>
  <button class="btn w" style="margin-top:10px" onclick="nextQ()">${QZ.i < QZ.qs.length - 1 ? "Question suivante" : "Rendre ma copie"}</button>`;
 }
 function submit() {
  const mid = QZ.mid, m = mod(mid), g = P.gate[mid];
  if (g && g.run) { delete g.run; g.sub = 1; save(); pushStatus(); }
  $("s-test").innerHTML = `<h1 class="t">Copie rendue</h1><div class="card hero"><div class="k">◆ TEST DE FIN DE MODULE</div><div class="big">${esc(m.t)}</div>
   <p>${QZ.ans.length} réponse(s) envoyée(s) à ton formateur. Il corrige et t'envoie ta note avec la correction. Le module suivant s'ouvrira si tu obtiens au moins ${PASS}/20.</p></div>
   <button class="btn l w" onclick="show('home')">Retour à l'accueil</button>`;
  window.scrollTo(0, 0);
 }
 function gotResults(res) {
  let got = null;
  Object.keys(res).forEach(mid => {
   const r = res[mid], g = P.gate[mid];
   if (!g || g.ok || g.tid !== r.tid || g.sent === r.at) return;
   Object.assign(g, { ok: !!r.ok, sc: r.sc, sent: r.at }); delete g.run; g.sub = 1; got = mid;
  });
  if (!got) return;
  save(); pushStatus();
  if (P.gate[got] && P.gate[got].ok) burst(["🏆", "🎉", "🥳", "✨", "🚀"], 18);
  const g = P.gate[got], m = mod(got), nx = C.mods[idx(got) + 1];
  sheet(`<h3>📬 Ta copie corrigée est arrivée</h3><p><b>${esc(m.t)}</b> : <b class="${g.ok ? "ok" : "ko"}">${fmt(g.sc, 1)}/20</b></p>
   <p class="mu">${g.ok ? (nx ? `Module validé. « ${esc(nx.t)} » est ouvert.` : "Module validé.") : `Il fallait ${PASS}/20. L'appli t'a préparé une formation de rattrapage sur tes erreurs, puis un test que tu passes seul.`}</p>
   ${g.ok ? "" : `<button class="btn g w" onclick="unsheet();Gate.remed('${got}')">Commencer ma formation de rattrapage</button>`}<button class="btn ${g.ok ? "g" : "l"} w" style="margin-top:8px" onclick="unsheet();Gate.myCopy('${got}')">Voir ma copie corrigée</button><button class="btn l w" style="margin-top:8px" onclick="unsheet()">Plus tard</button>`);
  if (g.ok && typeof confetti === "function") confetti();
  if (CUR === "home") R.home();
 }
 function copyHtml(g) {
  const map = {}; (g.a || []).forEach(([id, j]) => map[id] = j);
  return (g.a || []).map(([id, j], k) => {
   const q = QB.find(x => x.id === id); if (!q) return "";
   const ok = j === q.a;
   return `<div class="card"><div class="row" style="align-items:center"><b style="flex:none">Q${k + 1}</b><span class="badge ${ok ? "ok" : "ko"}" style="flex:none;margin-left:auto">${ok ? "Juste" : j < 0 ? "Sans réponse" : "Faux"}</span></div>
    <div style="font-weight:600;margin:6px 0">${esc(q.q)}</div>
    ${j >= 0 && !ok ? `<div class="ko" style="font-size:13.5px">Réponse donnée : ${esc(q.o[j])}</div>` : ""}<div class="ok" style="font-size:13.5px">Bonne réponse : ${esc(q.o[q.a])}</div>
    <div class="mu" style="font-size:13px;margin-top:4px">${esc(q.e)}</div></div>`;
  }).join("");
 }
 const scoreOf = g => { const n = g.n || NQ; const ok = (g.a || []).filter(([id, j]) => { const q = QB.find(x => x.id === id); return q && q.a === j; }).length; return Math.round(ok / n * 200) / 10; };
 function myCopy(mid) {
  const g = P.gate[mid], m = mod(mid); if (!g || !g.sent) { toast("Ta copie n'a pas encore été corrigée"); return; }
  CUR = "test"; document.querySelectorAll(".sec").forEach(x => x.classList.toggle("on", x.id === "s-test"));
  $("s-test").innerHTML = `<h1 class="t">Ma copie corrigée</h1><div class="card ${g.ok ? "hero" : ""}"><div class="k">◆ ${esc(m.t.toUpperCase())}</div><div class="big">${fmt(g.sc, 1)}/20</div><p>${g.ok ? "Module validé." : "Module non validé, il fallait " + PASS + "/20."}</p></div>${copyHtml(g)}
   ${g.ok ? `<button class="btn w" onclick="openModule('${C.mods[idx(mid) + 1] ? C.mods[idx(mid) + 1].id : mid}')">${C.mods[idx(mid) + 1] ? "Module suivant" : "Revoir le module"}</button>` : `<button class="btn g w" onclick="Gate.remed('${mid}')">Ma formation de rattrapage</button>`}`;
  window.scrollTo(0, 0);
 }

 /* ---------- espace formateur ---------- */
 let VIEW = null;
 function alerts(code, prev, d) {
  const t = tpromos().find(x => x.code === code); if (!t || (t.out || []).includes(d.pid)) return;
  const newly = Object.keys(d.done || {}).filter(mid => !(prev && prev.done && prev.done[mid]));
  const lv = d.lv, plv = prev && prev.lv;
  if (lv && lv.at && (prev ? !(plv && plv.at === lv.at && plv.sc === lv.sc) : Date.now() - lv.at < 2 * 864e5)) notify(lv.old ? `${d.name} : niveau ${lv.l}${lv.sc != null ? " (" + fmt(lv.sc, 1) + "/20)" : ""}, test passé le ${new Date(lv.at).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })}` : `${d.name} a fini le test de niveau : ${lv.l}${lv.sc != null ? " (" + fmt(lv.sc, 1) + "/20)" : ""}`);
  if (!prev && !newly.length) return;
  const ids = () => trainees(t).map(s => s.pid);
  newly.forEach(mid => {
   const m = mod(mid); if (!m) return;
   notify(`${d.name} a terminé « ${m.t} »`);
   if (ids().every(pid => TP[code][pid].done && TP[code][pid].done[mid])) notify(`Promotion ${t.title} : tous les stagiaires ont terminé « ${m.t} ». Tu peux lancer le test.`, true);
  });
  if (!prev) return;
  Object.keys(d.gate || {}).forEach(mid => {
   const g = d.gate[mid], o = prev.gate && prev.gate[mid], m = mod(mid); if (!m || !g.sub || g.sent) return;
   if (o && o.sub && o.tid === g.tid) return;
   notify(`${d.name} a rendu sa copie ${g.rem ? "de rattrapage " : ""}« ${m.t} »`);
   const L = (t.go || {})[mid];
   if (L && ids().every(pid => { const x = TP[code][pid].gate && TP[code][pid].gate[mid]; return x && (x.ok || (x.sub && x.tid === L.id)); })) notify(`Promotion ${t.title} : toutes les copies « ${m.t} » sont rendues. Tu peux les envoyer corrigées.`, true);
  });
 }
 let rdT = null;
 function redraw() {
  clearTimeout(rdT);
  rdT = setTimeout(() => {
   if (document.querySelector("#s-test #opts") || (document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))) return;
   if (CUR === "test" && VIEW && document.querySelector("#s-test #pm")) drawPromo();
   else if (CUR === "test" && document.querySelector("#s-test #ptl")) drawAdmin();
   else if (CUR === "home" && admin()) R.home();
  }, 400);
 }
 /* le formateur redemande les avancements : les serveurs renvoient le dernier état de chaque stagiaire */
 function refresh(manual) {
  if (!admin()) return;
  ensure().then(() => {
   clis.filter(c => c.ok).forEach(c => tpromos().forEach(t => { const tp = ROOT + t.code + "/st/+"; c.unsubscribe(tp, () => c.subscribe(tp, { qos: 1 })); }));
   if (manual) toast(clis.some(c => c.ok) ? "🔄 Avancements actualisés" : "Pas de connexion au suivi pour l'instant");
  }).catch(() => { if (manual) toast("Pas de connexion au suivi pour l'instant"); });
 }
 function notify(t, big) {
  const a = LS.get("alerts", []); a.unshift({ t, at: Date.now(), big: !!big }); LS.set("alerts", a.slice(0, 40));
  toast(t);
  try { if (navigator.vibrate) navigator.vibrate(big ? [200, 100, 200] : 120); } catch (e) {}
  try {
   if (window.Notification && Notification.permission === "granted" && navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(r => r && r.showNotification("CREDERE", { body: t, icon: "icon-192.png", tag: big ? "all" : undefined }));
  } catch (e) {}
  if (CUR === "home") R.home();
 }
 async function activate() {
  const v = ($("akey").value || "").trim().toUpperCase();
  let h = ""; try { h = await sha("credere|" + v); } catch (e) { toast("Ouvre l'appli en https pour activer"); return; }
  if (h !== KEY_H) { toast("Clé incorrecte"); return; }
  LS.set("admin", true); toast("Espace formateur activé sur ce téléphone"); connectFor(); adminNav(); show("test");
 }
 function deactivate() { if (!confirm("Désactiver l'espace formateur sur ce téléphone ? Les modules se refermeront selon ta propre progression.")) return; LS.set("admin", false); location.reload(); }
 function createPromo() {
  const title = ($("ptl").value || "").trim() || "Promotion " + new Date().toLocaleDateString("fr-FR");
  let code = ""; for (let i = 0; i < 4; i++) code += ALPHA[Math.floor(Math.random() * ALPHA.length)]; code += "1";
  const t = tpromos(); t.unshift({ code, title, at: Date.now(), out: [], go: {} }); LS.set("tpromos", t);
  ensure(0).then(() => subscribeAll()).catch(() => {});
  Gate.openPromo(code);
 }
 const APP = () => location.origin + location.pathname;
 function shareBox(id, link, text, title) {
  const e = encodeURIComponent, sub = e(title);
  return `<div class="card share"><div class="qr" id="${id}"></div><div class="mu" style="text-align:center;font-size:12.5px;margin:6px 0 10px">Scanne avec l'appareil photo du téléphone</div>
  <div class="sh"><a class="btn wa" href="https://wa.me/?text=${e(text)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn l" href="sms:?&body=${e(text)}">SMS</a><a class="btn l" href="mailto:?subject=${sub}&body=${e(text)}">Mail</a></div>
  <div class="sh"><button class="btn l" onclick="Gate.native(this)" data-t="${esc(text)}" data-n="${esc(title)}">Autres applis</button><button class="btn l" onclick="Gate.copy(this)" data-t="${esc(link)}">Copier le lien</button></div>
  <div class="mu" style="font-size:11.5px;margin-top:8px;word-break:break-all">${esc(link)}</div></div>`;
 }
 let qrP = null;
 function drawQR(id, link) {
  qrP = qrP || new Promise((res, rej) => { if (window.qrcode) return res(); const s = document.createElement("script"); s.src = "lib/qrcode.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  qrP.then(() => { const q = qrcode(0, "M"); q.addData(link); q.make(); const el = $(id); if (el) el.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); }).catch(() => { const el = $(id); if (el) el.textContent = "Code QR indisponible hors connexion"; });
 }
 function native(b) { const t = b.dataset.t; if (navigator.share) navigator.share({ title: b.dataset.n, text: t }).catch(() => {}); else out(t, b.dataset.n, "Message copié"); }
 function copy(b) { const t = b.dataset.t; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast("Lien copié")).catch(() => out(t, "Lien", "")); else out(t, "Lien", ""); }
 function adminNav() { const b = document.querySelector('#nav button[data-s="test"]'); if (b) b.innerHTML = admin() ? "<i>👥</i>Stagiaires" : "<i>📝</i>Tests"; }
 function adminHome() {
  const t = tpromos(), al = LS.get("alerts", []);
  const rows = t.map(p => { const ts = trainees(p);
   const m = (ts.length ? C.mods.find(m => ts.some(s => !(s.gate && s.gate[m.id] && s.gate[m.id].ok))) || C.mods[C.mods.length - 1] : C.mods[0]);
   const dn = ts.filter(s => s.done && s.done[m.id]).length;
   return `<div class="li" onclick="Gate.openPromo('${p.code}')"><div class="ic">👥</div><div class="tx"><b>${esc(p.title)}</b><span>${ts.length} stagiaire(s) · ${m.ic} ${esc(m.t)} : ${dn}/${ts.length} ont terminé</span></div>${ts.length && dn === ts.length && !((p.go || {})[m.id]) ? '<span class="badge gd">Test à lancer</span>' : ""}</div>`; }).join("");
  $("av").textContent = (P.name || "F").slice(0, 1).toUpperCase();
  $("s-home").innerHTML = `<h1 class="t">${P.name ? "Bonjour " + esc(P.name) : "Espace formateur"}</h1><div class="mu" style="margin:0 4px">Tu suis tes stagiaires et tu lances leurs tests de fin de module.</div>
  <div class="card hero" style="margin-top:12px"><div class="k">◆ ESPACE FORMATEUR</div><div class="big">${allTrainees().filter(x => !x.out).length} stagiaire(s) inscrit(s)</div><p>${t.length} promotion(s). ${al.length ? esc(al[0].t) : "Aucune alerte pour l'instant."}</p><button class="btn g w" style="margin-top:10px" onclick="show('test')">Suivre mes stagiaires</button>${cnxHtml("color:#fff;opacity:.85")}</div>
  ${t.length ? `<h2>Mes promotions</h2><div class="card">${rows}</div>` : `<div class="card"><h3>Première étape</h3><div class="mu" style="font-size:13.5px">Crée ta promotion pour obtenir son code et son code QR.</div><button class="btn w" style="margin-top:10px" onclick="show('test')">Créer ma promotion</button></div>`}
  ${allTrainees().filter(x => !x.out).length ? `<h2>Niveau de mes stagiaires</h2><div class="card">${allTrainees().filter(x => !x.out).map(({ s }) => `<div class="pl"><span>${esc(s.name)}</span><b style="text-align:right;font-weight:600;font-size:13px">${esc(lvTxt(s).replace(/^Niveau : /, ""))}</b></div>`).join("")}</div>` : ""}
  ${al.length ? `<h2>Dernières alertes</h2><div class="card">${al.slice(0, 5).map(a => `<div class="pl"><span>${a.big ? "🔔 " : ""}${esc(a.t)}</span></div>`).join("")}</div>` : ""}
  <h2>Outils du formateur</h2><div class="tiles">
   <button class="tile" onclick="show('arena')"><i>🏆</i><b>L'Arène</b><span>Compétition chronométrée en direct</span></button>
   <button class="tile" onclick="LTAB='mods';show('learn')"><i>📖</i><b>Consulter les cours</b><span>Tous les modules, en lecture</span></button>
   <button class="tile" onclick="show('dep')"><i>🔎</i><b>Dépouillement</b><span>Exercices et analyse de liasse</span></button>
   <button class="tile" onclick="show('tools')"><i>🧮</i><b>Calculateurs</b><span>Échéancier, TEG, BFR, garanties</span></button></div>`;
 }
 function savePromo(p) { const t = tpromos().map(x => x.code === p.code ? p : x); LS.set("tpromos", t); }
 function oldApp(s) { const a = String(s.v || "0").split(".").map(Number), b = "1.6.2".split(".").map(Number); for (let i = 0; i < 3; i++) { if ((a[i] || 0) !== b[i]) return (a[i] || 0) < b[i]; } return false; }
 function lvTxt(s) {
  if ((!s.lv || !s.lv.l) && oldApp(s)) return "Appli pas à jour (version " + (s.v || "ancienne") + ") : le stagiaire doit fermer et rouvrir CREDERE";
  const v = s.lv; if (!v || !v.l) return "Test de niveau pas encore passé";
  return "Niveau : " + v.l + (v.sc != null ? " · " + fmt(v.sc, 1) + "/20" : "") + (v.at ? " le " + new Date(v.at).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }) : "");
 }
 function allTrainees() {
  const rows = [];
  tpromos().forEach(p => trainees(p).forEach(s => rows.push({ s, p, out: false })));
  return rows.sort((a, b) => a.s.name.localeCompare(b.s.name));
 }
 function seen(t) {
  if (!t) return "jamais vu";
  const m = Math.round((Date.now() - t) / 6e4);
  return m < 2 ? "vu à l'instant" : m < 60 ? "vu il y a " + m + " min" : m < 1440 ? "vu il y a " + Math.round(m / 60) + " h" : "vu le " + new Date(t).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
 }
 function allList() {
  const rows = allTrainees().filter(x => !x.out);
  if (!rows.length) return `<div class="card"><div class="mu" style="font-size:13.5px">Aucun stagiaire inscrit pour l'instant.</div></div>`;
  const d = t => t ? new Date(t).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "–";
  return `<div class="card">${rows.map(({ s, p, out }) => {
   const v = C.mods.filter(m => s.gate && s.gate[m.id] && s.gate[m.id].ok).length, cm = C.mods.find(m => !(s.gate && s.gate[m.id] && s.gate[m.id].ok));
   const L = cm ? cm.lessons.length : 0, r = cm ? ((s.rd || {})[cm.id] || 0) : 0;
   const fin = cm && s.done && s.done[cm.id];
   return `<div class="li" onclick="Gate.openPromo('${p.code}')"><div class="ic">👤</div><div class="tx"><b>${esc(s.name)}</b><span>${esc(p.title)} · inscrit le ${d(s.j || s.first)} · ${esc(seen(s.at))}<br>${esc(lvTxt(s))}<br>${v}/${C.mods.length} modules validés${cm ? (fin ? ` · 🎓 cours « ${esc(cm.t)} » terminé, test à lancer` : ` · en cours : ${cm.ic} ${esc(cm.t)} (${r}/${L} leçons)`) : " · parcours terminé"}</span></div></div>`;
  }).join("")}</div>`;
 }
 function drawAdmin() {
  const t = tpromos(), al = LS.get("alerts", []);
  $("s-test").innerHTML = `<h1 class="t">Mes stagiaires</h1>
  <div class="mu" style="margin:0 4px 10px">Tu suis l'avancement de chaque stagiaire, tu es prévenu quand un cours est terminé et tu lances le test de fin de module quand toute la promotion a fini.</div>${cnxHtml("margin:0 4px 10px")}
  ${t.length ? "" : `<div class="note" style="margin-bottom:10px">Commence par créer ta promotion : tu obtiendras son code, son code QR et les boutons pour l'envoyer à tes stagiaires.</div>`}
  <div class="card"><h3>Créer une promotion</h3><label class="lb">Nom</label><input class="f" id="ptl" placeholder="Ex. Stagiaires janvier 2027"><button class="btn w" style="margin-top:10px" onclick="Gate.createPromo()">Créer et obtenir le code</button></div>
  ${t.length ? `<h2>Mes promotions</h2><div class="card">${t.map(p => { const n = trainees(p).length; return `<div class="li" onclick="Gate.openPromo('${p.code}')"><div class="ic">👥</div><div class="tx"><b>${esc(p.title)}</b><span>Code ${p.code} · ${n} stagiaire(s)</span></div></div>`; }).join("")}</div>` : ""}
  <h2>Tous les stagiaires inscrits (${allTrainees().filter(x => !x.out).length})</h2>${allList()}
  ${al.length ? `<h2>Dernières alertes</h2><div class="card">${al.slice(0, 8).map(a => `<div class="pl"><span>${a.big ? "🔔 " : ""}${esc(a.t)}</span><small class="mu">${new Date(a.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></div>`).join("")}</div>` : ""}
  <h2>Partager l'appli</h2>${shareBox("qa", APP(), "Découvre CREDERE, l'appli de formation au métier de chargé d'affaires : " + APP(), "CREDERE")}
  <div class="card"><h3>Alertes sur ce téléphone</h3><div class="mu" style="font-size:13px">Les alertes arrivent quand l'appli est ouverte ou vient d'être mise en arrière-plan.</div><button class="btn l w" style="margin-top:8px" onclick="Gate.askNotif()">Autoriser les notifications</button></div>
  <div class="card"><h3>Codes de secours du jour</h3><div class="mu" style="font-size:13px">Si un stagiaire n'a pas de réseau au moment du lancement, donne-lui le code du module. Il ne sert qu'aujourd'hui et une seule fois par stagiaire.</div>
   <details style="margin-top:8px"><summary>Afficher les codes</summary>${C.mods.map(m => `<div class="pl"><span>${m.ic} ${esc(m.t)}</span><b>${rescue(m.id)}</b></div>`).join("")}</details></div>
  <button class="btn l w" onclick="Gate.deactivate()">Désactiver l'espace formateur sur ce téléphone</button>`;
  drawQR("qa", APP()); window.scrollTo(0, 0);
 }
 function askNotif() {
  if (!window.Notification) { toast("Ce téléphone ne gère pas les notifications web"); return; }
  Notification.requestPermission().then(p => toast(p === "granted" ? "Notifications activées" : "Notifications refusées"));
 }
 function openPromo(code) {
  const p = tpromos().find(x => x.code === code); if (!p) return;
  TP[code] = Object.assign(LS.get("tp_" + code, {}), TP[code] || {});
  VIEW = { code, mid: VIEW && VIEW.code === code ? VIEW.mid : null };
  CUR = "test"; document.querySelectorAll(".sec").forEach(x => x.classList.toggle("on", x.id === "s-test"));
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.s === "test"));
  ensure(+code.slice(-1) - 1).then(() => subscribeAll()).catch(() => toast("Connexion impossible pour l'instant"));
  drawPromo(); window.scrollTo(0, 0);
 }
 /* 1.7.3 : un même stagiaire inscrit sur deux appareils (Safari et appli installée, ancien et nouveau téléphone)
    n'apparaît qu'une fois : on garde l'inscription la plus récente. */
 const nname = n => String(n || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
 function dedupe(list) { const by = {}; list.forEach(s => { const k = nname(s.name), o = by[k]; if (!o || (s.at || 0) > (o.at || 0)) by[k] = s; }); return Object.values(by); }
 function dups(p) { const st = Object.values(TP[p.code] || {}).filter(s => !(p.out || []).includes(s.pid)), c = {}; st.forEach(s => { const k = nname(s.name); c[k] = (c[k] || 0) + 1; }); return st.filter(s => c[nname(s.name)] > 1); }
 function trainees(p) { const st = TP[p.code] || LS.get("tp_" + p.code, {}); return dedupe(Object.values(st).filter(s => !(p.out || []).includes(s.pid))).sort((a, b) => a.name.localeCompare(b.name)); }
 function activeOut(p) { const st = TP[p.code] || {}, oa = p.outAt || {}; return Object.values(st).filter(s => (p.out || []).includes(s.pid) && (s.at || 0) > (oa[s.pid] || 0) + 120000 && Date.now() - (s.at || 0) < 2 * 864e5 && !trainees(p).some(x => nname(x.name) === nname(s.name) && (x.at || 0) >= (s.at || 0))); }
 function focusMod(p, ts) {
  if (VIEW.mid) return VIEW.mid;
  const m = C.mods.find(m => ts.some(s => !(s.gate && s.gate[m.id] && s.gate[m.id].ok)));
  return (m || C.mods[0]).id;
 }
 const resOf = (p, pid, mid) => ((p.res || {})[pid] || {})[mid];
 function cell(p, s, mid) {
  const g = s.gate && s.gate[mid], L = mod(mid).lessons.length, r = (s.rd || {})[mid] || 0, R0 = resOf(p, s.pid, mid);
  const open = `onclick="Gate.tCopy('${p.code}','${s.pid}','${mid}')" style="cursor:pointer"`;
  if (g && g.ok && g.old) return `<b class="ok">✅ ${fmt(g.sc, 1)}/20</b>`;
  if (g && g.run) return `<b class="gold">✍️ ${g.rem ? "Rattrapage" : "Test"} en cours ${(g.a || []).length}/${g.n || NQ}</b>`;
  if (g && g.sub && R0 && R0.tid === g.tid) return `<b class="${R0.ok ? "ok" : "ko"}" ${open}>${R0.ok ? "✅" : "❌"} ${fmt(R0.sc, 1)}/20 · envoyée ›</b>`;
  if (g && g.sub) return `<b class="gold" ${open}>📨 ${g.rem ? "Rattrapage rendu" : "Copie rendue"} · ${fmt(scoreOf(g), 1)}/20 ›</b>`;
  if (g && g.ok) return `<b class="ok">✅ ${fmt(g.sc, 1)}/20</b>`;
  if (s.done && s.done[mid]) return `<b class="gold">🎓 Terminé</b>`;
  return `<span class="mu">⏳ ${r}/${L} leçons</span>`;
 }
 function tCopy(code, pid, mid) {
  const p = tpromos().find(x => x.code === code), s = (TP[code] || {})[pid], g = s && s.gate && s.gate[mid]; if (!g) return;
  const R0 = resOf(p, pid, mid), sent = R0 && R0.tid === g.tid, sc = scoreOf(g);
  sheet(`<h3>Copie de ${esc(s.name)}</h3><p><b>${esc(mod(mid).t)}</b> : <b class="${sc >= PASS ? "ok" : "ko"}">${fmt(sc, 1)}/20</b> ${sent ? "· envoyée" : "· pas encore envoyée"}</p>
   <div style="max-height:52vh;overflow-y:auto">${copyHtml(g)}</div>
   ${g.sub && !sent ? `<button class="btn g w" style="margin-top:10px" onclick="Gate.sendCopies('${mid}',['${pid}'])">Envoyer sa copie corrigée</button>` : ""}<button class="btn l w" style="margin-top:8px" onclick="unsheet()">Fermer</button>`);
 }
 function sendCopies(mid, pids) {
  const p = tpromos().find(x => x.code === VIEW.code); if (!p) return;
  const st = TP[p.code] || {}; p.res = p.res || {}; let n = 0;
  (pids || Object.keys(st)).forEach(pid => {
   const s = st[pid], g = s && s.gate && s.gate[mid]; if (!g || !g.sub || (p.out || []).includes(pid)) return;
   const R0 = resOf(p, pid, mid); if (R0 && R0.tid === g.tid) return;
   const sc = scoreOf(g); (p.res[pid] = p.res[pid] || {})[mid] = { tid: g.tid, sc, ok: sc >= PASS, at: Date.now() }; n++;
  });
  if (!n) { toast("Aucune copie à envoyer"); return; }
  if (!pids && !confirm(`Envoyer ${n} copie(s) corrigée(s) avec les notes ?`)) { return; }
  savePromo(p); unsheet();
  const send = () => Object.keys(p.res).forEach(pid => hub.publish(ROOT + p.code + "/res/" + pid, JSON.stringify({ res: p.res[pid], at: Date.now() }), { qos: 1, retain: true }));
  ensure(+p.code.slice(-1) - 1).then(c => { if (ready) send(); else c.once("connect", send); toast(n + " copie(s) envoyée(s)"); }).catch(() => toast("Pas de connexion : réessaie"));
  drawPromo();
 }
 function drawPromo() {
  const p = tpromos().find(x => x.code === VIEW.code); if (!p) return;
  const ts = trainees(p), mid = focusMod(p, ts), m = mod(mid);
  const done = ts.filter(s => s.done && s.done[mid]), all = ts.length && done.length === ts.length;
  const launched = (p.go || {})[mid], gg = s => s.gate && s.gate[mid];
  const okS = s => (gg(s) && gg(s).ok) || ((resOf(p, s.pid, mid) || {}).ok && gg(s) && resOf(p, s.pid, mid).tid === gg(s).tid);
  const subm = ts.filter(s => gg(s) && gg(s).sub && launched && gg(s).tid === launched.id);
  const unsent = ts.filter(s => gg(s) && gg(s).sub && !(resOf(p, s.pid, mid) && resOf(p, s.pid, mid).tid === gg(s).tid));
  const failed = ts.filter(s => { const R0 = resOf(p, s.pid, mid); return gg(s) && R0 && R0.tid === gg(s).tid && !R0.ok; });
  const pending = launched ? ts.filter(s => !okS(s) && !subm.includes(s)) : [];
  const link = location.origin + location.pathname + "?promo=" + p.code;
  let launchBox;
  if (!ts.length) launchBox = `<div class="note">Aucun stagiaire n'a encore rejoint la promotion. Envoie-leur le code ou le code QR ci-dessus.</div>`;
  else if (ts.every(okS)) launchBox = `<div class="note">✅ Toute la promotion a validé ce module.</div>`;
  else if (!all) launchBox = `<div class="warnbox">${done.length}/${ts.length} ont terminé le cours. Le test pourra être lancé quand tous auront fini. En attente : ${ts.filter(s => !(s.done && s.done[mid])).map(s => esc(s.name)).join(", ")}.</div><button class="btn w" disabled style="margin-top:8px;opacity:.45">Lancer le test</button>`;
  else if (!launched) launchBox = `<div class="note">🔔 Tous les stagiaires ont terminé ce cours.</div><button class="btn g w" style="margin-top:8px" onclick="Gate.launch('${mid}')">Lancer le test maintenant</button>`;
  else launchBox = `<div class="note">Test lancé le ${new Date(launched.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}. ${pending.length ? "Copie pas encore rendue : " + pending.map(s => esc(s.name)).join(", ") + "." : "Toutes les copies sont rendues."} Touche une copie pour voir les réponses.</div>
   ${unsent.length ? `<button class="btn g w" style="margin-top:8px" onclick="Gate.sendCopies('${mid}')">Envoyer les copies corrigées (${unsent.length})</button>` : ""}
   ${failed.length ? `<div class="mu" style="font-size:13px;margin-top:8px">Non validé : ${failed.map(s => esc(s.name)).join(", ")}. L'appli leur propose une formation de rattrapage puis un test qu'ils passent seuls ; tu recevras leur copie à corriger et à envoyer.</div>` : ""}`;
  const ao = activeOut(p), dp = dups(p);
  const warn = (ao.length ? ao.map(s => `<div class="warnbox" style="margin-bottom:8px">⚠️ ${esc(s.name)} est retiré mais utilise encore l'appli (${esc(seen(s.at))}, ${C.mods.filter(m => s.done && s.done[m.id]).length} cours terminé(s)).<button class="btn g w" style="margin-top:8px" onclick="Gate.toggleOut('${p.code}','${s.pid}')">Réintégrer ${esc(s.name)}</button></div>`).join("") : "")
   + (dp.length ? `<div class="mu" style="font-size:12.5px;margin:0 4px 8px">ℹ️ ${[...new Set(dp.map(s => s.name))].map(esc).join(", ")} : inscrit sur plusieurs appareils, CREDERE affiche celui utilisé le plus récemment.</div>` : "");
  $("s-test").innerHTML = `<button class="back" onclick="Gate.admin()">‹ Mes stagiaires</button><h1 class="t">${esc(p.title)}</h1>${cnxHtml("margin:0 4px 8px")}${warn}
  <div class="card hero"><div class="k">◆ CODE DE LA PROMOTION</div><div class="big" style="letter-spacing:.2em">${p.code}</div><p>Tes stagiaires scannent le code QR ou ouvrent le lien reçu : ils rejoignent directement la promotion.</p></div>
  ${shareBox("qp", link, `Rejoins la promotion CREDERE « ${p.title} » : code ${p.code}. Ouvre ce lien sur ton téléphone : ${link}`, "CREDERE · " + p.title)}
  <label class="lb">Module suivi</label><select class="f" id="pm" onchange="Gate.focus(this.value)">${C.mods.map(x => `<option value="${x.id}" ${x.id === mid ? "selected" : ""}>${x.ic} ${esc(x.t)}</option>`).join("")}</select>
  <div class="card" style="margin-top:10px"><h3>${m.ic} ${esc(m.t)}</h3>${ts.map(s => `<div class="pl"><span>${esc(s.name)}<br><small class="mu">vu ${new Date(s.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></span>${cell(p, s, mid)}</div>`).join("") || '<div class="mu">Personne pour l\'instant.</div>'}</div>
  ${launchBox}
  ${planCard(p, ts)}
  <h2>Vue d'ensemble</h2><div class="mu" style="margin:0 4px 6px;font-size:12.5px">Touche un stagiaire pour voir toutes ses notes.</div><div class="card">${ts.map(s => { const v = C.mods.filter(x => s.gate && s.gate[x.id] && s.gate[x.id].ok).length; return `<div class="pl" style="cursor:pointer" onclick="Gate.tInfo('${p.code}','${s.pid}')"><span>👤 ${esc(s.name)}<br><small class="mu">${esc(lvTxt(s))}</small></span><b>${v}/${C.mods.length} modules validés</b></div>`; }).join("") || '<div class="mu">–</div>'}</div>
  <h2>Tests de niveau</h2><div class="card">${ts.map(s => { const v = s.lv; return `<div class="pl"><span>${esc(s.name)}${v && v.r ? `<br><small class="mu">${v.r.map((x, i) => LV[i] + " " + Math.round(x * 100) + " %").join(" · ")}</small>` : ""}</span><b class="${v && v.l ? "" : "mu"}">${v && v.l ? esc(v.l) + (v.sc != null ? " · " + fmt(v.sc, 1) + "/20" : "") : oldApp(s) ? "Appli à mettre à jour" : "Pas encore passé"}</b></div>`; }).join("") || '<div class="mu">–</div>'}</div>
  <div class="row" style="margin-top:10px"><button class="btn l" onclick="Gate.results('${p.code}')">Partager les résultats</button><button class="btn l" onclick="Gate.manage('${p.code}')">Gérer les stagiaires</button></div>
`;
  drawQR("qp", link);
 }
 function launch(mid, again) {
  const p = tpromos().find(x => x.code === VIEW.code); if (!p) return;
  const ts = trainees(p);
  if (!again && !(ts.length && ts.every(s => s.done && s.done[mid]))) { toast("Tous les stagiaires n'ont pas terminé"); return; }
  if (!confirm(`Lancer le test « ${mod(mid).t} » pour la promotion ${p.title} ?`)) return;
  p.go = p.go || {}; p.go[mid] = { id: p.code + ":" + mid + ":" + rid(), at: Date.now(), day: dayKey() };
  savePromo(p);
  const send = () => hub.publish(ROOT + p.code + "/go", JSON.stringify({ mods: p.go, at: Date.now() }), { qos: 1, retain: true });
  ensure(+p.code.slice(-1) - 1).then(c => { if (ready) send(); else c.once("connect", send); toast("Test lancé"); }).catch(() => toast("Pas de connexion : réessaie"));
  drawPromo();
 }
 function results(code) {
  const p = tpromos().find(x => x.code === code), ts = trainees(p);
  const lines = ts.map(s => s.name + (s.lv && s.lv.l ? " (niveau " + s.lv.l + (s.lv.sc != null ? ", " + fmt(s.lv.sc, 1) + "/20" : "") + ")" : "") + " : " + C.mods.filter(m => resOf(p, s.pid, m.id) || (s.gate && s.gate[m.id] && s.gate[m.id].old)).map(m => { const r = resOf(p, s.pid, m.id) || s.gate[m.id]; return m.t + " " + fmt(r.sc, 1) + "/20" + (r.ok ? "" : " (non validé)"); }).join(" ; ")).join("\n");
  const t = `CREDERE · ${p.title}\nRésultats aux tests de fin de module, au ${new Date().toLocaleDateString("fr-FR")}\n\n${lines || "Aucun résultat"}`;
  out(t, "Résultats CREDERE", "Résultats copiés");
 }
 function share(code) {
  const p = tpromos().find(x => x.code === code), l = location.origin + location.pathname + "?promo=" + code;
  const t = `Rejoins la promotion CREDERE « ${p.title} » : code ${code}\n${l}`;
  out(t, "CREDERE", "Lien copié");
 }
 function manage(code) {
  const p = tpromos().find(x => x.code === code), st = TP[code] || {};
  sheet(`<h3>Gérer les stagiaires</h3><p class="mu">Retire de la promotion un stagiaire qui a quitté la formation, pour qu'il ne bloque pas le lancement des tests.</p>${Object.values(st).sort((a, b) => a.name.localeCompare(b.name) || (b.at || 0) - (a.at || 0)).map(s => { const out = (p.out || []).includes(s.pid), dn = C.mods.filter(m => s.done && s.done[m.id]).length, shown = trainees(p).some(x => x.pid === s.pid); return `<div class="pl"><span>${esc(s.name)}${out ? " · retiré" : !shown ? " · ancienne inscription" : ""}<br><small class="mu">${esc(seen(s.at))} · ${dn} cours terminé(s)</small></span><button class="btn ${out ? "" : "l"}" style="flex:none;padding:6px 12px" onclick="Gate.toggleOut('${code}','${s.pid}')">${out ? "Réintégrer" : "Retirer"}</button></div>`; }).join("") || '<div class="mu">Personne.</div>'}<button class="btn l w" style="margin-top:10px" onclick="unsheet()">Fermer</button>`);
 }
 function toggleOut(code, pid) {
  const p = tpromos().find(x => x.code === code); p.out = p.out || [];
  const was = p.out.includes(pid); p.out = was ? p.out.filter(x => x !== pid) : p.out.concat(pid);
  p.outAt = p.outAt || {}; if (was) delete p.outAt[pid]; else p.outAt[pid] = Date.now();
  savePromo(p); if ($("sheet").classList.contains("on")) manage(code); drawPromo();
 }


 /* ---------- 1.7.0 : planning des leçons, rappels, notes des stagiaires ---------- */
 const RYTHMES = [[0.5, "2 leçons par jour"], [1, "1 leçon par jour"], [2, "1 leçon tous les 2 jours"], [3, "1 leçon tous les 3 jours"]];
 const isWE = d => d.getUTCDay() === 0 || d.getUTCDay() === 6;
 function dueOf(pl, k) {
  const d = new Date(pl.start + "T00:00:00Z");
  while (pl.we && isWE(d)) d.setUTCDate(d.getUTCDate() + 1);
  let n = Math.ceil((k + 1) * pl.dpl) - 1;
  while (n > 0) { d.setUTCDate(d.getUTCDate() + 1); if (pl.we && isWE(d)) continue; n--; }
  return d.toISOString().slice(0, 10);
 }
 const dfr = k => new Date(k + "T12:00:00Z").toLocaleDateString("fr-FR", { weekday: "short", day: "2-digit", month: "2-digit" });
 const myPlan = () => { const p = promo(); return p ? LS.get("plan_" + p.code, null) : null; };
 const gk = (mid, i) => LZ.findIndex(x => x.m === mid && x.i === i);
 function lateList() {
  const pl = myPlan(); if (!pl || admin()) return [];
  const t = dayKey();
  return LZ.map((x, k) => ({ x, k })).filter(({ x, k }) => unlocked(x.m) && !P.read[x.m + ":" + x.i] && dueOf(pl, k) < t).map(({ x, k }) => ({ m: x.m, i: x.i, due: dueOf(pl, k) }));
 }
 function nextDue() {
  const pl = myPlan(); if (!pl) return null;
  const k = LZ.findIndex(x => unlocked(x.m) && !P.read[x.m + ":" + x.i]); if (k < 0) return null;
  return { m: LZ[k].m, i: LZ[k].i, due: dueOf(pl, k) };
 }
 function planBox() {
  const pl = myPlan(); if (!pl) return "";
  const late = lateList(), nx = nextDue(), nd = LS.get("nudge", null), t = dayKey();
  let h = "";
  if (late.length) h += `<div class="warnbox">⏰ ${late.length} leçon${late.length > 1 ? "s" : ""} en retard sur ton planning, la plus ancienne était à finir le ${dfr(late[0].due)}.</div>`;
  else if (nx) h += `<div class="note">📅 Prochaine leçon : « ${esc(mod(nx.m).lessons[nx.i].t)} », à finir ${nx.due === t ? "aujourd'hui" : "avant le " + dfr(nx.due)}.</div>`;
  else h += `<div class="note">✅ Tu es à jour sur ton planning.</div>`;
  if (nd && Date.now() - nd.at < 3 * 864e5) h += `<div class="mu" style="font-size:12.5px;margin-top:6px">🔔 Rappel de ton formateur le ${new Date(nd.at).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })}</div>`;
  const nb = window.Notification && Notification.permission === "default";
  return `<div style="margin-top:10px">${h}<div class="sh">${nb ? `<button class="btn l" onclick="Gate.askNotif()">🔔 Activer les rappels</button>` : ""}<button class="btn l" onclick="Gate.ics()">📆 Rappels dans mon agenda</button></div></div>`;
 }
 function remindNow(msg) {
  toast(msg);
  try { if (navigator.vibrate) navigator.vibrate(120); } catch (e) {}
  try { if (window.Notification && Notification.permission === "granted" && navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(r => r && r.showNotification("CREDERE", { body: msg, icon: "icon-192.png", tag: "rappel" })); } catch (e) {}
 }
 function dailyRemind() {
  if (admin() || !promo() || !myPlan()) return;
  const key = "rem_" + dayKey(); if (LS.get(key, 0)) return;
  const late = lateList(), nx = nextDue(); let m = "";
  if (late.length) m = `⏰ Tu as ${late.length} leçon${late.length > 1 ? "s" : ""} en retard sur ton planning CREDERE.`;
  else if (nx && nx.due === dayKey()) m = `📅 Aujourd'hui : « ${mod(nx.m).lessons[nx.i].t} » à finir.`;
  if (!m) return;
  LS.set(key, 1); remindNow(m);
 }
 function ics() {
  const pl = myPlan(); if (!pl) { toast("Ton formateur n'a pas encore fixé de planning"); return; }
  const t = dayKey(), by = {};
  LZ.forEach((x, k) => { if (P.read[x.m + ":" + x.i]) return; const d = dueOf(pl, k); if (d < t) return; (by[d] = by[d] || []).push(mod(x.m).lessons[x.i].t); });
  const days = Object.keys(by).sort().slice(0, 90); if (!days.length) { toast("Aucune leçon à venir"); return; }
  const z = s => s.replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const st = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ev = days.map(d => { const a = d.replace(/-/g, ""), e = new Date(d + "T00:00:00Z"); e.setUTCDate(e.getUTCDate() + 1); const b = e.toISOString().slice(0, 10).replace(/-/g, "");
   return ["BEGIN:VEVENT", "UID:credere-" + promo().code + "-" + a + "@credere", "DTSTAMP:" + st, "DTSTART;VALUE=DATE:" + a, "DTEND;VALUE=DATE:" + b, "SUMMARY:" + z("📚 CREDERE : " + by[d].length + " leçon" + (by[d].length > 1 ? "s" : "") + " à finir"), "DESCRIPTION:" + z(by[d].join("\n")),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + z("CREDERE : " + by[d][0]), "TRIGGER:PT8H", "END:VALARM", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + z("CREDERE : as-tu fini ta leçon ?"), "TRIGGER:PT18H", "END:VALARM", "END:VEVENT"].join("\r\n"); });
  const txt = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CREDERE//Planning//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"].concat(ev, ["END:VCALENDAR"]).join("\r\n");
  const blob = new Blob([txt], { type: "text/calendar" });
  try { const f = new File([blob], "credere-planning.ics", { type: "text/calendar" }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: "Planning CREDERE" }).catch(() => {}); return; } } catch (e) {}
  if (!URL.createObjectURL) { toast("Ce téléphone ne permet pas d'ajouter les rappels"); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "credere-planning.ics"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  toast("Ouvre le fichier pour ajouter les rappels à ton agenda");
 }
 /* côté formateur */
 function planCard(p, ts) {
  const pl = p.plan, t = dayKey();
  if (!pl || VIEW.editPlan) return `<h2>📅 Planning des leçons</h2><div class="card"><div class="mu" style="font-size:13.5px">Fixe une date de début et un rythme : chaque leçon reçoit une date limite, tes stagiaires sont relancés quand ils sont en retard.</div>
   <label class="lb">Date de début</label><input type="date" class="f" id="pls" value="${pl ? pl.start : t}">
   <label class="lb">Rythme</label><select class="f" id="plr">${RYTHMES.map(r => `<option value="${r[0]}" ${(pl ? pl.dpl : 1) === r[0] ? "selected" : ""}>${r[1]}</option>`).join("")}</select>
   <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" id="plw" ${!pl || pl.we ? "checked" : ""}> Pas de leçon le samedi et le dimanche</label>
   <button class="btn g w" style="margin-top:10px" onclick="Gate.setPlan('${p.code}')">${pl ? "Enregistrer le planning" : "Fixer le planning"}</button></div>`;
  const late = ts.filter(s => s.late > 0), old = ts.filter(s => s.late == null);
  return `<h2>📅 Planning des leçons</h2><div class="card">
   <div class="pl"><span>Début</span><b>${dfr(pl.start)}</b></div><div class="pl"><span>Rythme</span><b>${(RYTHMES.find(r => r[0] === pl.dpl) || [0, ""])[1]}${pl.we ? ", hors week-end" : ""}</b></div><div class="pl"><span>Fin prévue</span><b>${dfr(dueOf(pl, LZ.length - 1))}</b></div>
   ${late.length ? `<div class="warnbox" style="margin-top:8px">⏰ En retard : ${late.map(s => esc(s.name) + " (" + s.late + ")").join(", ")}</div><button class="btn g w" style="margin-top:8px" onclick="Gate.nudge('${p.code}')">🔔 Relancer les retardataires</button>` : `<div class="note" style="margin-top:8px">✅ Aucun stagiaire en retard pour l'instant.</div>`}
   ${old.length ? `<div class="mu" style="font-size:12.5px;margin-top:6px">${old.map(s => esc(s.name)).join(", ")} : appli pas encore à jour, le retard s'affichera après sa mise à jour.</div>` : ""}
   <button class="btn l w" style="margin-top:8px" onclick="Gate.editPlan()">Modifier le planning</button></div>`;
 }
 function setPlan(code) {
  const p = tpromos().find(x => x.code === code); if (!p) return;
  const start = $("pls").value || dayKey(), dpl = +$("plr").value || 1, we = $("plw").checked;
  p.plan = { start, dpl, we, at: Date.now() }; savePromo(p); VIEW.editPlan = false;
  const send = () => hub.publish(ROOT + code + "/plan", JSON.stringify({ plan: p.plan, at: Date.now() }), { qos: 1, retain: true });
  ensure().then(h => { if (ready) send(); else h.once("connect", send); toast("📅 Planning envoyé à tes stagiaires"); }).catch(() => toast("Pas de connexion : réessaie"));
  drawPromo();
 }
 function nudge(code) {
  const p = tpromos().find(x => x.code === code); if (!p) return;
  const late = trainees(p).filter(s => s.late > 0); if (!late.length) { toast("Personne n'est en retard"); return; }
  const msg = "tu as des leçons en retard sur ton planning, rattrape-les dès aujourd'hui.";
  const send = () => hub.publish(ROOT + code + "/nudge", JSON.stringify({ pids: late.map(s => s.pid), msg, at: Date.now() }), { qos: 1, retain: true });
  ensure().then(h => { if (ready) send(); else h.once("connect", send); }).catch(() => {});
  out(`📚 Rappel CREDERE · ${p.title}\n\n${late.map(s => "⏰ " + s.name + " : " + s.late + " leçon" + (s.late > 1 ? "s" : "") + " en retard").join("\n")}\n\nOuvrez CREDERE aujourd'hui pour rattraper votre planning.`, "Rappel CREDERE", "Rappel copié");
  toast("🔔 Rappel envoyé dans l'appli de " + late.length + " stagiaire(s)");
 }
 function tInfo(code, pid) {
  const s = (TP[code] || {})[pid]; if (!s) return;
  const d = x => x ? new Date(x).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "2-digit" }) : "";
  const tests = (s.tests || []).filter(x => x.k !== "gate");
  sheet(`<h3>👤 ${esc(s.name)}</h3><div class="pl"><span>🎯 Niveau</span><b>${esc(s.lv && s.lv.l ? s.lv.l + (s.lv.sc != null ? " · " + fmt(s.lv.sc, 1) + "/20" : "") : "pas encore évalué")}</b></div>
   ${s.late != null ? `<div class="pl"><span>📅 Planning</span><b>${s.late ? "⏰ " + s.late + " leçon(s) en retard" : "✅ à jour"}</b></div>` : ""}
   <h4 style="margin:12px 0 4px">📝 Ses tests</h4>${tests.length ? tests.map(x => `<div class="pl"><span>${esc(x.t)}<br><small class="mu">${d(x.d)}</small></span><b class="${x.sc >= 14 ? "ok" : x.sc >= 10 ? "gold" : "ko"}">${fmt(x.sc, 1)}/20</b></div>`).join("") : `<div class="mu" style="font-size:13px">${s.tests ? "Aucun test pour l'instant." : "Son appli n'est pas encore à jour : ses notes s'afficheront dès qu'il ouvrira CREDERE."}</div>`}
   <button class="btn l w" style="margin-top:10px" onclick="unsheet()">Fermer</button>`);
 }
 /* emojis animés */
 function burst(list, n) {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const N = n || 14, W = innerWidth, H = innerHeight;
  for (let i = 0; i < N; i++) {
   const e = document.createElement("span"); e.className = "emo-burst"; e.textContent = list[i % list.length];
   e.style.left = (W / 2 - 15) + "px"; e.style.top = (H * 0.6) + "px";
   e.style.setProperty("--dx", Math.round((Math.random() - 0.5) * W * 0.9) + "px");
   e.style.setProperty("--dy", Math.round(-H * (0.25 + Math.random() * 0.45)) + "px");
   e.style.setProperty("--r", Math.round((Math.random() - 0.5) * 120) + "deg");
   e.style.animationDelay = (i * 25) + "ms";
   document.body.appendChild(e); setTimeout(() => e.remove(), 1900);
  }
 }

 /* ---------- boutons Retour et Avancer ---------- */
 let H = [], HI = -1, REPLAY = false;
 const same = (a, b) => a && b && a.f === b.f && JSON.stringify(a.a) === JSON.stringify(b.a);
 function call(e) { REPLAY = true; try { const parts = e.f.split("."), fn = parts.length > 1 ? Gate[parts[1]] : window[e.f]; fn.apply(null, e.a); } finally { REPLAY = false; } }
 function push(f, a) {
  if (REPLAY) return; if ((f === "openModule" || f === "openLesson") && !unlocked(a[0])) return; const e = { f, a: [...a] };
  if (same(H[HI], e)) return;
  H = H.slice(0, HI + 1); H.push(e); if (H.length > 60) H.shift(); HI = H.length - 1; navState();
 }
 function inQuiz() { return CUR === "test" && document.querySelector("#s-test #opts") && QZ; }
 function leaveQuiz() { if (!inQuiz()) return true; if (!confirm("Quitter ce test ? Pour un test de fin de module, la tentative sera comptée.")) return false; clearInterval(QZ.tm); return true; }
 function back() {
  if ($("sheet").classList.contains("on")) { unsheet(); return; }
  if (!leaveQuiz()) return;
  if (HI > 0) { HI--; call(H[HI]); } else { HI = -1; H = []; show("home"); }
  navState();
 }
 function nextOf(e) {
  if (!e) return null;
  if (e.f === "openLesson") { const [m, i] = e.a, n = mod(m).lessons.length; if (i < n - 1) return { f: "openLesson", a: [m, i + 1] }; if (!admin()) return { f: "startModuleTest", a: [m] }; const k = idx(m); return C.mods[k + 1] ? { f: "openModule", a: [C.mods[k + 1].id] } : null; }
  if (e.f === "openModule") { const m = e.a[0], L = mod(m).lessons, i = L.findIndex((_, j) => !P.read[m + ":" + j]); return { f: "openLesson", a: [m, i < 0 ? 0 : i] }; }
  return null;
 }
 function fwd() {
  if (!leaveQuiz()) return;
  if (HI < H.length - 1) { HI++; call(H[HI]); navState(); return; }
  const n = nextOf(H[HI]); if (!n) return;
  if (n.f === "startModuleTest") { startModuleTest(n.a[0]); return; }
  window[n.f].apply(null, n.a); navState();
 }
 function navState() { const b = $("hb"), f = $("hf"); if (!b) return; b.disabled = HI <= 0 && CUR === "home" && !$("sheet").classList.contains("on"); f.disabled = !(HI < H.length - 1 || nextOf(H[HI])); }
 function navHist() {
  const bar = document.createElement("div"); bar.className = "hist";
  bar.innerHTML = `<button id="hb" aria-label="Retour">‹ Retour</button><button id="hf" aria-label="Avancer">Avancer ›</button>`;
  document.body.appendChild(bar); $("hb").onclick = back; $("hf").onclick = fwd;
  ["show", "openModule", "openLesson", "openCase", "openEx", "anaTool", "tool", "openCheck", "openTpl", "startCards"].forEach(f => {
   const o = window[f]; if (typeof o !== "function") return;
   window[f] = function () { push(f, arguments); const r = o.apply(this, arguments); navState(); return r; };
  });
  const op = Gate.openPromo; Gate.openPromo = function (c) { push("Gate.openPromo", [c]); op(c); navState(); };
  push("show", [CUR]);
 }

 /* ---------- installer l'appli ---------- */
 let DEFER = null;
 window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); DEFER = e; if (CUR === "home" && C) R.home(); });
 window.addEventListener("appinstalled", () => { DEFER = null; LS.set("installed", true); toast("CREDERE est installée sur ton téléphone"); if (CUR === "home") R.home(); });
 const UA = navigator.userAgent || "", isAndroid = /android/i.test(UA), isIOS = /iphone|ipad|ipod/i.test(UA) || (/macintosh/i.test(UA) && navigator.maxTouchPoints > 1);
 const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)/i.test(UA);
 const standalone = () => (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
 const canInstall = () => !standalone() && !LS.get("installed", false);
 function installCard() {
  if (!canInstall()) return "";
  return `<div class="card inst"><div class="row" style="align-items:center"><img src="icon-192.png" alt="" style="width:46px;height:46px;border-radius:12px;flex:none"><div><b>Installer l'application</b><div class="mu" style="font-size:13px">CREDERE sur l'écran d'accueil du téléphone, comme une vraie appli.</div></div></div>
   <div class="sh"><button class="btn g" onclick="Gate.install('android')">🤖 Installer sur Android</button><button class="btn" onclick="Gate.install('ios')"> Installer sur iPhone</button></div></div>`;
 }
 function shareCard() {
  const t = tpromos(), p = admin() && t.length ? t[0] : null;
  const link = p ? APP() + "?promo=" + p.code : APP();
  const text = p ? `Rejoins la promotion CREDERE « ${p.title} » : code ${p.code}. Ouvre ce lien sur ton téléphone : ${link}` : `Découvre CREDERE, l'appli de formation au métier de chargé d'affaires : ${link}`;
  return `<div class="card"><b>${p ? "Inviter mes stagiaires" : "Partager CREDERE"}</b><div class="mu" style="font-size:13px">${p ? "Promotion " + esc(p.title) + " · code " + p.code : "Envoie l'appli à un collègue ou fais scanner le code QR."}</div>
   <div class="sh"><button class="btn l" onclick="Gate.native(this)" data-t="${esc(text)}" data-n="CREDERE">📤 Partager</button><button class="btn l" onclick="Gate.qrSheet(this)" data-l="${esc(link)}" data-n="${esc(p ? p.title : "CREDERE")}">🔳 Code QR</button></div></div>`;
 }
 function qrSheet(b) {
  const link = b.dataset.l;
  sheet(`<h3>🔳 ${esc(b.dataset.n)}</h3><div class="qr" id="qs"></div><div class="mu" style="text-align:center;font-size:12.5px;margin:6px 0">Scanne avec l'appareil photo du téléphone</div><div class="mu" style="font-size:11.5px;word-break:break-all;text-align:center">${esc(link)}</div><button class="btn l w" style="margin-top:10px" onclick="unsheet()">Fermer</button>`);
  drawQR("qs", link);
 }
 async function install(os) {
  if (os === "ios") { installHelp("ios"); return; }
  if (DEFER) {
   const e = DEFER; DEFER = null;
   try { e.prompt(); const r = await e.userChoice; if (r && r.outcome === "accepted") { LS.set("installed", true); toast("Installation en cours"); } else toast("Installation annulée"); } catch (x) { installHelp(); }
   if (CUR === "home") R.home(); return;
  }
  installHelp(os || (isIOS ? "ios" : "android"));
 }
 function installHelp(os) {
  let h;
  if (os === "ios") h = `${isAndroid ? `<div class="warnbox">Ce téléphone est un Android : utilise plutôt « Installer sur Android ».</div>` : ""}<ol><li>Ouvre ce lien dans <b>Safari</b>${inApp ? " (si tu l'as reçu par WhatsApp, touche le lien longuement puis « Ouvrir dans Safari »)" : ""}.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Fais défiler et choisis <b>Sur l'écran d'accueil</b>.</li><li>Touche <b>Ajouter</b> en haut à droite.</li></ol>`;
  else h = `${isIOS ? `<div class="warnbox">Ce téléphone est un iPhone : utilise plutôt « Installer sur iPhone ».</div>` : ""}${inApp ? `<div class="warnbox">Tu as ouvert le lien depuis une autre appli (WhatsApp, Facebook…). Touche d'abord <b>⋮</b> puis <b>Ouvrir dans Chrome</b>.</div>` : ""}
   <p><b>Avec Chrome</b></p><ol><li>Touche <b>⋮</b> en haut à droite.</li><li>Choisis <b>Installer l'application</b> (ou <b>Ajouter à l'écran d'accueil</b>).</li><li>Confirme avec <b>Installer</b>.</li></ol>
   <p><b>Avec Samsung Internet</b></p><ol><li>Touche <b>≡</b> en bas à droite.</li><li>Choisis <b>Ajouter la page à</b>, puis <b>Écran d'accueil</b>.</li></ol>`;
  sheet(`<h3>📲 Installer CREDERE</h3>${h}<p class="mu" style="font-size:13px">L'icône CREDERE apparaît ensuite avec tes autres applis. Ta progression reste la même.</p><button class="btn w" onclick="unsheet()">D'accord</button>`);
 }

 /* ---------- branchements dans l'appli ---------- */
 function hook() {
  { let ch = 0; C.mods.forEach(m => { if (complete(m.id) && !P.done[m.id]) { P.done[m.id] = dayKey(); ch = 1; } }); if (ch) save(); }
  if (!P.gateInit) { C.mods.forEach(m => { if ((P.best[m.id] || 0) >= PASS) P.gate[m.id] = { ok: true, sc: P.best[m.id], d: dayKey(), old: 1 }; if (complete(m.id)) P.done[m.id] = P.done[m.id] || dayKey(); }); P.gateInit = 1; save(); }
  if (C.lordv && P.lordv !== C.lordv) {
   if (Object.keys(P.read).length) Object.keys(C.lord || {}).forEach(mid => { const o = C.lord[mid], old = {}; o.forEach((_, k) => { old[k] = P.read[mid + ":" + k]; delete P.read[mid + ":" + k]; }); o.forEach((ok, k) => { if (old[ok]) P.read[mid + ":" + k] = old[ok]; }); });
   P.lordv = C.lordv; save();
  }
  tpromos().forEach(t => { TP[t.code] = LS.get("tp_" + t.code, {}); });
  const abandon = () => { let ch = 0; Object.keys(P.gate).forEach(k => { const g = P.gate[k]; if (g.run) { delete g.run; g.sub = 1; g.ab = 1; ch = 1; } }); if (ch) { save(); pushStatus(); } };
  abandon();
  const _rt = R.test; R.test = () => { if (admin()) { drawAdmin(); return; } abandon(); _rt(); };
  const _om = window.openModule;
  window.openModule = function (id) {
   if (!unlocked(id)) { lockedSheet(id); return; }
   _om(id);
   const b = [...document.querySelectorAll("#s-learn .btn.g")].pop();
   if (b) {
    const m = mod(id), g = GO[id], gs = gstate(id), ready = g && !P.tries[g.id] && complete(id);
    const st = gs === "ok" ? `✅ Validé · ${fmt(P.gate[id].sc, 1)}/20` : gs === "sub" ? (P.gate[id].rem ? "📨 Rattrapage rendu · en attente de ta note" : "📨 Copie rendue · en attente de ta note") : ready ? "🔔 Test lancé : commencer" : gs === "ko" ? `❌ ${fmt(P.gate[id].sc, 1)}/20 · formation de rattrapage` : complete(id) ? "🎓 Cours terminé · test lancé par le formateur" : `Test de fin de module · ${nread(id)}/${m.lessons.length} leçons`;
    if (admin()) b.remove(); else { b.textContent = st; b.onclick = () => gs === "ko" && !ready ? remed(id) : testEntry(id); b.removeAttribute("onclick"); }
   }
  };
  const _ol = window.openLesson;
  window.openLesson = function (id, i, d) {
   if (!unlocked(id)) { lockedSheet(id); return; }
   _ol(id, i, d);
   const Ls = mod(id).lessons[i], lc = $("lsn");
   if (Ls && Ls.d && lc) { const dc = document.createElement("div"); dc.className = "card lesson deep"; dc.id = "ldp"; dc.innerHTML = `<h3>📖 Pour bien comprendre</h3>${Ls.d}`; lc.parentNode.insertBefore(dc, lc.nextSibling); if (typeof linkTerms === "function") linkTerms(dc); }
   const pl = myPlan();
   if (Ls && lc && pl && !admin()) { const k = gk(id, i), du = dueOf(pl, k), t = dayKey(), rd = P.read[id + ":" + i]; const b = document.createElement("div"); b.className = rd ? "note" : du < t ? "warnbox" : "note"; b.id = "ldue"; b.style.margin = "0 0 10px"; b.textContent = rd ? "✅ Leçon faite" : du < t ? "⏰ En retard : à finir avant le " + dfr(du) : du === t ? "📅 À finir aujourd'hui" : "📅 À finir avant le " + dfr(du); lc.parentNode.insertBefore(b, lc); }
   if (Ls && Ls.pre && lc) { const b = document.createElement("div"); b.className = "card pre"; b.innerHTML = `<b>📌 Mots utiles pour cette leçon</b><div class="mu" style="font-size:12.5px;margin-bottom:4px">Ils seront détaillés plus loin dans le parcours.</div>${Ls.pre.map(g => `<div style="font-size:13.5px;margin-top:5px"><b>${esc(g[0])}</b> : ${esc(g[1])}</div>`).join("")}`; lc.parentNode.insertBefore(b, lc); }
   document.querySelectorAll("#lc .opt").forEach(b => b.addEventListener("click", () => { afterRead(id); setTimeout(() => { if (b.classList.contains("ok")) burst(["✅", "✨", "👏", "💡"], 7); }, 60); }));
  };
  const _st = window.showTerm;
  window.showTerm = function (t) { _st(t); const f = C.fiches && C.fiches[t]; if (f && $("sheet").classList.contains("on")) { const b = document.createElement("div"); b.className = "fiche"; b.innerHTML = `<h4 style="margin:12px 0 4px;color:var(--nv)">La fiche complète</h4><div style="font-size:14px;line-height:1.55;max-height:46vh;overflow-y:auto">${f}</div>`; const h = $("sheetc").querySelector("h1"); h.parentNode.insertBefore(b, h.nextSibling.nextSibling); } };
  window.startModuleTest = id => { if (admin()) { toast("Mode formateur : les cours sont en consultation. Les tests se lancent depuis Stagiaires."); return; } testEntry(id); };
  window.daily = function () { const z = LZ.filter(x => unlocked(x.m)), d = Math.floor(Date.now() / 864e5); return z[(d * 7) % z.length] || LZ[0]; };
  const _sq = window.startQuiz; window.startQuiz = function (o) { if (QZ) clearInterval(QZ.tm); return _sq(o); };
  const _eq = window.endQuiz;
  window.endQuiz = function () {
   if (QZ && QZ.kind === "gate") { clearInterval(QZ.tm); submit(); return; }
   const lvq = QZ && QZ.level ? QZ.ans.slice() : null, all = QZ ? QZ.ans.slice() : [];
   _eq();
   if (!lvq && all.length && all.filter(x => x.ok).length / all.length >= 0.7) burst(["🔥", "💯", "🎉", "✨", "🏅"]);
   if (lvq && lvq.length) {
    const ok = lvq.filter(x => x.ok).length;
    P.lvr = { l: P.level, sc: Math.round(ok / lvq.length * 200) / 10, ok, n: lvq.length, r: levelFrom(lvq).r.map(x => Math.round(x * 100) / 100), at: Date.now() };
    save(); pushStatus(); burst(["🎯", "🎉", "✨", "🏆", "🚀"]);
    const p = promo(), box = document.createElement("div");
    box.className = "note"; box.id = "lvsent"; box.style.marginTop = "10px";
    if (!p) box.textContent = "Ton formateur ne voit pas encore ton niveau : rejoins ta promotion avec son code (Accueil, « Ma promotion »).";
    else box.textContent = ready ? "✅ Ton niveau a été envoyé à ton formateur." : "Ton niveau partira vers ton formateur dès que tu seras connecté à internet.";
    const h = $("s-test").querySelector(".card.hero") || $("s-test").querySelector("h1"); if (h) h.after(box);
   }
  };
  const _an = window.answer; window.answer = function (j) { if (QZ && QZ.kind === "gate") return gAnswer(j); return _an(j); };
  const _lr = R.learn;
  R.learn = () => {
   _lr();
   if (LTAB !== "mods" || CUR !== "learn") return;
   const lis = document.querySelectorAll("#s-learn .card .li");
   C.mods.forEach((m, k) => {
    const li = lis[k]; if (!li) return;
    const tx = li.querySelector(".tx span");
    if (!unlocked(m.id)) { li.style.opacity = ".55"; li.querySelector(".ic").textContent = "🔒"; li.onclick = () => lockedSheet(m.id); li.removeAttribute("onclick"); if (tx) tx.textContent = "Fermé · valide d'abord le module précédent"; }
    else if (passed(m.id)) { if (tx) tx.textContent = "Validé · " + fmt(P.gate[m.id].sc, 1) + "/20"; }
    else if (gstate(m.id) === "ko" && tx) tx.textContent = "Formation de rattrapage à suivre";
    else if (gstate(m.id) === "sub" && tx) tx.textContent = "Copie rendue · en attente de ta note";
    else if (complete(m.id) && tx) tx.textContent = "Cours terminé · en attente du test";
   });
   const h = document.querySelector("#s-learn .mu"); if (h) h.textContent = admin() ? "Mode formateur : consultation des cours, tous les modules sont ouverts." : "Les modules s'ouvrent dans l'ordre : chacun se valide par un test lancé par ton formateur, avec au moins 14/20.";
  };
  const _home = R.home;
  R.home = () => {
   if (admin()) { adminHome(); const d = document.createElement("div"); d.innerHTML = shareCard() + installCard(); const h = $("s-home").querySelector("h2"); $("s-home").insertBefore(d, h); return; }
   _home();
   const box = document.createElement("div");
   const p = promo(), cm = curMod();
   if (!p) {
    box.innerHTML = `<div class="card hero"><div class="k">◆ MA PROMOTION</div><div class="big">Rejoins ta promotion</div><p>Avec le code de ton formateur, il suit ton avancement et lance tes tests de fin de module.</p><button class="btn g w" style="margin-top:10px" onclick="Gate.joinSheet()">Saisir le code</button></div>`;
   } else {
    const g = GO[cm.id], ready = complete(cm.id) && g && !P.tries[g.id] && !passed(cm.id);
    box.innerHTML = `<div class="card ${ready ? "hero" : ""}"><div class="k" style="font:700 11px system-ui;letter-spacing:.08em;opacity:.8">◆ MON PARCOURS · PROMOTION ${esc(p.code)}</div>${cnxHtml(ready ? "color:#fff" : "")}<h3 style="margin-top:6px">${cm.ic} ${esc(cm.t)}</h3>
     <div class="mu" style="${ready ? "color:#fff" : ""}">${passed(cm.id) ? "Parcours terminé." : ready ? "Ton formateur a lancé le test." : gstate(cm.id) === "sub" ? "Copie rendue : ton formateur t'enverra ta note et la correction." : gstate(cm.id) === "ko" ? `Note reçue : ${fmt(P.gate[cm.id].sc, 1)}/20. Ta formation de rattrapage t'attend, puis un test que tu passes seul.` : complete(cm.id) ? "Cours terminé : ton formateur lancera le test quand toute la promotion aura fini." : nread(cm.id) + "/" + cm.lessons.length + " leçons lues et vérifiées."}</div>${planBox()}
     <button class="btn ${ready ? "g" : ""} w" style="margin-top:10px" onclick="${ready ? `Gate.start('${cm.id}')` : gstate(cm.id) === "ko" ? `Gate.remed('${cm.id}')` : `openModule('${cm.id}')`}">${ready ? "Commencer le test" : gstate(cm.id) === "ko" ? "Ma formation de rattrapage" : "Continuer le cours"}</button></div>`;
   }
   const s = $("s-home"), first = s.querySelector(".card");
   if (first) s.insertBefore(box, first.nextSibling); else s.appendChild(box);
   const d = document.createElement("div"); d.innerHTML = installCard() + shareCard(); s.insertBefore(d, box);
  };
  const _me = R.me;
  R.me = () => {
   _me();
   const c = document.createElement("div");
   c.innerHTML = admin() ? `<div class="card"><h3>Espace formateur</h3><div class="mu" style="font-size:13.5px">Activé sur ce téléphone.</div><button class="btn w" style="margin-top:10px" onclick="show('test')">Ouvrir</button></div>`
    : `<div class="card"><h3>Ma promotion</h3>${promo() ? `<div class="pl"><span>Code</span><b>${esc(promo().code)}</b></div><div class="pl"><span>Nom affiché</span><b>${esc(promo().name)}</b></div>` : '<div class="mu" style="font-size:13.5px">Pas encore rejointe.</div>'}<button class="btn l w" style="margin-top:8px" onclick="Gate.joinSheet(${promo() ? `'${promo().code}'` : ""})">${promo() ? "Changer de promotion" : "Rejoindre ma promotion"}</button></div>
     <details class="card"><summary><b>Espace formateur</b></summary><div class="mu" style="font-size:13px;margin-top:6px">Réservé au formateur : saisis ta clé pour l'activer sur ce téléphone.</div><input class="f" id="akey" placeholder="CRD-XXXX-XXXX" style="text-transform:uppercase;margin-top:8px"><button class="btn w" style="margin-top:8px" onclick="Gate.activate()">Activer</button></details>`;
   if (!standalone()) c.innerHTML += `<div class="card"><h3>Application</h3><div class="mu" style="font-size:13.5px">Installe CREDERE sur l'écran d'accueil de ton téléphone.</div><div class="sh"><button class="btn l" onclick="Gate.install('android')">🤖 Android</button><button class="btn l" onclick="Gate.install('ios')"> iPhone</button></div></div>`;
   const h2 = [...document.querySelectorAll("#s-me h2")][0];
   $("s-me").insertBefore(c, h2 || null);
  };
  const u = new URLSearchParams(location.search);
  if (u.get("promo") && !admin()) setTimeout(() => joinSheet(u.get("promo").toUpperCase()), 1800);
  adminNav(); connectFor(); setTimeout(navHist, 0);
  setTimeout(() => { dailyRemind(); pushStatus(); }, 5000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { dailyRemind(); if (admin()) refresh(); else pushStatus(); } });
  setInterval(() => { if (document.visibilityState !== "visible") return; if (admin()) refresh(); else pushStatus(); }, admin() ? 60000 : 120000);
  const wave = () => { const h = document.querySelector("#s-home h1"); if (h && /^Bonjour/.test(h.textContent) && !h.querySelector(".wave")) h.insertAdjacentHTML("beforeend", ' <span class="wave">👋</span>'); };
  const _rh = R.home; R.home = function () { const r = _rh.apply(this, arguments); wave(); return r; };
  const _sh = window.show; window.show = function (s) { _sh.apply(this, arguments); if (s === "home") wave(); };
  if (CUR === "home") R.home(); else if (CUR === "test" && admin() && !document.querySelector("#s-test #opts")) drawAdmin();
 }
 const w = setInterval(() => { if (C && QB.length) { clearInterval(w); hook(); } }, 60);

 return { start, testEntry, useRescue, joinSheet, join, activate, deactivate, admin: drawAdmin, createPromo, openPromo, focus: mid => { VIEW.mid = mid; drawPromo(); }, launch, results, share, manage, toggleOut, askNotif, native, copy, myCopy, tCopy, sendCopies, remed, remSeen, remTest, install, qrSheet, refresh, setPlan, nudge, ics, tInfo, burst, editPlan: () => { VIEW.editPlan = true; drawPromo(); }, _late: () => lateList(), _due: dueOf, _plan: () => myPlan(), _lv: () => lvInfo(), _inst: () => ({ DEFER: !!DEFER, android: isAndroid, can: canInstall() }),
  back, fwd, _h: () => ({ H, HI }), _s: () => ({ GO, TP, ready, admin: admin(), promo: promo() }), _rescue: rescue, _unlocked: unlocked, _push: pushStatus };
})();
