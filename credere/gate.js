/* CREDERE · Parcours encadré (1.3.0)
   - Les modules se suivent dans l'ordre : le suivant reste fermé tant que le test du précédent n'est pas validé (14/20).
   - Un cours est terminé quand toutes ses leçons sont lues et vérifiées. Le formateur en est prévenu.
   - Le test de fin de module n'est lancé que par le formateur, depuis son espace, quand tous les stagiaires
     de la promotion ont terminé le cours.
   Transport : les mêmes serveurs MQTT publics que l'Arène. Seuls transitent des prénoms et des avancements
   (leçons lues, notes aux tests). Jamais de donnée de client. */
"use strict";
const Gate = (() => {
 const BROKERS = window.CREDERE_BROKERS || ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
 const KEY_H = "3cf11a08902f29bee850488e32f13f13cea850869335bbd190a5c88b32582680";
 const SALT = "credere-secours-v1";
 const PASS = 14, NQ = 10, QSEC = 45;
 const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ";
 const ROOT = "credere/v1/p/";
 let cli = null, cliB = -1, ready = false;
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
 const unlocked = mid => admin() || C.mods.slice(0, Math.max(0, idx(mid))).every(m => passed(m.id));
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
 async function ensure(bi) {
  if (cli && cliB === bi) return cli;
  if (cli) { try { cli.end(true); } catch (e) {} cli = null; }
  await loadLib();
  cliB = bi; ready = false;
  cli = mqtt.connect(BROKERS[bi], { clientId: "creg_" + rid(), keepalive: 30, clean: true, reconnectPeriod: 3000, connectTimeout: 8000, timerVariant: "native" });
  cli.on("connect", () => { ready = true; subscribeAll(); pushStatus(); });
  cli.on("close", () => { ready = false; });
  cli.on("message", (tp, msg) => { let d; try { d = JSON.parse(msg.toString()); } catch (e) { return; } onMsg(tp, d); });
  return cli;
 }
 function subscribeAll() {
  if (!cli) return;
  const p = promo(); if (p) cli.subscribe(ROOT + p.code + "/go", { qos: 1 });
  if (admin()) tpromos().forEach(t => { if (+t.code.slice(-1) - 1 === cliB) cli.subscribe(ROOT + t.code + "/st/+", { qos: 1 }); });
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
  return { pid: p.pid, name: p.name, v: VERSION, rd, done: P.done, gate: P.gate, at: Date.now() };
 }
 let pushT = null;
 function pushStatus() {
  clearTimeout(pushT);
  pushT = setTimeout(() => { const p = promo(), s = status(); if (p && s && cli && ready) cli.publish(ROOT + p.code + "/st/" + p.pid, JSON.stringify(s), { qos: 1, retain: true }); }, 300);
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
  if (parts[1] === "st" && admin()) {
   const prev = (TP[code] || {})[d.pid];
   (TP[code] = TP[code] || {})[d.pid] = d; LS.set("tp_" + code, TP[code]);
   alerts(code, prev, d);
   if (CUR === "me" && VIEW && VIEW.code === code) drawPromo();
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
 }
 function start(mid, via) {
  const m = mod(mid), g = GO[mid];
  if (!admin()) {
   if (!complete(mid)) { toast("Termine d'abord toutes les leçons"); return; }
   if (passed(mid)) { toast("Module déjà validé"); return; }
  }
  const tid = via || (g && g.id) || ("admin-" + Date.now());
  if (!admin() && P.tries[tid]) { toast("Tentative déjà utilisée : attends que ton formateur relance le test"); return; }
  P.tries[tid] = Date.now();
  if (!passed(mid)) P.gate[mid] = { ok: false, sc: 0, d: dayKey(), tid, run: 1 };
  save(); pushStatus();
  const qs = shuffle(QB.filter(q => q.m === mid)).slice(0, NQ);
  startQuiz({ title: "Test de fin de module · " + m.t, kind: "gate", mid, tid, qs, timed: QSEC });
 }
 function testEntry(mid) {
  if (admin()) { start(mid); return; }
  const m = mod(mid), g = GO[mid], n = nread(mid), L = m.lessons.length;
  let body;
  if (passed(mid)) body = `<div class="note">✅ Module validé avec ${fmt(P.gate[mid].sc, 1)}/20.</div>`;
  else if (!complete(mid)) body = `<p>Termine d'abord le cours : ${n}/${L} leçons lues et vérifiées.</p><div class="note">Une leçon compte quand tu as répondu à sa question « Vérifie-toi ».</div>`;
  else if (g && !P.tries[g.id]) body = `<p>Ton formateur a lancé le test.</p><button class="btn g w" onclick="unsheet();Gate.start('${mid}')">Commencer le test</button>`;
  else body = `<p>Cours terminé ✅. ${g && P.tries[g.id] ? "Tu as utilisé ta tentative. " : ""}Le test sera lancé par ton formateur quand toute la promotion aura terminé.</p>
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
  LS.set("promo", { code, name, pid: old && old.code === code ? old.pid : rid() });
  P.name = P.name || name; save(); unsheet();
  GO = {}; LS.set("go", GO);
  ensure(+code.slice(-1) - 1).then(() => { subscribeAll(); pushStatus(); }).catch(() => toast("Pas de connexion, ton avancement partira plus tard"));
  toast("Promotion " + code + " rejointe"); if (CUR === "home") R.home();
 }

 /* ---------- résultat du test ---------- */
 function onEnd() {
  if (!QZ || QZ.kind !== "gate") return false;
  const ok = QZ.ans.filter(a => a.ok).length, n = QZ.ans.length, sc = Math.round(ok / n * 200) / 10, mid = QZ.mid, m = mod(mid);
  const best = P.gate[mid];
  if (!best || !best.ok) P.gate[mid] = { ok: sc >= PASS, sc, d: dayKey(), tid: QZ.tid };
  save(); pushStatus();
  const k = idx(mid), nx = C.mods[k + 1], win = sc >= PASS;
  const wrong = QZ.ans.filter(a => !a.ok).length;
  $("s-test").innerHTML += `<div class="card ${win ? "hero" : ""}" style="margin-top:12px"><div class="k">◆ TEST DE FIN DE MODULE</div>
   <div class="big">${win ? "Module validé" : "Module non validé"}</div>
   <p>${win ? (nx ? `Le module « ${esc(nx.t)} » est ouvert.` : "Tu as validé le dernier module du parcours.") : `Il fallait ${PASS}/20. Relis les leçons de « ${esc(m.t)} » (${wrong} erreur(s)) : ton formateur pourra relancer le test.`}</p>
   ${win && nx ? `<button class="btn g w" style="margin-top:10px" onclick="openModule('${nx.id}')">Ouvrir le module suivant</button>` : `<button class="btn ${win ? "g" : ""} w" style="margin-top:10px" onclick="openModule('${mid}')">Revoir le module</button>`}</div>`;
  return true;
 }

 /* ---------- espace formateur ---------- */
 let VIEW = null;
 function alerts(code, prev, d) {
  const t = tpromos().find(x => x.code === code); if (!t || (t.out || []).includes(d.pid)) return;
  const newly = Object.keys(d.done || {}).filter(mid => !(prev && prev.done && prev.done[mid]));
  if (!prev && !newly.length) return;
  newly.forEach(mid => {
   const m = mod(mid); if (!m) return;
   notify(`${d.name} a terminé « ${m.t} »`);
   const st = TP[code], ids = Object.keys(st).filter(pid => !(t.out || []).includes(pid));
   if (ids.every(pid => st[pid].done && st[pid].done[mid])) notify(`Promotion ${t.title} : tous les stagiaires ont terminé « ${m.t} ». Tu peux lancer le test.`, true);
  });
  const ng = Object.keys(d.gate || {}).filter(mid => !d.gate[mid].run && !(prev && prev.gate && prev.gate[mid] && prev.gate[mid].sc === d.gate[mid].sc && prev.gate[mid].tid === d.gate[mid].tid && !prev.gate[mid].run));
  if (prev) ng.forEach(mid => { const g = d.gate[mid], m = mod(mid); if (m) notify(`${d.name} : ${fmt(g.sc, 1)}/20 au test « ${m.t} » ${g.ok ? "✅" : "❌"}`); });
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
  LS.set("admin", true); toast("Espace formateur activé sur ce téléphone"); connectFor(); drawAdmin();
 }
 function deactivate() { if (!confirm("Désactiver l'espace formateur sur ce téléphone ? Les modules se refermeront selon ta propre progression.")) return; LS.set("admin", false); R.me(); }
 function createPromo() {
  const title = ($("ptl").value || "").trim() || "Promotion " + new Date().toLocaleDateString("fr-FR");
  let code = ""; for (let i = 0; i < 4; i++) code += ALPHA[Math.floor(Math.random() * ALPHA.length)]; code += "1";
  const t = tpromos(); t.unshift({ code, title, at: Date.now(), out: [], go: {} }); LS.set("tpromos", t);
  ensure(0).then(() => subscribeAll()).catch(() => {});
  openPromo(code);
 }
 function savePromo(p) { const t = tpromos().map(x => x.code === p.code ? p : x); LS.set("tpromos", t); }
 function drawAdmin() {
  const t = tpromos(), al = LS.get("alerts", []);
  $("s-me").innerHTML = `<button class="back" onclick="R.me()">‹ Profil</button><h1 class="t">Espace formateur</h1>
  <div class="mu" style="margin:0 4px 10px">Tu suis l'avancement de chaque stagiaire, tu es prévenu quand un cours est terminé et tu lances le test de fin de module quand toute la promotion a fini.</div>
  <div class="card"><h3>Créer une promotion</h3><label class="lb">Nom</label><input class="f" id="ptl" placeholder="Ex. Stagiaires janvier 2027"><button class="btn w" style="margin-top:10px" onclick="Gate.createPromo()">Créer et obtenir le code</button></div>
  ${t.length ? `<h2>Mes promotions</h2><div class="card">${t.map(p => { const n = Object.keys(LS.get("tp_" + p.code, {})).filter(x => !(p.out || []).includes(x)).length; return `<div class="li" onclick="Gate.openPromo('${p.code}')"><div class="ic">👥</div><div class="tx"><b>${esc(p.title)}</b><span>Code ${p.code} · ${n} stagiaire(s)</span></div></div>`; }).join("")}</div>` : ""}
  ${al.length ? `<h2>Dernières alertes</h2><div class="card">${al.slice(0, 8).map(a => `<div class="pl"><span>${a.big ? "🔔 " : ""}${esc(a.t)}</span><small class="mu">${new Date(a.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></div>`).join("")}</div>` : ""}
  <div class="card"><h3>Alertes sur ce téléphone</h3><div class="mu" style="font-size:13px">Les alertes arrivent quand l'appli est ouverte ou vient d'être mise en arrière-plan.</div><button class="btn l w" style="margin-top:8px" onclick="Gate.askNotif()">Autoriser les notifications</button></div>
  <div class="card"><h3>Codes de secours du jour</h3><div class="mu" style="font-size:13px">Si un stagiaire n'a pas de réseau au moment du lancement, donne-lui le code du module. Il ne sert qu'aujourd'hui et une seule fois par stagiaire.</div>
   <details style="margin-top:8px"><summary>Afficher les codes</summary>${C.mods.map(m => `<div class="pl"><span>${m.ic} ${esc(m.t)}</span><b>${rescue(m.id)}</b></div>`).join("")}</details></div>
  <button class="btn l w" onclick="Gate.deactivate()">Désactiver l'espace formateur sur ce téléphone</button>`;
  window.scrollTo(0, 0);
 }
 function askNotif() {
  if (!window.Notification) { toast("Ce téléphone ne gère pas les notifications web"); return; }
  Notification.requestPermission().then(p => toast(p === "granted" ? "Notifications activées" : "Notifications refusées"));
 }
 function openPromo(code) {
  const p = tpromos().find(x => x.code === code); if (!p) return;
  TP[code] = Object.assign(LS.get("tp_" + code, {}), TP[code] || {});
  VIEW = { code, mid: VIEW && VIEW.code === code ? VIEW.mid : null };
  CUR = "me"; document.querySelectorAll(".sec").forEach(x => x.classList.toggle("on", x.id === "s-me"));
  ensure(+code.slice(-1) - 1).then(() => subscribeAll()).catch(() => toast("Connexion impossible pour l'instant"));
  drawPromo(); window.scrollTo(0, 0);
 }
 function trainees(p) { const st = TP[p.code] || {}; return Object.values(st).filter(s => !(p.out || []).includes(s.pid)).sort((a, b) => a.name.localeCompare(b.name)); }
 function focusMod(p, ts) {
  if (VIEW.mid) return VIEW.mid;
  const m = C.mods.find(m => ts.some(s => !(s.gate && s.gate[m.id] && s.gate[m.id].ok)));
  return (m || C.mods[0]).id;
 }
 function cell(s, mid) {
  const g = s.gate && s.gate[mid], L = mod(mid).lessons.length, r = (s.rd || {})[mid] || 0;
  if (g && g.run) return `<b class="gold">✍️ Test en cours</b>`;
  if (g && g.ok) return `<b class="ok">✅ ${fmt(g.sc, 1)}/20</b>`;
  if (g) return `<b class="ko">❌ ${g.ab ? "abandon" : fmt(g.sc, 1) + "/20"}</b>`;
  if (s.done && s.done[mid]) return `<b class="gold">🎓 Terminé</b>`;
  return `<span class="mu">⏳ ${r}/${L} leçons</span>`;
 }
 function drawPromo() {
  const p = tpromos().find(x => x.code === VIEW.code); if (!p) return;
  const ts = trainees(p), mid = focusMod(p, ts), m = mod(mid);
  const done = ts.filter(s => s.done && s.done[mid]), all = ts.length && done.length === ts.length;
  const launched = (p.go || {})[mid], gg = s => s.gate && s.gate[mid];
  const took = ts.filter(s => gg(s) && launched && gg(s).tid === launched.id && !gg(s).run);
  const failed = ts.filter(s => gg(s) && !gg(s).ok && !gg(s).run), pending = launched ? ts.filter(s => !(gg(s) && gg(s).ok) && !took.includes(s)) : [];
  const link = location.origin + location.pathname + "?promo=" + p.code;
  let launchBox;
  if (!ts.length) launchBox = `<div class="note">Aucun stagiaire n'a encore rejoint la promotion. Partage le code ${p.code}.</div>`;
  else if (ts.every(s => s.gate && s.gate[mid] && s.gate[mid].ok)) launchBox = `<div class="note">✅ Toute la promotion a validé ce module.</div>`;
  else if (!all) launchBox = `<div class="warnbox">${done.length}/${ts.length} ont terminé le cours. Le test pourra être lancé quand tous auront fini. En attente : ${ts.filter(s => !(s.done && s.done[mid])).map(s => esc(s.name)).join(", ")}.</div><button class="btn w" disabled style="margin-top:8px;opacity:.45">Lancer le test</button>`;
  else if (!launched) launchBox = `<div class="note">🔔 Tous les stagiaires ont terminé ce cours.</div><button class="btn g w" style="margin-top:8px" onclick="Gate.launch('${mid}')">Lancer le test maintenant</button>`;
  else launchBox = `<div class="note">Test lancé le ${new Date(launched.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}. ${pending.length ? "En cours ou pas encore commencé : " + pending.map(s => esc(s.name)).join(", ") + "." : "Tout le monde a répondu."}</div>
   ${failed.length && !pending.length ? `<button class="btn w" style="margin-top:8px" onclick="Gate.launch('${mid}',true)">Relancer pour ${failed.length} stagiaire(s) non validé(s)</button>` : ""}`;
  $("s-me").innerHTML = `<button class="back" onclick="Gate.admin()">‹ Espace formateur</button><h1 class="t">${esc(p.title)}</h1>
  <div class="card hero"><div class="k">◆ CODE DE LA PROMOTION</div><div class="big" style="letter-spacing:.2em">${p.code}</div><p>Les stagiaires le saisissent sur l'accueil de leur appli.</p><button class="btn g w" style="margin-top:8px" onclick="Gate.share('${p.code}')">Partager le code et le lien</button></div>
  <label class="lb">Module suivi</label><select class="f" id="pm" onchange="Gate.focus(this.value)">${C.mods.map(x => `<option value="${x.id}" ${x.id === mid ? "selected" : ""}>${x.ic} ${esc(x.t)}</option>`).join("")}</select>
  <div class="card" style="margin-top:10px"><h3>${m.ic} ${esc(m.t)}</h3>${ts.map(s => `<div class="pl"><span>${esc(s.name)}<br><small class="mu">vu ${new Date(s.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></span>${cell(s, mid)}</div>`).join("") || '<div class="mu">Personne pour l\'instant.</div>'}</div>
  ${launchBox}
  <h2>Vue d'ensemble</h2><div class="card">${ts.map(s => { const v = C.mods.filter(x => s.gate && s.gate[x.id] && s.gate[x.id].ok).length; return `<div class="pl"><span>${esc(s.name)}</span><b>${v}/${C.mods.length} modules validés</b></div>`; }).join("") || '<div class="mu">–</div>'}</div>
  <div class="row" style="margin-top:10px"><button class="btn l" onclick="Gate.results('${p.code}')">Partager les résultats</button><button class="btn l" onclick="Gate.manage('${p.code}')">Gérer les stagiaires</button></div>
  <div class="mu" style="font-size:12px;margin:10px 4px">Lien direct pour les stagiaires : ${esc(link)}</div>`;
 }
 function launch(mid, again) {
  const p = tpromos().find(x => x.code === VIEW.code); if (!p) return;
  const ts = trainees(p);
  if (!again && !(ts.length && ts.every(s => s.done && s.done[mid]))) { toast("Tous les stagiaires n'ont pas terminé"); return; }
  if (!confirm(`Lancer le test « ${mod(mid).t} » pour la promotion ${p.title} ?`)) return;
  p.go = p.go || {}; p.go[mid] = { id: p.code + ":" + mid + ":" + rid(), at: Date.now(), day: dayKey() };
  savePromo(p);
  const send = () => cli.publish(ROOT + p.code + "/go", JSON.stringify({ mods: p.go, at: Date.now() }), { qos: 1, retain: true });
  ensure(+p.code.slice(-1) - 1).then(c => { if (ready) send(); else c.once("connect", send); toast("Test lancé"); }).catch(() => toast("Pas de connexion : réessaie"));
  drawPromo();
 }
 function results(code) {
  const p = tpromos().find(x => x.code === code), ts = trainees(p);
  const lines = ts.map(s => s.name + " : " + C.mods.filter(m => s.gate && s.gate[m.id]).map(m => m.t + " " + fmt(s.gate[m.id].sc, 1) + "/20" + (s.gate[m.id].ok ? "" : " (non validé)")).join(" ; ")).join("\n");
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
  sheet(`<h3>Gérer les stagiaires</h3><p class="mu">Retire de la promotion un stagiaire qui a quitté la formation, pour qu'il ne bloque pas le lancement des tests.</p>${Object.values(st).map(s => { const out = (p.out || []).includes(s.pid); return `<div class="pl"><span>${esc(s.name)}</span><button class="btn ${out ? "" : "l"}" style="flex:none;padding:6px 12px" onclick="Gate.toggleOut('${code}','${s.pid}')">${out ? "Réintégrer" : "Retirer"}</button></div>`; }).join("") || '<div class="mu">Personne.</div>'}<button class="btn l w" style="margin-top:10px" onclick="unsheet()">Fermer</button>`);
 }
 function toggleOut(code, pid) {
  const p = tpromos().find(x => x.code === code); p.out = p.out || [];
  p.out = p.out.includes(pid) ? p.out.filter(x => x !== pid) : p.out.concat(pid); savePromo(p); manage(code); drawPromo();
 }

 /* ---------- branchements dans l'appli ---------- */
 function hook() {
  if (!P.gateInit) { C.mods.forEach(m => { if ((P.best[m.id] || 0) >= PASS) P.gate[m.id] = { ok: true, sc: P.best[m.id], d: dayKey(), old: 1 }; if (complete(m.id)) P.done[m.id] = P.done[m.id] || dayKey(); }); P.gateInit = 1; save(); }
  tpromos().forEach(t => { TP[t.code] = LS.get("tp_" + t.code, {}); });
  const abandon = () => { let ch = 0; Object.keys(P.gate).forEach(k => { const g = P.gate[k]; if (g.run) { P.gate[k] = { ok: false, sc: 0, d: g.d, tid: g.tid, ab: 1 }; ch = 1; } }); if (ch) { save(); pushStatus(); } };
  abandon();
  const _rt = R.test; R.test = () => { abandon(); _rt(); };
  const _om = window.openModule;
  window.openModule = function (id) {
   if (!unlocked(id)) { lockedSheet(id); return; }
   _om(id);
   const b = [...document.querySelectorAll("#s-learn .btn.g")].pop();
   if (b) {
    const m = mod(id), g = GO[id], st = passed(id) ? `✅ Validé · ${fmt(P.gate[id].sc, 1)}/20` : complete(id) ? (g && !P.tries[g.id] ? "🔔 Test lancé : commencer" : "🎓 Cours terminé · test lancé par le formateur") : `Test de fin de module · ${nread(id)}/${m.lessons.length} leçons`;
    b.textContent = admin() ? "Tester ce module (formateur)" : st; b.onclick = () => testEntry(id); b.removeAttribute("onclick");
   }
  };
  const _ol = window.openLesson;
  window.openLesson = function (id, i, d) {
   if (!unlocked(id)) { lockedSheet(id); return; }
   _ol(id, i, d);
   document.querySelectorAll("#lc .opt").forEach(b => b.addEventListener("click", () => afterRead(id)));
  };
  window.startModuleTest = id => testEntry(id);
  window.daily = function () { const z = LZ.filter(x => unlocked(x.m)), d = Math.floor(Date.now() / 864e5); return z[(d * 7) % z.length] || LZ[0]; };
  const _eq = window.endQuiz;
  window.endQuiz = function () { const g = QZ && QZ.kind === "gate"; _eq(); if (g) onEnd(); };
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
    else if (complete(m.id) && tx) tx.textContent = "Cours terminé · en attente du test";
   });
   const h = document.querySelector("#s-learn .mu"); if (h) h.textContent = admin() ? "Mode formateur : tous les modules sont ouverts." : "Les modules s'ouvrent dans l'ordre : chacun se valide par un test lancé par ton formateur, avec au moins 14/20.";
  };
  const _home = R.home;
  R.home = () => {
   _home();
   const box = document.createElement("div");
   const p = promo(), cm = curMod();
   if (admin()) {
    const a = LS.get("alerts", []).filter(x => Date.now() - x.at < 864e5);
    box.innerHTML = `<div class="card hero"><div class="k">◆ ESPACE FORMATEUR</div><div class="big">${tpromos().length} promotion(s)</div><p>${a.length ? esc(a[0].t) : "Aucune alerte dans les dernières 24 heures."}</p><button class="btn g w" style="margin-top:10px" onclick="Gate.admin()">Suivre mes stagiaires</button></div>`;
   } else if (!p) {
    box.innerHTML = `<div class="card hero"><div class="k">◆ MA PROMOTION</div><div class="big">Rejoins ta promotion</div><p>Avec le code de ton formateur, il suit ton avancement et lance tes tests de fin de module.</p><button class="btn g w" style="margin-top:10px" onclick="Gate.joinSheet()">Saisir le code</button></div>`;
   } else {
    const g = GO[cm.id], ready = complete(cm.id) && g && !P.tries[g.id] && !passed(cm.id);
    box.innerHTML = `<div class="card ${ready ? "hero" : ""}"><div class="k" style="font:700 11px system-ui;letter-spacing:.08em;opacity:.8">◆ MON PARCOURS · PROMOTION ${esc(p.code)}</div><h3 style="margin-top:6px">${cm.ic} ${esc(cm.t)}</h3>
     <div class="mu" style="${ready ? "color:#fff" : ""}">${passed(cm.id) ? "Parcours terminé." : ready ? "Ton formateur a lancé le test." : complete(cm.id) ? "Cours terminé : ton formateur lancera le test quand toute la promotion aura fini." : nread(cm.id) + "/" + cm.lessons.length + " leçons lues et vérifiées."}</div>
     <button class="btn ${ready ? "g" : ""} w" style="margin-top:10px" onclick="${ready ? `Gate.start('${cm.id}')` : `openModule('${cm.id}')`}">${ready ? "Commencer le test" : "Continuer le cours"}</button></div>`;
   }
   const s = $("s-home"), first = s.querySelector(".card");
   if (first) s.insertBefore(box, first.nextSibling); else s.appendChild(box);
  };
  const _me = R.me;
  R.me = () => {
   _me();
   const c = document.createElement("div");
   c.innerHTML = admin() ? `<div class="card"><h3>Espace formateur</h3><div class="mu" style="font-size:13.5px">Activé sur ce téléphone.</div><button class="btn w" style="margin-top:10px" onclick="Gate.admin()">Ouvrir</button></div>`
    : `<div class="card"><h3>Ma promotion</h3>${promo() ? `<div class="pl"><span>Code</span><b>${esc(promo().code)}</b></div><div class="pl"><span>Nom affiché</span><b>${esc(promo().name)}</b></div>` : '<div class="mu" style="font-size:13.5px">Pas encore rejointe.</div>'}<button class="btn l w" style="margin-top:8px" onclick="Gate.joinSheet(${promo() ? `'${promo().code}'` : ""})">${promo() ? "Changer de promotion" : "Rejoindre ma promotion"}</button></div>
     <details class="card"><summary><b>Espace formateur</b></summary><div class="mu" style="font-size:13px;margin-top:6px">Réservé au formateur : saisis ta clé pour l'activer sur ce téléphone.</div><input class="f" id="akey" placeholder="CRD-XXXX-XXXX" style="text-transform:uppercase;margin-top:8px"><button class="btn w" style="margin-top:8px" onclick="Gate.activate()">Activer</button></details>`;
   const h2 = [...document.querySelectorAll("#s-me h2")][0];
   $("s-me").insertBefore(c, h2 || null);
  };
  const u = new URLSearchParams(location.search);
  if (u.get("promo") && !admin()) setTimeout(() => joinSheet(u.get("promo").toUpperCase()), 1800);
  connectFor();
  if (CUR === "home") R.home();
 }
 const w = setInterval(() => { if (C && QB.length) { clearInterval(w); hook(); } }, 60);

 return { start, testEntry, useRescue, joinSheet, join, activate, deactivate, admin: drawAdmin, createPromo, openPromo, focus: mid => { VIEW.mid = mid; drawPromo(); }, launch, results, share, manage, toggleOut, askNotif,
  _s: () => ({ GO, TP, ready, admin: admin(), promo: promo() }), _rescue: rescue, _unlocked: unlocked, _push: pushStatus };
})();
