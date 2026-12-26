const K="mf-v1.1.2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(["./","index.html","commande.html","config.js?v=1.1.2","app.js?v=1.1.2","manifest.json","logo.png","wave-om.jpg","icon-192.png","html2pdf.bundle.min.js"]).catch(()=>{})));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("mf-")&&k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 const same=u.origin===location.origin;
 if(!same&&!/fonts\.(googleapis|gstatic)\.com/.test(u.host))return;
 if(!same){e.respondWith(caches.open(K).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r;}))));return;}
 const fresh=/\.(html|js|json|css)$/.test(u.pathname)||u.pathname.endsWith("/")||e.request.mode==="navigate";
 e.respondWith(fetch(e.request,{cache:fresh?"no-store":"default"}).then(r=>{if(r.ok){const c=r.clone();caches.open(K).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
