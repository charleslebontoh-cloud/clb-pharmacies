/* CREDERE · Arène : compétition chronométrée en temps réel.
   Le formateur crée une salle, donne le départ et récupère les résultats.
   Transport : MQTT sur WebSocket (serveurs publics, sans compte). Aucune donnée bancaire ne transite :
   seulement les prénoms, les questions de cours et les réponses. */
"use strict";
const Arena = (() => {
 const BROKERS = window.CREDERE_BROKERS || ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
 const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ";
 let cli = null, base = "", role = null, S = null, T = null, tick = null;
 const el = () => $("s-arena");
 const pub = (topic, obj) => { if (cli) cli.publish(base + topic, JSON.stringify(obj)); };
 const rid = () => Math.random().toString(36).slice(2, 10);

 function loadLib() {
  return new Promise((res, rej) => {
   if (window.mqtt) return res();
   const s = document.createElement("script"); s.src = "lib/mqtt.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
 }
 async function connect(bi) {
  await loadLib();
  return new Promise((res, rej) => {
   const c = mqtt.connect(BROKERS[bi], { clientId: "cre_" + rid(), keepalive: 30, clean: true, reconnectPeriod: 2000, connectTimeout: 8000, timerVariant: "native" });
   let done = false;
   c.on("connect", () => { if (!done) { done = true; res(c); } });
   setTimeout(() => { if (!done) { done = true; try { c.end(true); } catch (e) {} rej(new Error("timeout")); } }, 9000);
  });
 }
 function stop() { clearInterval(tick); tick = null; if (cli) { try { cli.end(true); } catch (e) {} } cli = null; window.ARENA_BUSY = false; }

 /* ================= ÉCRAN D'ENTRÉE ================= */
 function home() {
  if (cli && role) { role === "sup" ? supDraw() : trDraw(); return; }
  const snap = LS.get("sup", null), canResume = snap && snap.phase !== "end" && Date.now() - snap.at < 3 * 3600e3;
  const hist = LS.get("arenas", []);
  el().innerHTML = `<h1 class="t">L'Arène</h1><div class="mu" style="margin:0 4px">Une compétition chronométrée : le formateur donne le départ, chacun répond sur son téléphone, le plus juste et le plus rapide gagne.</div>
  <div class="card hero" style="margin-top:12px"><div class="k">◆ STAGIAIRE</div><div class="big">Rejoindre une compétition</div>
   <label class="lb" style="color:#fff">Code donné par le formateur</label><input class="f" id="ac" maxlength="5" placeholder="Ex. KQMT1" style="text-transform:uppercase;font-weight:800;letter-spacing:.2em">
   <label class="lb" style="color:#fff">Ton prénom</label><input class="f" id="an" maxlength="30" value="${esc(P.name)}">
   <button class="btn g w" style="margin-top:12px" onclick="Arena.join()">Rejoindre</button></div>
  <div class="card"><h3>Espace formateur</h3><div class="mu" style="font-size:13.5px">Crée une salle, partage le code, lance les questions et récupère le classement et le bilan de chacun.</div>
   ${S_FORM()}
   <button class="btn w" style="margin-top:12px" onclick="Arena.create()">Créer la salle</button>
   ${canResume ? `<button class="btn l w" style="margin-top:8px" onclick="Arena.resume()">Reprendre la salle ${esc(snap.code)} en cours</button>` : ""}</div>
  ${hist.length ? `<h2>Mes dernières compétitions</h2><div class="card">${hist.slice(0, 6).map((h, i) => `<div class="li" onclick="Arena.past(${i})"><div class="ic">🏆</div><div class="tx"><b>${esc(h.title)}</b><span>${new Date(h.at).toLocaleString("fr-FR")} · ${h.rows.length} participant(s)</span></div></div>`).join("")}</div>` : ""}
  <div class="note">Fonctionne avec une connexion internet sur chaque téléphone. Les échanges passent par un serveur public de messagerie (sans compte) : n'y mets que des prénoms, jamais de données de clients.</div>`;
 }
 function S_FORM() {
  const mods = C.mods.map(m => `<option value="m:${m.id}">${esc(m.t)}</option>`).join("");
  return `<label class="lb">Titre de la séance</label><input class="f" id="st" value="Séance du ${new Date().toLocaleDateString("fr-FR")}">
  <label class="lb">Questions</label><select class="f" id="ss"><option value="all">Tous les modules</option><option value="l:1">Niveau Débutant</option><option value="l:2">Niveau Intermédiaire</option><option value="l:3">Niveau Confirmé</option><option value="l:4">Niveau Expert</option>${mods}</select>
  <div class="row"><div><label class="lb">Nombre</label><select class="f" id="sn"><option>5</option><option selected>10</option><option>15</option><option>20</option><option>30</option></select></div>
  <div><label class="lb">Temps par question</label><select class="f" id="sd"><option value="15">15 s</option><option value="20" selected>20 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60">60 s</option></select></div></div>`;
 }

 /* ================= FORMATEUR ================= */
 function pickQs(src, n) {
  let pool = QB;
  if (src.startsWith("m:")) pool = QB.filter(q => q.m === src.slice(2));
  else if (src.startsWith("l:")) pool = QB.filter(q => q.n === +src.slice(2));
  return shuffle(pool).slice(0, n).map(q => { const ord = shuffle(q.o.map((_, j) => j)); return { id: q.id, m: q.m, q: q.q, o: ord.map(j => q.o[j]), a: ord.indexOf(q.a), e: q.e }; });
 }
 async function create() {
  const src = $("ss").value, n = +$("sn").value, dur = +$("sd").value, title = $("st").value.trim() || "Séance";
  el().innerHTML = `<div class="card">Création de la salle…</div>`;
  let bi = 0;
  try { cli = await connect(0); } catch (e) { try { cli = await connect(1); bi = 1; } catch (e2) { el().innerHTML = `<div class="card">Impossible de joindre le serveur de compétition. Vérifie la connexion internet et réessaie.</div><button class="btn l w" onclick="Arena.home()">Retour</button>`; return; } }
  let code = ""; for (let i = 0; i < 4; i++) code += ALPHA[Math.floor(Math.random() * ALPHA.length)]; code += (bi + 1);
  S = { code, bi, title, src, dur, qs: pickQs(src, n), i: -1, phase: "lobby", players: {}, auto: false, at: Date.now() };
  startSup();
 }
 function resume() { const s = LS.get("sup", null); if (!s) return; S = s; connect(S.bi).then(c => { cli = c; if (S.phase === "q") S.phase = "rev"; startSup(); }).catch(() => toast("Connexion impossible")); }
 function startSup() {
  role = "sup"; base = "credere/v1/" + S.code + "/"; window.ARENA_BUSY = true;
  cli.subscribe(base + "up");
  cli.on("message", (tp, msg) => { let d; try { d = JSON.parse(msg.toString()); } catch (e) { return; } supMsg(d); });
  cli.on("connect", () => cli.subscribe(base + "up"));
  persist(); supDraw();
 }
 const persist = () => { S.at = Date.now(); LS.set("sup", S); };
 const plist = () => Object.entries(S.players).map(([pid, p]) => Object.assign({ pid }, p));
 const ranking = () => plist().sort((a, b) => b.score - a.score || a.tms - b.tms);
 function supMsg(d) {
  if (d.t === "join" && d.pid) {
   let p = S.players[d.pid];
   if (!p) {
    let name = String(d.name || "Stagiaire").slice(0, 30), k = 2; const names = plist().map(x => x.name);
    while (names.includes(name)) name = String(d.name).slice(0, 26) + " " + k++;
    p = S.players[d.pid] = { name, score: 0, tms: 0, ans: {} };
   }
   pub("me/" + d.pid, { t: "ack", name: p.name, title: S.title, n: S.qs.length, phase: S.phase });
   if (S.phase === "q") sendQ(d.pid);
   pub("down", { t: "lobby", players: plist().map(x => x.name) });
   persist(); if (S.phase === "lobby" || S.phase === "rev") supDraw(); else supLive();
  }
  if (d.t === "ans" && S.phase === "q" && d.i === S.i) {
   const p = S.players[d.pid]; if (!p || p.ans[d.i]) return;
   const q = S.qs[S.i], durMs = S.dur * 1000, el2 = Date.now() - S.t0;
   if (el2 > durMs + 2500) return;
   const ms = Math.max(0, Math.min(durMs, +d.ms || el2)), ok = +d.c === q.a;
   const pts = ok ? Math.round(500 + 500 * (1 - ms / durMs)) : 0;
   p.ans[d.i] = { c: +d.c, ok, ms, pts }; p.score += pts; p.tms += ms;
   supLive();
   if (plist().every(x => x.ans[S.i])) reveal();
  }
 }
 function sendQ(pid) {
  const q = S.qs[S.i], left = Math.max(1, Math.round((S.dur * 1000 - (Date.now() - S.t0)) / 1000));
  const m = { t: "q", i: S.i, n: S.qs.length, id: q.id, m: q.m, q: q.q, o: q.o, dur: pid ? left : S.dur };
  pid ? pub("me/" + pid, m) : pub("down", m);
 }
 function go() { if (!plist().length && !confirm("Aucun stagiaire connecté. Lancer quand même ?")) return; next(); }
 function next() {
  clearInterval(tick);
  if (S.i >= S.qs.length - 1) return finish();
  S.i++; S.phase = "q"; S.t0 = Date.now(); persist(); sendQ();
  supLive();
  tick = setInterval(() => { const r = S.dur - Math.floor((Date.now() - S.t0) / 1000); const e = $("sqt"); if (e) { e.textContent = Math.max(r, 0); e.classList.toggle("low", r <= 5); } if (r <= 0) reveal(); }, 250);
 }
 function reveal() {
  if (S.phase !== "q") return; clearInterval(tick); S.phase = "rev";
  const q = S.qs[S.i], rk = ranking();
  pub("down", { t: "rev", i: S.i, a: q.a, e: q.e, top: rk.slice(0, 5).map(p => [p.name, p.score]) });
  rk.forEach((p, k) => pub("me/" + p.pid, { t: "me", i: S.i, score: p.score, rank: k + 1, of: rk.length, pts: (p.ans[S.i] || {}).pts || 0 }));
  persist(); supDraw();
  if (S.auto) tick = setTimeout(next, 6000);
 }
 function results() {
  return ranking().map((p, k) => {
   let ok = 0, per = {};
   S.qs.forEach((q, i) => { const a = p.ans[i]; const g = (per[q.m] = per[q.m] || [0, 0]); g[1]++; if (a && a.ok) { ok++; g[0]++; } });
   const weak = Object.entries(per).filter(([, v]) => v[0] / v[1] < 0.6).map(([m]) => m);
   const nAns = Object.keys(p.ans).length;
   return { pid: p.pid, rank: k + 1, name: p.name, score: p.score, ok, n: S.qs.length, sc: Math.round(ok / S.qs.length * 200) / 10, avg: nAns ? Math.round(p.tms / nAns / 100) / 10 : null, per, weak };
  });
 }
 function finish() {
  clearInterval(tick); S.phase = "end"; pub("down", { t: "end" });
  const rows = results(), h = LS.get("arenas", []);
  h.unshift({ at: Date.now(), title: S.title, code: S.code, n: S.qs.length, rows }); LS.set("arenas", h.slice(0, 20));
  persist(); supDraw();
 }
 function sendReports() {
  const rows = results();
  rows.forEach(r => pub("me/" + r.pid, { t: "rep", title: S.title, rank: r.rank, of: rows.length, score: r.score, ok: r.ok, n: r.n, sc: r.sc, per: r.per, weak: r.weak }));
  toast("Bilan envoyé à " + rows.length + " stagiaire(s)");
 }
 function txt(rows, title) {
  return `CREDERE · ${title}\n` + rows.map(r => `${r.rank}. ${r.name} : ${r.score} pts, ${r.ok}/${r.n} bonnes réponses (${String(r.sc).replace(".", ",")}/20)${r.weak.length ? ". À revoir : " + r.weak.map(m => mod(m).t).join(", ") : ""}`).join("\n");
 }
 function csv(rows, title) {
  const head = "Rang;Prénom;Points;Bonnes réponses;Questions;Note sur 20;Temps moyen (s);À revoir\n";
  const body = rows.map(r => [r.rank, r.name, r.score, r.ok, r.n, String(r.sc).replace(".", ","), r.avg == null ? "" : String(r.avg).replace(".", ","), r.weak.map(m => mod(m).t).join(" / ")].map(x => '"' + String(x).replace(/"/g, '""') + '"').join(";")).join("\n");
  const b = new Blob(["\ufeff" + head + body], { type: "text/csv;charset=utf-8" }), a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = "credere-" + title.replace(/[^\w-]+/g, "_") + ".csv"; a.click();
 }
 function share(rows, title) { const t = txt(rows, title); if (navigator.share) navigator.share({ title: "Résultats CREDERE", text: t }).catch(() => {}); else navigator.clipboard.writeText(t).then(() => toast("Résultats copiés")); }
 function resTable(rows) {
  return `<div class="card scroll"><table class="t"><tr><th>#</th><th>Prénom</th><th class="n">Points</th><th class="n">Note</th><th class="n">Tps moy.</th></tr>${rows.map(r => `<tr><td>${r.rank}</td><td>${esc(r.name)}${r.weak.length ? `<br><small class="mu">À revoir : ${r.weak.map(m => esc(mod(m).t)).join(", ")}</small>` : ""}</td><td class="n">${r.score}</td><td class="n">${String(r.sc).replace(".", ",")}/20</td><td class="n">${r.avg == null ? "–" : String(r.avg).replace(".", ",") + " s"}</td></tr>`).join("")}</table></div>`;
 }
 function supDraw() {
  const link = location.origin + location.pathname + "?arene=" + S.code, ps = plist();
  let h = `<div class="row" style="align-items:center;margin:8px 4px"><b style="flex:none">${esc(S.title)}</b><span class="badge gd" style="flex:none;margin-left:auto">Formateur</span></div>`;
  if (S.phase === "lobby") {
   h += `<div class="card"><div class="mu" style="text-align:center">Code de la salle</div><div class="code">${S.code}</div>
   <div class="row"><button class="btn l" onclick="Arena.shareLink()">Partager le lien</button><button class="btn l" onclick="navigator.clipboard.writeText('${S.code}').then(()=>toast('Code copié'))">Copier le code</button></div>
   <div class="mu" style="font-size:12.5px;margin-top:8px;word-break:break-all">${esc(link)}</div></div>
   <div class="card"><h3>${ps.length} stagiaire(s) connecté(s)</h3>${ps.map(p => `<div class="pl"><span>👤 ${esc(p.name)}</span></div>`).join("") || '<div class="mu">En attente des stagiaires…</div>'}</div>
   <div class="note">${S.qs.length} questions · ${S.dur} s par question. Points : 500 par bonne réponse, jusqu'à 500 de plus selon la rapidité.</div>
   <label style="display:flex;gap:8px;align-items:center;margin:12px 4px"><input type="checkbox" id="sauto" ${S.auto ? "checked" : ""} onchange="Arena.setAuto(this.checked)"> Enchaîner les questions automatiquement</label>
   <button class="btn g w" onclick="Arena.go()">GO · Lancer la compétition</button>
   <button class="btn l w" style="margin-top:8px" onclick="Arena.quit()">Fermer la salle</button>`;
  }
  if (S.phase === "rev") {
   const q = S.qs[S.i], nOk = ps.filter(p => p.ans[S.i] && p.ans[S.i].ok).length, dist = q.o.map((_, j) => ps.filter(p => p.ans[S.i] && p.ans[S.i].c === j).length);
   h += `<div class="card"><span class="badge">Question ${S.i + 1}/${S.qs.length}</span><h3 style="margin-top:8px;font-family:system-ui;font-size:16px">${esc(q.q)}</h3>
   ${q.o.map((o, j) => `<div class="opt ${j === q.a ? "ok" : ""}" style="display:flex;justify-content:space-between"><span>${esc(o)}</span><b>${dist[j]}</b></div>`).join("")}
   <div class="expl">${esc(q.e)}</div><div class="mu" style="margin-top:8px">${nOk}/${ps.length} bonne(s) réponse(s)</div></div>
   <h2>Classement</h2><div class="card">${ranking().slice(0, 10).map((p, k) => `<div class="pl"><span>${k + 1}. ${esc(p.name)}</span><b>${p.score}</b></div>`).join("") || '<div class="mu">Aucun participant.</div>'}</div>
   <button class="btn g w" onclick="Arena.next()">${S.i < S.qs.length - 1 ? "Question suivante" : "Terminer et voir les résultats"}</button>
   ${S.auto ? '<div class="mu" style="text-align:center;margin-top:6px">Enchaînement automatique dans quelques secondes…</div>' : ""}`;
  }
  if (S.phase === "end") {
   const rows = results();
   h += `<div class="card hero"><div class="k">◆ RÉSULTATS</div><div class="big">${rows[0] ? "🥇 " + esc(rows[0].name) : "Aucun participant"}</div><p>${rows.length} participant(s) · ${S.qs.length} questions</p></div>
   ${resTable(rows)}
   <button class="btn g w" onclick="Arena.sendReports()">Envoyer à chaque stagiaire son bilan et ses cours de rattrapage</button>
   <div class="row" style="margin-top:8px"><button class="btn l" onclick="Arena.shareRes()">Partager</button><button class="btn l" onclick="Arena.csvRes()">Fichier Excel (CSV)</button></div>
   <button class="btn l w" style="margin-top:8px" onclick="Arena.quit()">Fermer la salle</button>`;
  }
  el().innerHTML = h;
 }
 function supLive() {
  if (S.phase !== "q") return supDraw();
  const q = S.qs[S.i], ps = plist(), nA = ps.filter(p => p.ans[S.i]).length;
  el().innerHTML = `<div class="row" style="align-items:center;margin:8px 4px"><b style="flex:none">${esc(S.title)}</b><span class="badge gd" style="flex:none;margin-left:auto">Question ${S.i + 1}/${S.qs.length}</span></div>
  <div class="card"><div class="timer" id="sqt">${Math.max(0, S.dur - Math.floor((Date.now() - S.t0) / 1000))}</div><h3 style="font-family:system-ui;font-size:16px">${esc(q.q)}</h3>${q.o.map((o, j) => `<div class="opt">${String.fromCharCode(65 + j)}. ${esc(o)}</div>`).join("")}</div>
  <div class="card"><h3>${nA}/${ps.length} réponse(s) reçue(s)</h3><div class="ans-grid">${ps.map(p => `<span title="${esc(p.name)}" style="${p.ans[S.i] ? "background:#E2F3EC;color:var(--ok)" : ""}">${esc(p.name.slice(0, 2))}</span>`).join("")}</div></div>
  <button class="btn l w" onclick="Arena.reveal()">Arrêter le chrono et montrer la réponse</button>`;
 }

 /* ================= STAGIAIRE ================= */
 function joinFromLink(code) { home(); const c = $("ac"); if (c) c.value = code; if (P.name) join(); }
 async function join() {
  const code = ($("ac").value || "").trim().toUpperCase(), name = ($("an").value || "").trim();
  if (!/^[A-Z]{4}[12]$/.test(code)) { toast("Code incorrect : 4 lettres et 1 chiffre"); return; }
  if (!name) { toast("Indique ton prénom"); return; }
  P.name = name.slice(0, 30); save();
  el().innerHTML = `<div class="card">Connexion à la salle ${code}…</div>`;
  try { cli = await connect(+code[4] - 1); } catch (e) { el().innerHTML = `<div class="card">Impossible de joindre la salle. Vérifie ta connexion internet et le code.</div><button class="btn l w" onclick="Arena.home()">Retour</button>`; return; }
  role = "tr"; base = "credere/v1/" + code + "/"; window.ARENA_BUSY = true;
  const pid = LS.get("pid-" + code, null) || rid(); LS.set("pid-" + code, pid);
  T = { code, pid, name: P.name, joined: false, players: [], q: null, my: null, log: [], score: 0, rank: null, of: null, phase: "wait", rep: null, last: null };
  const sub = () => { cli.subscribe(base + "down"); cli.subscribe(base + "me/" + pid); };
  sub(); cli.on("connect", () => { sub(); if (T.joined) pub("up", { t: "join", pid, name: T.name }); });
  cli.on("message", (tp, msg) => { let d; try { d = JSON.parse(msg.toString()); } catch (e) { return; } trMsg(d); });
  let tries = 0; const hello = () => { if (T.joined || tries++ > 15) { if (!T.joined) { el().innerHTML = `<div class="card">La salle ${code} ne répond pas. Le formateur l'a peut-être fermée, ou le code est faux.</div><button class="btn l w" onclick="Arena.quit()">Retour</button>`; } return; } pub("up", { t: "join", pid, name: T.name }); setTimeout(hello, 2000); };
  hello(); trDraw();
 }
 function trMsg(d) {
  if (d.t === "ack") { T.joined = true; T.name = d.name; T.title = d.title; T.n = d.n; if (d.phase === "end") T.phase = "end"; trDraw(); }
  if (d.t === "lobby") { T.players = d.players || []; if (T.phase === "wait") trDraw(); }
  if (d.t === "q") {
   if (T.q && T.q.i === d.i) return;
   T.q = d; T.my = null; T.phase = "q"; T.recv = Date.now(); trDraw();
   clearInterval(tick); tick = setInterval(() => { const r = d.dur - Math.floor((Date.now() - T.recv) / 1000); const e = $("tqt"); if (e) { e.textContent = Math.max(r, 0); e.classList.toggle("low", r <= 5); } if (r <= 0) { clearInterval(tick); if (T.phase === "q") { T.phase = "sent"; trDraw(); } } }, 250);
  }
  if (d.t === "rev" && T.q && d.i === T.q.i) {
   clearInterval(tick); T.phase = "rev"; T.rev = d;
   if (!T.log.find(x => x.i === d.i)) T.log.push({ i: d.i, id: T.q.id, m: T.q.m, ok: T.my === d.a });
   trDraw();
  }
  if (d.t === "me") { T.score = d.score; T.rank = d.rank; T.of = d.of; T.pts = d.pts; if (T.phase === "rev") trDraw(); }
  if (d.t === "end") { clearInterval(tick); T.phase = "end"; trDraw(); }
  if (d.t === "rep") {
   T.rep = d; T.phase = "rep";
   if (!T.saved && T.log.length) { record("arene", "Arène · " + (d.title || ""), T.log.map(x => ({ id: x.id, m: x.m, ok: x.ok }))); T.saved = true; }
   trDraw();
  }
 }
 function trAnswer(j) {
  if (T.phase !== "q" || T.my != null) return;
  T.my = j; T.phase = "sent";
  pub("up", { t: "ans", pid: T.pid, i: T.q.i, c: j, ms: Date.now() - T.recv });
  trDraw();
 }
 function trDraw() {
  let h = `<div class="row" style="align-items:center;margin:8px 4px"><b style="flex:none">${esc(T.title || "Salle " + T.code)}</b><span class="badge" style="flex:none;margin-left:auto">${esc(T.name)}${T.score ? " · " + T.score + " pts" : ""}</span></div>`;
  if (T.phase === "wait") h += `<div class="card" style="text-align:center"><div style="font-size:42px">⏳</div><h3>${T.joined ? "Tu es inscrit, attends le GO du formateur" : "Connexion à la salle…"}</h3><div class="mu">${T.n ? T.n + " questions" : ""}</div></div>
   ${T.players.length ? `<div class="card"><h3>${T.players.length} participant(s)</h3>${T.players.map(n => `<span class="badge" style="display:inline-block;margin:3px">${esc(n)}</span>`).join("")}</div>` : ""}`;
  if (T.phase === "q" || T.phase === "sent") {
   const q = T.q;
   h += `<div class="bar"><i style="width:${q.i / q.n * 100}%"></i></div><div class="card" style="margin-top:10px"><div class="row" style="align-items:center"><span class="badge" style="flex:none">Question ${q.i + 1}/${q.n}</span><div class="timer" id="tqt" style="flex:none;margin-left:auto;font-size:24px">${q.dur}</div></div>
   <h3 style="margin-top:8px;font-family:system-ui;font-size:16.5px">${esc(q.q)}</h3>
   ${q.o.map((o, j) => `<button class="opt ${T.my === j ? "sel" : ""}" ${T.phase === "sent" ? "disabled" : ""} onclick="Arena.ans(${j})">${String.fromCharCode(65 + j)}. ${esc(o)}</button>`).join("")}
   ${T.phase === "sent" ? `<div class="note" style="margin-top:8px">${T.my != null ? "Réponse envoyée. Attends la correction." : "Temps écoulé."}</div>` : ""}</div>`;
  }
  if (T.phase === "rev") {
   const q = T.q, r = T.rev, ok = T.my === r.a;
   h += `<div class="card" style="text-align:center"><div style="font-size:42px">${ok ? "✅" : "❌"}</div><h3>${ok ? "Bonne réponse ! +" + (T.pts || 0) + " pts" : T.my == null ? "Pas de réponse" : "Raté"}</h3><div class="mu">${T.rank ? "Tu es " + T.rank + (T.rank === 1 ? "er" : "e") + " sur " + T.of : ""}</div></div>
   <div class="card"><b>Réponse : ${esc(q.o[r.a])}</b><div class="expl">${esc(r.e)}</div></div>
   ${r.top && r.top.length ? `<div class="card"><h3>Classement</h3>${r.top.map((p, k) => `<div class="pl"><span>${k + 1}. ${esc(p[0])}</span><b>${p[1]}</b></div>`).join("")}</div>` : ""}
   <div class="mu" style="text-align:center">Prochaine question au signal du formateur…</div>`;
  }
  if (T.phase === "end") h += `<div class="card" style="text-align:center"><div style="font-size:42px">🏁</div><h3>Compétition terminée</h3><div class="mu">${T.rank ? "Classement provisoire : " + T.rank + " sur " + T.of + " · " + T.score + " pts" : ""}</div><p class="mu">Ton formateur va t'envoyer ton bilan.</p></div>`;
  if (T.phase === "rep") {
   const r = T.rep, weak = (r.weak || []).map(mod).filter(Boolean);
   h += `<div class="card hero"><div class="k">◆ TON BILAN</div><div class="big">${r.rank}${r.rank === 1 ? "er" : "e"} sur ${r.of} · ${r.score} pts</div><p>${r.ok}/${r.n} bonnes réponses, soit ${String(r.sc).replace(".", ",")}/20</p></div>
   <h2>Détail par module</h2><div class="card">${Object.entries(r.per || {}).map(([m, v]) => `<div class="pl"><span>${mod(m) ? mod(m).ic + " " + esc(mod(m).t) : esc(m)}</span><b class="${v[0] / v[1] >= 0.6 ? "ok" : "ko"}">${v[0]}/${v[1]}</b></div>`).join("")}</div>
   ${weak.length ? `<h2>Tes cours de rattrapage</h2><div class="card">${weak.map(m => `<div class="li" onclick="Arena.quit();openModule('${m.id}')"><div class="ic">${m.ic}</div><div class="tx"><b>${esc(m.t)}</b><span>${m.lessons.map(l => esc(l.t)).join(" · ")}</span></div></div>`).join("")}<button class="btn w" style="margin-top:8px" onclick="Arena.quit();startRemedial()">Quiz de rattrapage</button></div>` : '<div class="note">Aucune lacune nette sur cette compétition. Bravo.</div>'}
   <button class="btn l w" style="margin-top:8px" onclick="Arena.quit()">Quitter la salle</button>`;
  }
  if (T.phase !== "rep") h += `<button class="back" style="margin-top:10px" onclick="if(confirm('Quitter la compétition ?'))Arena.quit()">Quitter la salle</button>`;
  el().innerHTML = h;
 }

 /* ================= API ================= */
 return {
  home, create, resume, join, joinFromLink,
  go, next, reveal: () => reveal(), ans: trAnswer, sendReports,
  setAuto: v => { S.auto = v; persist(); },
  shareLink: () => { const l = location.origin + location.pathname + "?arene=" + S.code, t = `Rejoins la compétition CREDERE « ${S.title} » : code ${S.code}\n${l}`; if (navigator.share) navigator.share({ title: "CREDERE · Arène", text: t }).catch(() => {}); else navigator.clipboard.writeText(t).then(() => toast("Lien copié")); },
  shareRes: () => share(results(), S.title), csvRes: () => csv(results(), S.title),
  past: i => { const h = LS.get("arenas", [])[i]; if (!h) return; el().innerHTML = `<button class="back" onclick="Arena.home()">‹ Arène</button><h1 class="t">${esc(h.title)}</h1><div class="mu" style="margin:0 4px 10px">${new Date(h.at).toLocaleString("fr-FR")} · ${h.n} questions</div>${resTable(h.rows)}<div class="row"><button class="btn l" onclick="Arena.pastShare(${i})">Partager</button><button class="btn l" onclick="Arena.pastCsv(${i})">Fichier Excel (CSV)</button></div>`; },
  pastShare: i => { const h = LS.get("arenas", [])[i]; share(h.rows, h.title); },
  pastCsv: i => { const h = LS.get("arenas", [])[i]; csv(h.rows, h.title); },
  quit: () => { if (role === "sup" && S) { pub("down", { t: "end" }); LS.set("sup", Object.assign(S, { phase: "end" })); } stop(); role = null; S = null; T = null; home(); },
  _state: () => ({ role, S, T })
 };
})();
R.arena = () => Arena.home();
