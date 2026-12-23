/* CREDERE · Académie du chargé d'affaires — logique principale.
   Progression stockée uniquement sur le téléphone (localStorage). */
"use strict";
const VERSION = "1.6.4";
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS = {get:(k,d)=>{try{const v=localStorage.getItem("cre-"+k);return v?JSON.parse(v):d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem("cre-"+k,JSON.stringify(v))}catch(e){}}};
const fmt = (x, d=0) => (x==null||!isFinite(x)) ? "–" : Number(x).toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const shuffle = a => {a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),2600)}

let C=null, QB=[], LZ=[];
let P = Object.assign({name:"",hist:[],best:{},stat:{},wrong:{},daily:{},streak:0,last:null,level:null,dep:{}}, LS.get("p",{}));
const save = () => LS.set("p",P);
const LV = ["Débutant","Intermédiaire","Confirmé","Expert"];
const mod = id => C.mods.find(m=>m.id===id);
const dayKey = (d=new Date()) => d.toISOString().slice(0,10);

/* ---------- navigation ---------- */
let CUR="home";
function show(s){CUR=s;document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-"+s));
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.s===s));
 const r=R[s]; if(r) r(); window.scrollTo(0,0)}
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{if(window.ARENA_BUSY&&b.dataset.s!=="arena"&&!confirm("Quitter l'arène en cours ?"))return;show(b.dataset.s)});
$("av").onclick=()=>show("me");
const R={};

/* ---------- mise à jour automatique : recharge quand une nouvelle version est en ligne ---------- */
async function checkUpdate(){
 if(!window.fetch||!navigator.onLine)return;
 try{const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"});const v=(await r.json()).v;
  if(!v||v===VERSION)return;
  if(sessionStorage.getItem("cre-rl")===v)return;
  if(document.querySelector("#opts")||document.querySelector(".sheet.on")){toast("Nouvelle version "+v+" : elle s'installera à la fin du test");return}
  sessionStorage.setItem("cre-rl",v);
  try{const g=await navigator.serviceWorker.getRegistration();if(g)await g.update()}catch(e){}
  location.reload();
 }catch(e){}
}
/* ---------- chargement ---------- */
async function load(){
 $("sp-v").textContent="Version "+VERSION;
 try{const r=await fetch("data/content.json",{cache:"no-store"});C=await r.json();LS.set("c",C)}catch(e){C=LS.get("c",null)}
 setTimeout(()=>$("splash").classList.add("hide"),1600);
 if(!C){$("s-home").innerHTML='<div class="card">Connexion nécessaire au premier lancement.</div>';return}
 C.mods.forEach(m=>m.quiz.forEach((q,k)=>QB.push(Object.assign({m:m.id,k,id:m.id+":"+k},q))));
 C.mods.forEach(m=>m.lessons.forEach((l,i)=>LZ.push({m:m.id,i})));
 if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
 setTimeout(checkUpdate,4000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")checkUpdate()});
 const u=new URLSearchParams(location.search);
 if(u.get("arene")){show("arena");if(typeof Arena!=="undefined")Arena.joinFromLink(u.get("arene").toUpperCase())}else show("home");
 if(!P.name) setTimeout(askName,1200);
}
function askName(){const n=prompt("Bienvenue sur CREDERE. Quel est ton prénom ?",P.name||"");if(n&&n.trim()){P.name=n.trim().slice(0,30);save();if(CUR==="home")R.home()}}

/* ---------- statistiques et lacunes ---------- */
function record(kind,title,answers){ // answers: [{id,m,ok}]
 let ok=0; const per={};
 answers.forEach(a=>{ok+=a.ok?1:0;(per[a.m]=per[a.m]||[0,0]);per[a.m][0]+=a.ok?1:0;per[a.m][1]++;
  const s=(P.stat[a.m]=P.stat[a.m]||[0,0]);s[0]+=a.ok?1:0;s[1]++;
  if(a.ok)delete P.wrong[a.id];else P.wrong[a.id]=(P.wrong[a.id]||0)+1});
 const n=answers.length, sc=n?Math.round(ok/n*200)/10:0;
 P.hist.unshift({d:new Date().toISOString(),kind,title,ok,n,sc,per});P.hist=P.hist.slice(0,80);save();
 return {ok,n,sc,per};
}
function gaps(){ // modules faibles
 return C.mods.map(m=>{const s=P.stat[m.id];return s&&s[1]>=3?{m,r:s[0]/s[1]}:null}).filter(x=>x&&x.r<0.6).sort((a,b)=>a.r-b.r)}
function avg(){const h=P.hist.filter(x=>x.n>=5);return h.length?h.slice(0,10).reduce((s,x)=>s+x.sc,0)/Math.min(10,h.length):null}

/* ---------- leçon du jour ---------- */
function daily(){const d=Math.floor(Date.now()/864e5);return LZ[(d*7)%LZ.length]}
function markDaily(){const k=dayKey();if(P.daily[k])return;P.daily[k]=1;
 const y=dayKey(new Date(Date.now()-864e5));P.streak=(P.last===y)?(P.streak||0)+1:1;P.last=k;save()}

/* ---------- ACCUEIL ---------- */
R.home=()=>{
 const dl=daily(), m=mod(dl.m), L=m.lessons[dl.i], g=gaps(), a=avg(), done=!!P.daily[dayKey()];
 $("av").textContent=(P.name||"?").slice(0,1).toUpperCase();
 const tests=P.hist.length;
 $("s-home").innerHTML=`
 <h1 class="t">${P.name?"Bonjour "+esc(P.name):"Bienvenue"}</h1>
 <div class="mu" style="margin:0 4px">Le métier de chargé d'affaires entreprise, appris pas à pas, dans le cadre OHADA et BCEAO.</div>
 <div class="card hero" style="margin-top:12px"><div class="k">◆ MON NIVEAU</div>
  <div class="big">${P.level?P.level:"Pas encore évalué"}</div>
  <p>${P.level?"Continue avec les tests de ton niveau et la leçon du jour.":"Passe le test de niveau (20 questions) pour savoir par où commencer."}</p>
  <div class="g4"><div><b class="num">${a==null?"–":fmt(a,1)}</b><small>Moyenne /20</small></div><div><b class="num">${Object.keys(P.best).length}/${C.mods.length}</b><small>Modules</small></div><div><b class="num">${P.streak||0}</b><small>Jours d'affilée</small></div><div><b class="num">${tests}</b><small>Tests</small></div></div>
  ${P.level?"":'<button class="btn g w" style="margin-top:12px" onclick="startLevelTest()">Passer le test de niveau</button>'}
 </div>
 <h2>Leçon du jour</h2>
 <div class="card"><span class="badge ${done?"ok":"gd"}">${done?"✓ Faite aujourd'hui":"À lire aujourd'hui"}</span>
  <h3 style="margin-top:8px">${esc(L.t)}</h3><div class="mu" style="font-size:13px">${m.ic} ${esc(m.t)}</div>
  <button class="btn w" style="margin-top:10px" onclick="openLesson('${m.id}',${dl.i},true)">${done?"Relire la leçon":"Lire la leçon du jour"}</button></div>
 ${g.length?`<h2>Mes cours de rattrapage</h2><div class="card">${g.slice(0,3).map(x=>`<div class="li" onclick="openModule('${x.m.id}')"><div class="ic">${x.m.ic}</div><div class="tx"><b>${esc(x.m.t)}</b><span>${Math.round(x.r*100)} % de bonnes réponses : à revoir</span></div><span class="badge ko">Lacune</span></div>`).join("")}
  <button class="btn l w" style="margin-top:8px" onclick="startRemedial()">Quiz de rattrapage ciblé</button></div>`:""}
 <h2>Par où continuer</h2>
 <div class="tiles">
  <button class="tile" onclick="show('learn')"><i>📚</i><b>Les cours</b><span>${C.mods.length} modules, du bilan au recouvrement</span></button>
  <button class="tile" onclick="show('test')"><i>📝</i><b>Tests par niveau</b><span>Débutant à expert, notés sur 20</span></button>
  <button class="tile" onclick="show('dep')"><i>🔎</i><b>Dépouiller une liasse</b><span>Exercices guidés et analyse de tes chiffres</span></button>
  <button class="tile" onclick="show('tools')"><i>🧮</i><b>Calculateurs</b><span>Amortissement, TEG, capacité, BFR</span></button>
  <button class="tile" onclick="openGuide()"><i>🧭</i><b>Monter un dossier</b><span>Les 11 étapes, la check-list et le modèle de note</span></button>
  <button class="tile" onclick="openCases()"><i>🗂️</i><b>Cas pratiques</b><span>${C.cases.length} dossiers fictifs corrigés</span></button>
  <button class="tile" onclick="show('arena')"><i>🏆</i><b>Arène</b><span>Compétition chronométrée en groupe</span></button>
 </div>
 <div class="mu" style="text-align:center;font-size:12px;margin:16px 0 4px">🔒 Ta progression reste sur ce téléphone · Cas pratiques fictifs</div>`;
};

/* ---------- COURS ---------- */
let LTAB="mods";
R.learn=()=>{
 const tabs=[["mods","Modules"],["guide","Monter un dossier"],["cases","Cas pratiques"],["gloss","Glossaire"],["refs","Textes"]];
 let body="";
 if(LTAB==="mods") body=`<div class="card">${C.mods.map(m=>{const b=P.best[m.id];return `<div class="li" onclick="openModule('${m.id}')"><div class="ic">${m.ic}</div><div class="tx"><b>${esc(m.t)}</b><span>${m.lvl} · ${m.lessons.length} leçons · ${m.quiz.length} questions</span></div>${b!=null?`<span class="badge ${b>=14?"ok":"ko"}">${fmt(b,1)}/20</span>`:""}</div>`}).join("")}</div>`;
 if(LTAB==="guide") body=guideHtml();
 if(LTAB==="cases") body=`<div class="card">${C.cases.map(c=>`<div class="li" onclick="openCase('${c.id}')"><div class="ic">🗂️</div><div class="tx"><b>${esc(c.t)}</b><span>${c.lvl} · ${esc(mod(c.mod).t)}</span></div></div>`).join("")}</div>`;
 if(LTAB==="gloss") body=`<input class="f" id="gq" placeholder="Rechercher un terme (BFR, gage, usure…)"><div class="card" id="glist" style="margin-top:10px"></div>`;
 if(LTAB==="refs") body=`<div class="card">${C.refs.map(r=>`<div class="li" onclick="window.open('${esc(r[1])}','_blank')"><div class="ic">📄</div><div class="tx"><b>${esc(r[0])}</b><span>Texte officiel</span></div></div>`).join("")}</div><div class="note">Contenu vérifié le ${C.u.split("-").reverse().join("/")}. Les règles évoluent : vérifie toujours la dernière version d'un texte avant une décision.</div>`;
 $("s-learn").innerHTML=`<h1 class="t">Les cours</h1><div class="mu" style="margin:0 4px 10px">Valide chaque module avec au moins 14/20.</div>
 <div class="chips">${tabs.map(t=>`<button class="chip ${LTAB===t[0]?"on":""}" onclick="LTAB='${t[0]}';R.learn()">${t[1]}</button>`).join("")}</div>${body}`;
 if(LTAB==="gloss"){const draw=()=>{const q=($("gq").value||"").toLowerCase();$("glist").innerHTML=C.gloss.filter(g=>(g[0]+g[1]).toLowerCase().includes(q)).map(g=>`<div style="padding:9px 0;border-bottom:1px solid var(--line)"><b>${esc(g[0])}</b><div style="font-size:13.5px">${esc(g[1])}</div></div>`).join("")||'<div class="mu">Aucun terme.</div>'};$("gq").oninput=draw;draw()}
};
function openCases(){LTAB="cases";show("learn")}
function openModule(id){
 const m=mod(id); CUR="learn"; document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-learn"));
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.s==="learn"));
 const b=P.best[id], cases=C.cases.filter(c=>c.mod===id);
 $("s-learn").innerHTML=`<button class="back" onclick="LTAB='mods';R.learn()">‹ Tous les modules</button>
 <h1 class="t">${m.ic} ${esc(m.t)}</h1><div class="mu" style="margin:0 4px">${esc(m.intro)}</div>
 <div class="card" style="margin-top:12px">${m.lessons.map((l,i)=>`<div class="li" onclick="openLesson('${id}',${i})"><div class="ic">${i+1}</div><div class="tx"><b>${esc(l.t)}</b><span>Leçon ${i+1} sur ${m.lessons.length}</span></div></div>`).join("")}</div>
 ${cases.length?`<div class="card">${cases.map(c=>`<div class="li" onclick="openCase('${c.id}')"><div class="ic">🗂️</div><div class="tx"><b>${esc(c.t)}</b><span>Cas pratique · ${c.lvl}</span></div></div>`).join("")}</div>`:""}
 <button class="btn g w" onclick="startModuleTest('${id}')">Tester ce module${b!=null?" · meilleure note "+fmt(b,1)+"/20":""}</button>`;
 window.scrollTo(0,0);
}
function openLesson(id,i,isDaily){
 const m=mod(id), L=m.lessons[i]; CUR="learn";
 document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-learn"));
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.s==="learn"));
 $("s-learn").innerHTML=`<button class="back" onclick="openModule('${id}')">‹ ${esc(m.t)}</button>
 <div class="card lesson"><span class="badge">${isDaily?"Leçon du jour · ":""}${m.ic} Leçon ${i+1}/${m.lessons.length}</span><h1 class="t" style="margin:10px 0 6px">${esc(L.t)}</h1>${L.h}</div>
 ${isDaily?`<button class="btn g w" onclick="dailyQuiz('${id}')">3 questions pour retenir</button>`:""}
 <div class="row" style="margin-top:10px">${i>0?`<button class="btn l" onclick="openLesson('${id}',${i-1})">‹ Précédente</button>`:""}${i<m.lessons.length-1?`<button class="btn l" onclick="openLesson('${id}',${i+1})">Suivante ›</button>`:`<button class="btn" onclick="startModuleTest('${id}')">Tester le module</button>`}</div>`;
 if(isDaily) markDaily();
 window.scrollTo(0,0);
}
function openCase(cid){
 const c=C.cases.find(x=>x.id===cid);
 $("s-learn").innerHTML=`<button class="back" onclick="openCases()">‹ Cas pratiques</button>
 <h1 class="t">${esc(c.t)}</h1><span class="badge gd">${c.lvl} · cas fictif</span>
 <div class="card lesson" style="margin-top:10px">${c.ctx}<h4>Questions</h4><ol>${c.qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol>
 <label class="lb">Ma réponse (gardée sur ce téléphone)</label><textarea class="f" id="cans" rows="6" placeholder="Rédige ton analyse avant de voir le corrigé…">${esc(LS.get("case-"+cid,""))}</textarea></div>
 <button class="btn g w" id="csol">Voir le corrigé</button><div id="csolb"></div>`;
 $("cans").oninput=e=>LS.set("case-"+cid,e.target.value);
 $("csol").onclick=()=>{$("csolb").innerHTML=`<div class="card lesson" style="margin-top:10px"><h4>Corrigé</h4>${c.sol}</div>`;$("csol").remove()};
 CUR="learn";document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-learn"));window.scrollTo(0,0);
}


/* ---------- MONTER UN DOSSIER DE CRÉDIT ---------- */
function openGuide(){LTAB="guide";show("learn")}
function guideHtml(){const G=C.guide;return `<div class="card hero"><div class="k">◆ MONTER UN DOSSIER DE CRÉDIT</div><div class="big">${G.steps.length} étapes, du rendez-vous au suivi</div><p>${esc(G.intro)}</p>
 <div class="row" style="margin-top:10px"><button class="btn g" onclick="openCheck()">Check-list des pièces</button><button class="btn l" onclick="openTpl()">Modèle de note</button></div></div>
 ${G.steps.map((st,i)=>`<div class="card" onclick="tglStep(${i})" style="cursor:pointer"><div class="row" style="align-items:center"><span class="badge gd" style="flex:none">Étape ${i+1}</span><b style="font-size:15px">${esc(st.t)}</b></div>
 <div class="mu" style="font-size:13px;margin-top:4px">${esc(st.obj)}</div><div id="gs${i}" style="display:none" class="lesson">
 <h4>À faire</h4><ul>${st.do.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h4>Les erreurs à éviter</h4><ul>${st.trap.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <button class="btn l w" onclick="event.stopPropagation();guideGo('${st.go[1]}')">${esc(st.go[0])} ›</button></div></div>`).join("")}
 <button class="btn w" onclick="startQuiz({title:'Quiz · montage du dossier',kind:'guide',qs:pickBy(q=>['dossier','adapter','garanties'].includes(q.m),10)})">Quiz sur le montage du dossier</button>`}
function tglStep(i){const e=$("gs"+i);e.style.display=e.style.display==="none"?"block":"none"}
function guideGo(g){const a=g.split(":");if(a[0]==="lesson")openLesson(a[1],+a[2]);else if(a[0]==="check")openCheck();else if(a[0]==="dep")show("dep");else if(a[0]==="tool"){show("tools");tool(a[1])}else if(a[0]==="tpl")openTpl()}
function learnShell(h){CUR="learn";document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-learn"));document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.s==="learn"));$("s-learn").innerHTML=h;window.scrollTo(0,0)}
function openCheck(){
 const K=LS.get("chk",{name:"",d:{}}), all=C.guide.checklist.reduce((n,c)=>n+c[1].length,0), done=Object.values(K.d).filter(Boolean).length;
 learnShell(`<button class="back" onclick="openGuide()">‹ Monter un dossier</button><h1 class="t">Check-list des pièces</h1>
 <div class="card"><label class="lb">Dossier d'entraînement (nom fictif)</label><input class="f" id="ckn" value="${esc(K.name)}" placeholder="Ex. Le Bon Pain d'Adjamé">
 <div class="row" style="align-items:center;margin-top:10px"><div class="bar" style="flex:1"><i style="width:${done/all*100}%"></i></div><b style="flex:none">${done}/${all}</b></div></div>
 ${C.guide.checklist.map((c,ci)=>`<div class="card"><h3>${esc(c[0])}</h3>${c[1].map((it,ii)=>{const k=ci+"-"+ii;return `<label class="pl" style="cursor:pointer"><span>${esc(it)}</span><input type="checkbox" ${K.d[k]?"checked":""} onchange="ckSet('${k}',this.checked)" style="width:20px;height:20px"></label>`}).join("")}</div>`).join("")}
 <button class="btn l w" onclick="LS.set('chk',{name:'',d:{}});openCheck()">Vider la check-list</button>
 <div class="mu" style="font-size:12px;margin:8px 4px">Gardée sur ce téléphone. À utiliser pour s'entraîner, sans données réelles de client.</div>`);
 $("ckn").onchange=e=>{const k=LS.get("chk",{name:"",d:{}});k.name=e.target.value;LS.set("chk",k)};
}
function ckSet(k,v){const K=LS.get("chk",{name:"",d:{}});K.d[k]=v;LS.set("chk",K);openCheck()}
function openTpl(){
 learnShell(`<button class="back" onclick="openGuide()">‹ Monter un dossier</button><h1 class="t">Modèle de note de crédit</h1>
 <div class="mu" style="margin:0 4px 10px">Le plan type à compléter. Copie-le dans ton traitement de texte.</div>
 <div class="card"><pre id="tplx" style="white-space:pre-wrap;font:13px/1.5 ui-monospace,Menlo,monospace;margin:0">${esc(C.guide.template)}</pre></div>
 <button class="btn g w" onclick="navigator.clipboard.writeText(C.guide.template).then(()=>toast('Modèle copié'))">Copier le modèle</button>
 <button class="btn l w" style="margin-top:8px" onclick="openLesson('dossier',1)">Relire la leçon sur la note de crédit</button>`);
}

/* ---------- TESTS ---------- */
R.test=()=>{
 const lv=LV.map((l,i)=>{const n=QB.filter(q=>q.n===i+1).length;return `<div class="li" onclick="startLevel(${i+1})"><div class="ic">${["🌱","📈","🎓","🏅"][i]}</div><div class="tx"><b>Niveau ${l}</b><span>12 questions tirées parmi ${n}</span></div></div>`}).join("");
 const nw=Object.keys(P.wrong).length;
 $("s-test").innerHTML=`<h1 class="t">Tests</h1><div class="mu" style="margin:0 4px">Chaque test est noté sur 20. Tes erreurs alimentent tes cours de rattrapage.</div>
 <div class="card hero" style="margin-top:12px"><div class="k">◆ TEST DE NIVEAU</div><div class="big">20 questions, tous niveaux</div><p>${P.level?"Ton dernier niveau : "+P.level+".":"Pour savoir où tu en es avant de commencer."}</p><button class="btn g w" style="margin-top:10px" onclick="startLevelTest()">Commencer</button></div>
 <h2>Questions par niveau</h2><div class="card">${lv}</div>
 <h2>Autres épreuves</h2><div class="card">
  <div class="li" onclick="startExam()"><div class="ic">⏱️</div><div class="tx"><b>Examen final chronométré</b><span>30 questions, 40 secondes chacune</span></div></div>
  <div class="li" onclick="startRemedial()"><div class="ic">🎯</div><div class="tx"><b>Rattrapage ciblé</b><span>${nw?nw+" question(s) ratée(s) à retravailler":"Tes erreurs et tes modules faibles"}</span></div></div>
  <div class="li" onclick="LTAB='mods';show('learn')"><div class="ic">📚</div><div class="tx"><b>Test par module</b><span>Depuis la page de chaque module</span></div></div></div>
 <h2>Historique</h2><div class="card">${P.hist.length?P.hist.slice(0,8).map(h=>`<div class="pl"><span>${esc(h.title)}<br><small class="mu">${new Date(h.d).toLocaleDateString("fr-FR")}</small></span><b class="${h.sc>=14?"ok":h.sc>=10?"gold":"ko"}">${fmt(h.sc,1)}/20</b></div>`).join(""):'<div class="mu">Aucun test pour l\'instant.</div>'}</div>`;
};
function pickBy(fn,n){return shuffle(QB.filter(fn)).slice(0,n)}
function startLevelTest(){let qs=[];[1,2,3,4].forEach(l=>qs=qs.concat(pickBy(q=>q.n===l,5)));startQuiz({title:"Test de niveau",kind:"niveau",qs,level:true})}
function startLevel(l){startQuiz({title:"Niveau "+LV[l-1],kind:"lvl"+l,qs:pickBy(q=>q.n===l,12)})}
function startModuleTest(id){startQuiz({title:"Test · "+mod(id).t,kind:"mod",mid:id,qs:pickBy(q=>q.m===id,10)})}
function startExam(){startQuiz({title:"Examen final",kind:"exam",qs:pickBy(()=>true,30),timed:40})}
function dailyQuiz(id){startQuiz({title:"Leçon du jour",kind:"daily",qs:pickBy(q=>q.m===id&&q.n<=3,3)})}
function startRemedial(){
 let qs=QB.filter(q=>P.wrong[q.id]); const g=gaps().map(x=>x.m.id);
 if(qs.length<10) qs=qs.concat(shuffle(QB.filter(q=>g.includes(q.m)&&!P.wrong[q.id])).slice(0,10-qs.length));
 if(qs.length<5) qs=qs.concat(pickBy(q=>!qs.includes(q),10-qs.length));
 startQuiz({title:"Rattrapage ciblé",kind:"remed",qs:shuffle(qs).slice(0,12)});
}
let QZ=null;
function startQuiz(o){
 if(!o.qs.length){toast("Pas de question disponible");return}
 QZ=Object.assign({i:0,ans:[],t0:0},o);
 CUR="test";document.querySelectorAll(".sec").forEach(x=>x.classList.toggle("on",x.id==="s-test"));
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.s==="test"));
 drawQ();
}
function drawQ(){
 const q=QZ.qs[QZ.i], m=mod(q.m), n=QZ.qs.length;
 const order=shuffle(q.o.map((t,j)=>j)); QZ.order=order; QZ.locked=false;
 $("s-test").innerHTML=`<button class="back" onclick="if(confirm('Abandonner ce test ?')){clearInterval(QZ.tm);R.test()}">‹ Quitter</button>
 <div class="row" style="align-items:center;margin:2px 4px 8px"><b style="flex:none">${esc(QZ.title)}</b><span class="mu" style="text-align:right">${QZ.i+1}/${n}</span></div>
 <div class="bar"><i style="width:${QZ.i/n*100}%"></i></div>
 <div class="card" style="margin-top:12px"><div class="row" style="align-items:center"><span class="badge" style="flex:none">${m.ic} ${esc(m.t)}</span><span class="badge gd" style="flex:none;margin-left:auto">${LV[q.n-1]}</span></div>
 ${QZ.timed?`<div class="timer" id="qt">${QZ.timed}</div>`:""}
 <h3 style="margin-top:10px;font-family:system-ui;font-size:16.5px">${esc(q.q)}</h3>
 <div id="opts">${order.map(j=>`<button class="opt" data-j="${j}">${esc(q.o[j])}</button>`).join("")}</div><div id="qe"></div></div>`;
 document.querySelectorAll("#opts .opt").forEach(b=>b.onclick=()=>answer(+b.dataset.j));
 clearInterval(QZ.tm);
 if(QZ.timed){let r=QZ.timed;QZ.tm=setInterval(()=>{r--;const e=$("qt");if(e){e.textContent=r;e.classList.toggle("low",r<=5)}if(r<=0){clearInterval(QZ.tm);answer(-1)}},1000)}
 window.scrollTo(0,0);
}
function answer(j){
 if(QZ.locked)return;QZ.locked=true;clearInterval(QZ.tm);
 const q=QZ.qs[QZ.i], ok=j===q.a;
 QZ.ans.push({id:q.id,m:q.m,n:q.n,ok});
 document.querySelectorAll("#opts .opt").forEach(b=>{const k=+b.dataset.j;if(k===q.a)b.classList.add("ok");else if(k===j)b.classList.add("ko");b.disabled=true});
 $("qe").innerHTML=`<div class="expl"><b class="${ok?"ok":"ko"}">${ok?"Bonne réponse.":j<0?"Temps écoulé.":"Pas tout à fait."}</b> ${esc(q.e)}</div>
 <button class="btn w" style="margin-top:10px" onclick="nextQ()">${QZ.i<QZ.qs.length-1?"Question suivante":"Voir mon résultat"}</button>`;
}
function nextQ(){QZ.i++;if(QZ.i<QZ.qs.length)drawQ();else endQuiz()}
function levelFrom(ans){
 const r=[1,2,3,4].map(l=>{const a=ans.filter(x=>x.n===l);return a.length?a.filter(x=>x.ok).length/a.length:0});
 let lv=0;for(let l=0;l<4;l++){if(r[l]>=0.6)lv=l+1;else break}
 return {r,label:lv===0?"Débutant (à consolider)":LV[lv-1]};
}
function endQuiz(){
 const res=record(QZ.kind,QZ.title,QZ.ans);
 if(QZ.kind==="mod"){P.best[QZ.mid]=Math.max(P.best[QZ.mid]||0,res.sc);save()}
 let lvHtml="";
 if(QZ.level){const L=levelFrom(QZ.ans);P.level=L.label;save();
  lvHtml=`<div class="card hero"><div class="k">◆ TON NIVEAU</div><div class="big">${L.label}</div><p>${L.r.map((x,i)=>LV[i]+" : "+Math.round(x*100)+" %").join(" · ")}</p></div>`}
 const per=Object.entries(res.per).map(([id,v])=>({m:mod(id),ok:v[0],n:v[1]})).sort((a,b)=>a.ok/a.n-b.ok/b.n);
 const weak=per.filter(x=>x.ok/x.n<0.6);
 $("s-test").innerHTML=`<h1 class="t">${esc(QZ.title)}</h1>${lvHtml}
 <div class="card"><div class="res"><div><b class="num">${fmt(res.sc,1)}</b><small>Note /20</small></div><div><b class="num">${res.ok}/${res.n}</b><small>Bonnes réponses</small></div><div><b>${res.sc>=16?"🏅":res.sc>=14?"✅":res.sc>=10?"🙂":"📖"}</b><small>${res.sc>=14?"Validé":res.sc>=10?"Presque":"À revoir"}</small></div></div></div>
 <h2>Détail par module</h2><div class="card">${per.map(x=>`<div class="pl"><span>${x.m.ic} ${esc(x.m.t)}</span><b class="${x.ok/x.n>=0.6?"ok":"ko"}">${x.ok}/${x.n}</b></div>`).join("")}</div>
 ${weak.length?`<h2>Tes cours de rattrapage</h2><div class="card">${weak.map(x=>`<div class="li" onclick="openModule('${x.m.id}')"><div class="ic">${x.m.ic}</div><div class="tx"><b>${esc(x.m.t)}</b><span>À relire : ${x.m.lessons.slice(0,3).map(l=>esc(l.t)).join(" · ")}</span></div></div>`).join("")}</div>`:'<div class="note">Aucune lacune nette sur ce test. Continue avec le niveau suivant.</div>'}
 <div class="row" style="margin-top:10px"><button class="btn l" onclick="R.test()">Autres tests</button>${weak.length?'<button class="btn" onclick="startRemedial()">Rattrapage</button>':""}</div>`;
 window.scrollTo(0,0);
}

/* ---------- DÉPOUILLEMENT ---------- */
R.dep=()=>{
 $("s-dep").innerHTML=`<h1 class="t">Dépouiller une liasse</h1><div class="mu" style="margin:0 4px">Passer des états financiers bruts à une lecture de banquier : SIG, CAF, équilibre financier, ratios et avis.</div>
 <h2>Exercices guidés</h2><div class="card">${C.ex.map(x=>{const s=P.dep[x.id];return `<div class="li" onclick="openEx('${x.id}')"><div class="ic">📒</div><div class="tx"><b>${esc(x.t)}</b><span>${x.lvl} · ${x.steps.length} calculs</span></div>${s!=null?`<span class="badge ${s>=14?"ok":"ko"}">${fmt(s,1)}/20</span>`:""}</div>`}).join("")}</div>
 <h2>Outils</h2><div class="card">
  <div class="li" onclick="anaTool()"><div class="ic">🧾</div><div class="tx"><b>Analyser une liasse</b><span>Saisis les postes clés, obtiens SIG, ratios et alertes</span></div></div>
  <div class="li" onclick="openModule('depouil')"><div class="ic">🔎</div><div class="tx"><b>La méthode</b><span>Contrôles, retraitements, pièges</span></div></div>
  <div class="li" onclick="show('tools')"><div class="ic">🧮</div><div class="tx"><b>Calculateurs</b><span>Amortissement, TEG, capacité, BFR, garanties</span></div></div></div>`;
};
function tbl(rows,title){const tot=rows.reduce((s,r)=>s+r[1],0);return `<table class="t"><tr><th>${title}</th><th class="n">M FCFA</th></tr>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${fmt(r[1])}</td></tr>`).join("")}<tr class="tot"><td>Total</td><td class="n">${fmt(tot)}</td></tr></table>`}
function openEx(id){
 const x=C.ex.find(e=>e.id===id); const st={};
 const cr=`<table class="t"><tr><th>Compte de résultat</th><th class="n">M FCFA</th></tr>${x.cr.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${fmt(r[1])}</td></tr>`).join("")}</table>`;
 $("s-dep").innerHTML=`<button class="back" onclick="R.dep()">‹ Dépouillement</button><h1 class="t">${esc(x.t)}</h1><span class="badge gd">${x.lvl} · données fictives</span>
 <div class="card" style="margin-top:10px"><div class="mu" style="font-size:13.5px">${esc(x.ctx)}</div>
 <h2>Bilan</h2><div class="scroll">${tbl(x.bilan.actif,"Actif")}</div><div class="scroll" style="margin-top:10px">${tbl(x.bilan.passif,"Passif")}</div>
 <h2>Compte de résultat</h2><div class="scroll">${cr}</div><div class="mu" style="font-size:12px;margin-top:6px">Charges en négatif. Une variation de stock positive diminue les achats consommés.</div></div>
 <h2>À toi de calculer</h2><div class="card" id="steps">${x.steps.map((s,i)=>`<div class="step" id="st${i}"><b>${i+1}. ${esc(s.t)}</b><div class="row" style="margin-top:6px"><input class="f num" inputmode="decimal" id="in${i}" placeholder="Ta réponse"><button class="btn l" style="flex:none" onclick="chkStep('${id}',${i})">Vérifier</button></div><div id="fb${i}" style="font-size:13px;margin-top:4px"></div></div>`).join("")}
 <button class="btn g w" style="margin-top:8px" onclick="endEx('${id}')">Terminer et voir l'avis du banquier</button></div><div id="verd"></div>`;
 EXS={id,tries:{},ok:{}};window.scrollTo(0,0);
}
let EXS=null;
const num=v=>parseFloat(String(v).replace(/\s/g,"").replace(",","."));
function chkStep(id,i){
 const x=C.ex.find(e=>e.id===id), s=x.steps[i], v=num($("in"+i).value);
 if(isNaN(v)){toast("Saisis un nombre");return}
 const ok=Math.abs(v-s.v)<=Math.max(Math.abs(s.v)*0.02,0.6);
 EXS.tries[i]=(EXS.tries[i]||0)+1; if(ok&&EXS.tries[i]<=2)EXS.ok[i]=1;
 $("st"+i).className="step "+(ok?"ok":"ko");
 $("fb"+i).innerHTML=ok?`<span class="ok">Juste (${fmt(s.v,s.v%1?2:0)}).</span> <span class="mu">${esc(s.h)}</span>`:(EXS.tries[i]>=2?`<span class="ko">Réponse : ${fmt(s.v,s.v%1?2:0)}.</span> <span class="mu">${esc(s.h)}</span>`:`<span class="ko">Pas encore.</span> Vérifie la formule et réessaie.`);
}
function endEx(id){
 const x=C.ex.find(e=>e.id===id), n=x.steps.length, ok=Object.keys(EXS.ok).length, sc=Math.round(ok/n*200)/10;
 P.dep[id]=Math.max(P.dep[id]||0,sc); const s=(P.stat.depouil=P.stat.depouil||[0,0]);s[0]+=ok;s[1]+=n;
 P.hist.unshift({d:new Date().toISOString(),kind:"dep",title:"Dépouillement · "+x.t,ok,n,sc,per:{depouil:[ok,n]}});save();
 $("verd").innerHTML=`<div class="card"><div class="res"><div><b>${fmt(sc,1)}</b><small>Note /20</small></div><div><b>${ok}/${n}</b><small>Calculs justes</small></div><div><b>${sc>=14?"✅":"📖"}</b><small>${sc>=14?"Validé":"À retravailler"}</small></div></div></div>
 <div class="card lesson"><h4>L'avis du banquier</h4>${x.verdict}</div>
 <div class="card">${x.steps.map(s=>`<div class="pl"><span>${esc(s.t)}</span><b>${fmt(s.v,s.v%1?2:0)}</b></div>`).join("")}</div>`;
 $("verd").scrollIntoView({behavior:"smooth"});
}
const ANA_F=[["ca","Chiffre d'affaires HT"],["ach","Achats consommés et charges externes (y compris impôts et taxes)"],["pers","Charges de personnel"],["dot","Dotations nettes (dotations − reprises)"],["ff","Frais financiers"],["rn","Résultat net"],["ai","Actif immobilisé net"],["sto","Stocks"],["cli","Créances clients"],["acr","Autres créances"],["ta","Trésorerie-actif"],["cp","Capitaux propres"],["df","Dettes financières (moyen et long terme)"],["fou","Fournisseurs"],["adt","Dettes fiscales, sociales et autres"],["tp","Trésorerie-passif (découverts, crédits court terme)"],["ech","Échéances annuelles de crédits (capital + intérêts)"]];
function anaTool(){
 const v=LS.get("ana",{});
 $("s-dep").innerHTML=`<button class="back" onclick="R.dep()">‹ Dépouillement</button><h1 class="t">Analyser une liasse</h1>
 <div class="mu" style="margin:0 4px">Montants en millions de FCFA. Les saisies restent sur ce téléphone. N'y mets que des cas d'entraînement : aucune donnée réelle de client.</div>
 <div class="card" style="margin-top:10px">${ANA_F.map(f=>`<label class="lb">${f[1]}</label><input class="f num" inputmode="decimal" id="a_${f[0]}" value="${v[f[0]]??""}">`).join("")}
 <button class="btn g w" style="margin-top:12px" onclick="runAna()">Analyser</button></div><div id="anaout"></div>`;
}
function runAna(){
 const v={};ANA_F.forEach(f=>v[f[0]]=num($("a_"+f[0]).value)||0);LS.set("ana",v);
 const va=v.ca-v.ach, ebe=va-v.pers, caf=v.rn+v.dot, rs=v.cp+v.df, fr=rs-v.ai, bfr=v.sto+v.cli+v.acr-v.fou-v.adt, tn=v.ta-v.tp;
 const tb=v.ai+v.sto+v.cli+v.acr+v.ta, aut=v.cp/tb*100, gear=v.df/v.cp, dfc=v.df/caf, ffe=v.ff/ebe*100, dcl=v.cli/v.ca*360, cov=v.ech?caf/v.ech:null, tebe=ebe/v.ca*100, bfrj=bfr/v.ca*360;
 const L=(t,x,u,good,warn,txt)=>{const c=good?"var(--ok)":warn?"var(--warn)":"var(--ko)";return `<div class="pl"><span><span class="dot" style="background:${c}"></span>${t}<br><small class="mu">${txt}</small></span><b>${x}${u}</b></div>`};
 const chk=Math.abs((fr-bfr)-tn)>0.5?`<div class="warnbox">Contrôle : FR − BFR (${fmt(fr-bfr)}) ne donne pas la trésorerie nette (${fmt(tn)}). Un poste manque ou le bilan saisi n'est pas équilibré.</div>`:"";
 $("anaout").innerHTML=`<h2>Résultats</h2>${chk}<div class="card">
 ${L("Valeur ajoutée",fmt(va),"",va>0,false,"Production moins consommations externes")}
 ${L("EBE",fmt(ebe),"",tebe>=10,tebe>=5,"Taux d'EBE : "+fmt(tebe,1)+" % du CA")}
 ${L("CAF",fmt(caf),"",caf>0,false,"Résultat net + dotations nettes")}
 ${L("Fonds de roulement",fmt(fr),"",fr>0,false,fr>0?"Les immobilisations sont couvertes par des ressources stables":"Des immobilisations sont financées à court terme")}
 ${L("BFR",fmt(bfr)," ("+fmt(bfrj)+" j de CA)",bfr<=fr,bfrj<90,"Argent immobilisé dans le cycle")}
 ${L("Trésorerie nette",fmt(tn),"",tn>=0,tn>-0.1*v.ca,"Trésorerie-actif − trésorerie-passif")}
 ${L("Autonomie financière",fmt(aut,1)," %",aut>=30,aut>=20,"Capitaux propres / total bilan")}
 ${L("Gearing",fmt(gear,2),"",gear<=1,gear<=1.5,"Dettes financières / capitaux propres")}
 ${L("Dettes financières / CAF",fmt(dfc,1)," ans",dfc<=3,dfc<=4,"Années de CAF pour rembourser les dettes financières")}
 ${L("Frais financiers / EBE",fmt(ffe,1)," %",ffe<=20,ffe<=30,"Poids des frais financiers")}
 ${L("Délai clients (HT)",fmt(dcl)," j",dcl<=60,dcl<=90,"Créances clients / CA × 360")}
 ${cov!=null?L("Couverture des échéances",fmt(cov,2),"",cov>=1.5,cov>=1.2,"CAF / échéances annuelles (lecture prudente)"):""}
 </div><div class="note">Repères indicatifs, à adapter au secteur et à la politique de crédit de ta banque. Le vert ne dispense pas de l'analyse qualitative.</div>`;
 $("anaout").scrollIntoView({behavior:"smooth"});
}

/* ---------- OUTILS ---------- */
const TOOLS=[["amort","📅","Tableau d'amortissement","Annuités constantes, amortissement constant, in fine, différé"],["cap","💪","Capacité d'emprunt","Montant maximal finançable selon la CAF"],["teg","％","TEG et taux de l'usure","Coût réel d'un crédit avec frais et assurance"],["bfr","🔄","BFR normatif","Calibrer un découvert sur le cycle"],["gar","🛡️","Couverture des garanties","Valeur après décote et taux de couverture"],["cls","🚦","Classement d'une créance","Sain, douteux et provision minimale (BCEAO)"]];
R.tools=()=>{$("s-tools").innerHTML=`<h1 class="t">Calculateurs</h1><div class="mu" style="margin:0 4px">Les outils du quotidien du chargé d'affaires.</div><div class="card" style="margin-top:12px">${TOOLS.map(t=>`<div class="li" onclick="tool('${t[0]}')"><div class="ic">${t[1]}</div><div class="tx"><b>${t[2]}</b><span>${t[3]}</span></div></div>`).join("")}</div>`};
function F(id,lab,val,extra=""){return `<label class="lb">${lab}</label><input class="f num" inputmode="decimal" id="${id}" value="${val}" ${extra}>`}
function S(id,lab,opts){return `<label class="lb">${lab}</label><select class="f" id="${id}">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`}
function tool(k){
 const t=TOOLS.find(x=>x[0]===k); let h="";
 if(k==="amort") h=F("m","Montant (FCFA)","36000000")+F("r","Taux nominal annuel (%)","9")+F("d","Durée totale (mois)","48")+S("p","Périodicité",[[1,"Mensuelle"],[3,"Trimestrielle"],[6,"Semestrielle"],[12,"Annuelle"]])+S("mo","Mode",[["a","Annuités constantes"],["c","Amortissement constant du capital"],["f","In fine"]])+F("df","Différé (nombre de périodes, inclus dans la durée)","0")+S("dt","Type de différé",[["p","Partiel (intérêts payés)"],["t","Total (intérêts capitalisés)"]]);
 if(k==="cap") h=F("caf","CAF annuelle prévisionnelle (FCFA)","180000000")+F("ex","Échéances annuelles déjà en cours (FCFA)","95000000")+F("cv","Couverture minimale exigée (CAF / échéances)","1.5")+F("r","Taux annuel (%)","9")+F("y","Durée (années)","5");
 if(k==="teg") h=F("m","Montant du crédit (FCFA)","50000000")+F("r","Taux nominal annuel (%)","10")+F("d","Durée (mois)","36")+F("fr","Frais de dossier et commissions à l'octroi (FCFA)","750000")+F("as","Assurance obligatoire (% par an du capital initial)","0.5")+S("ty","Établissement",[["14","Banque (usure 14 %)"],["24","Établissement financier ou SFD (usure 24 %)"]]);
 if(k==="bfr") h=F("ca","Chiffre d'affaires annuel HT (FCFA)","1200000000")+F("dc","Délai clients (jours)","60")+F("ds","Stocks (jours de CA)","45")+F("ac","Achats en % du CA","65")+F("dfo","Délai fournisseurs (jours)","45")+S("tva","Appliquer la TVA à 18 % sur clients et fournisseurs",[["1","Oui"],["0","Non"]]);
 if(k==="gar") h=`<div id="gl"></div><button class="btn l w" style="margin-top:8px" onclick="addG()">+ Ajouter une garantie</button>`+F("enc","Encours à couvrir (FCFA)","160000000");
 if(k==="cls") h=S("ct","Contrepartie",[["e","Entreprise (hors PME/PMI)"],["p","PME/PMI (CA HT ≤ 1 milliard)"],["s","État de l'UMOA ou organisme public"],["d","Particulier ou autre"]])+F("j","Jours d'impayé (échéance la plus ancienne)","120")+S("ga","Couverture",[["0","Pas de garantie éligible"],["1","Garantie éligible au dispositif ou hypothèque de 1er rang"]])+F("mt","Mois écoulés depuis le passage en douteux (si déjà douteux)","0");
 $("s-tools").innerHTML=`<button class="back" onclick="R.tools()">‹ Calculateurs</button><h1 class="t">${t[1]} ${t[2]}</h1><div class="card">${h}<button class="btn g w" style="margin-top:12px" onclick="calc('${k}')">Calculer</button></div><div id="tout"></div>`;
 if(k==="gar"){GAR=[["Hypothèque de 1er rang",120000000,40],["Gage de véhicules",30000000,50]];drawG()}
 window.scrollTo(0,0);
}
let GAR=[];
function drawG(){$("gl").innerHTML=GAR.map((g,i)=>`<div class="step"><input class="f" value="${esc(g[0])}" onchange="GAR[${i}][0]=this.value"><div class="row" style="margin-top:6px"><input class="f num" inputmode="decimal" value="${g[1]}" onchange="GAR[${i}][1]=num(this.value)" placeholder="Valeur"><input class="f num" style="max-width:110px" inputmode="decimal" value="${g[2]}" onchange="GAR[${i}][2]=num(this.value)" placeholder="Décote %"></div></div>`).join("")+'<div class="mu" style="font-size:12px">Nom, valeur estimée, décote en %. Les décotes sont indicatives : applique celles de ta politique interne.</div>'}
function addG(){GAR.push(["Nouvelle garantie",0,30]);drawG()}
function schedule(C0,rate,n,p,mode,d,dt){
 const i=rate/100*p/12, rows=[]; let K=C0;
 for(let t=1;t<=d;t++){const it=K*i; if(dt==="t"){K+=it;rows.push([t,0,0,0,K])}else rows.push([t,it,0,it,K])}
 const m=n-d, A=mode==="a"?(i?K*i/(1-Math.pow(1+i,-m)):K/m):0, Ac=K/m;
 for(let t=1;t<=m;t++){const it=K*i; let cap=mode==="a"?A-it:mode==="c"?Ac:(t===m?K:0); K-=cap; rows.push([d+t,it,cap,it+cap,Math.max(K,0)])}
 return rows;
}
function irr(flows){let lo=0,hi=1;const npv=r=>flows.reduce((s,f,t)=>s+f/Math.pow(1+r,t),0);for(let k=0;k<200;k++){const mid=(lo+hi)/2;npv(mid)>0?hi=mid:lo=mid}return (lo+hi)/2}
function calc(k){
 const g=id=>num($(id).value); let o="";
 if(k==="amort"){const p=+$("p").value,n=Math.round(g("d")/p),d=Math.min(Math.max(0,Math.round(g("df"))),n-1),rows=schedule(g("m"),g("r"),n,p,$("mo").value,d,$("dt").value);
  const ti=rows.reduce((s,r)=>s+r[1],0), first=rows[d]?rows[d][3]:0;
  o=`<div class="card"><div class="res"><div><b>${fmt(first)}</b><small>1re échéance après différé</small></div><div><b>${fmt(ti)}</b><small>Total des intérêts</small></div><div><b>${n}</b><small>Échéances</small></div></div></div>
  <div class="card scroll"><table class="t"><tr><th>N°</th><th class="n">Intérêts</th><th class="n">Capital</th><th class="n">Échéance</th><th class="n">Restant dû</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td class="n">${fmt(r[1])}</td><td class="n">${fmt(r[2])}</td><td class="n">${fmt(r[3])}</td><td class="n">${fmt(r[4])}</td></tr>`).join("")}</table></div>`}
 if(k==="cap"){const room=g("caf")/g("cv")-g("ex"),i=g("r")/1200,n=g("y")*12,mens=room/12,amt=room>0?(i?mens*(1-Math.pow(1+i,-n))/i:mens*n):0;
  o=`<div class="card"><div class="res"><div><b>${fmt(Math.max(room,0))}</b><small>Échéances annuelles nouvelles possibles</small></div><div><b>${fmt(amt)}</b><small>Montant maximal empruntable</small></div><div><b>${fmt(g("caf")/Math.max(g("ex"),1),2)}</b><small>Couverture actuelle</small></div></div></div>
  <div class="note">${room>0?`Avec une couverture exigée de ${fmt(g("cv"),2)}, le client peut supporter environ ${fmt(mens)} FCFA de mensualités nouvelles. Teste aussi un scénario où la CAF baisse de 20 %.`:"La CAF ne couvre pas déjà les échéances existantes avec la marge exigée : pas de capacité d'endettement supplémentaire sans renforcer les fonds propres ou réaménager la dette."}</div>`}
 if(k==="teg"){const M=g("m"),n=Math.round(g("d")),i=g("r")/1200,A=i?M*i/(1-Math.pow(1+i,-n)):M/n,ins=M*g("as")/1200,fl=[M-g("fr")];for(let t=0;t<n;t++)fl.push(-(A+ins));
  const im=irr(fl),tp=im*1200,ta=(Math.pow(1+im,12)-1)*100,u=+$("ty").value,okp=tp<=u&&ta<=u;
  o=`<div class="card"><div class="res"><div><b>${fmt(tp,2)} %</b><small>TEG (taux proportionnel)</small></div><div><b>${fmt(ta,2)} %</b><small>Taux actuariel annuel</small></div><div><b class="${okp?"ok":"ko"}">${okp?"Conforme":"Usuraire"}</b><small>Plafond ${u} %</small></div></div></div>
  <div class="note">Mensualité hors assurance : ${fmt(A)} FCFA ; assurance : ${fmt(ins)} FCFA par mois. Le TEG intègre les frais, commissions et assurances liés à l'octroi. ${okp?"":"Au-dessus du taux de l'usure, le crédit ne peut pas être accordé à ces conditions : baisse le taux ou les frais."}</div>`}
 if(k==="bfr"){const ca=g("ca"),t=$("tva").value==="1"?1.18:1,cli=ca*t*g("dc")/360,sto=ca*g("ds")/360,fou=ca*g("ac")/100*t*g("dfo")/360,b=cli+sto-fou;
  o=`<div class="card"><table class="t"><tr><td>Créances clients</td><td class="n">${fmt(cli)}</td></tr><tr><td>Stocks</td><td class="n">${fmt(sto)}</td></tr><tr><td>− Dettes fournisseurs</td><td class="n">${fmt(fou)}</td></tr><tr class="tot"><td>BFR normatif</td><td class="n">${fmt(b)}</td></tr></table>
  <div class="note" style="margin-top:10px">Soit ${fmt(b/ca*360)} jours de chiffre d'affaires. La part du BFR non couverte par le fonds de roulement est le besoin à financer à court terme, de préférence par des produits qui se dénouent (escompte, avance sur créances), le découvert couvrant les décalages.</div></div>`}
 if(k==="gar"){const enc=g("enc"),tot=GAR.reduce((s,x)=>s+(x[1]||0)*(1-(x[2]||0)/100),0);
  o=`<div class="card">${GAR.map(x=>`<div class="pl"><span>${esc(x[0])}<br><small class="mu">${fmt(x[1])} − ${fmt(x[2])} %</small></span><b>${fmt((x[1]||0)*(1-(x[2]||0)/100))}</b></div>`).join("")}
  <div class="res" style="margin-top:10px"><div><b>${fmt(tot)}</b><small>Valeur après décote</small></div><div><b class="${tot>=enc?"ok":"ko"}">${fmt(tot/enc*100,0)} %</b><small>Taux de couverture</small></div><div><b>${fmt(Math.max(enc-tot,0))}</b><small>Part non couverte</small></div></div></div>
  <div class="note">Une caution personnelle n'a de valeur que si la caution est solvable : évalue son patrimoine à part. Et une garantie ne remplace pas la capacité de remboursement.</div>`}
 if(k==="cls"){const ct=$("ct").value,j=g("j"),cov=$("ga").value==="1",mt=g("mt"),lim=(ct==="p"||ct==="s")?180:90,dou=j>lim||mt>0;
  let prov="Aucune";
  if(dou){if(ct==="s")prov="Facultatif (États et organismes publics de l'UMOA)";else if(cov)prov=mt<24?"Facultatif (deux premières années)":mt<36?"Au moins 50 % (troisième année)":"100 % (à partir de la quatrième année)";else prov=mt<3?"Au moins 20 % (au transfert)":mt<9?"Au moins 50 % (trois mois après)":"100 % (neuf mois après)"}
  o=`<div class="card"><div class="res"><div><b class="${dou?"ko":"ok"}">${dou?"Douteuse":"Saine"}</b><small>Classement</small></div><div><b>${lim} j</b><small>Seuil d'impayé</small></div><div><b style="font-size:13px">${prov}</b><small>Provision minimale</small></div></div></div>
  <div class="note">Instruction BCEAO n°026-11-2016. ${dou?"Attention à la contagion : tous les encours et engagements hors bilan du client sont déclassés, sauf l'escompte commercial et la clientèle de détail. Les intérêts impayés sont dépréciés en totalité.":"Une créance saine peut être déclassée avant le seuil si la situation du débiteur laisse craindre une perte probable (procédure collective, difficultés graves)."} Au-delà du cinquième exercice suivant le passage en douteux, une créance non recouvrée passe en perte.</div>`}
 $("tout").innerHTML=o; $("tout").scrollIntoView({behavior:"smooth"});
}

/* ---------- PROFIL ---------- */
R.me=()=>{
 const g=gaps();
 $("s-me").innerHTML=`<h1 class="t">Mon profil</h1>
 <div class="card"><label class="lb">Prénom (affiché dans l'arène)</label><div class="row"><input class="f" id="nm" value="${esc(P.name)}"><button class="btn" style="flex:none" onclick="P.name=$('nm').value.trim().slice(0,30);save();toast('Enregistré')">OK</button></div>
 <div class="pl" style="margin-top:10px"><span>Niveau</span><b>${esc(P.level||"Non évalué")}</b></div><div class="pl"><span>Moyenne récente</span><b>${avg()==null?"–":fmt(avg(),1)+"/20"}</b></div><div class="pl"><span>Série de leçons du jour</span><b>${P.streak||0} jour(s)</b></div></div>
 <h2>Mes résultats par module</h2><div class="card">${C.mods.map(m=>{const s=P.stat[m.id];return `<div class="pl"><span>${m.ic} ${esc(m.t)}</span><b>${s?Math.round(s[0]/s[1]*100)+" %":"–"}</b></div>`}).join("")}</div>
 ${g.length?`<div class="warnbox">Lacunes repérées : ${g.map(x=>esc(x.m.t)).join(", ")}. Les cours de rattrapage sont sur l'accueil.</div>`:""}
 <h2>Données</h2><div class="card"><div class="mu" style="font-size:13px">Tout est enregistré sur ce téléphone, rien n'est envoyé ailleurs, sauf tes réponses pendant une compétition dans l'arène et, si tu as rejoint une promotion, ton prénom, ton avancement (leçons lues) et tes réponses aux tests de fin de module pour ton formateur.</div>
 <button class="btn l w" style="margin-top:10px" onclick="if(confirm('Effacer toute ta progression ?')){localStorage.removeItem('cre-p');location.reload()}">Remettre à zéro</button></div>
 <div class="mu" style="text-align:center;font-size:12px;margin:12px">CREDERE version ${VERSION} · contenu du ${C.u.split("-").reverse().join("/")}</div>`;
};

load();
