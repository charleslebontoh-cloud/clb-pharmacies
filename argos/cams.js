// ARGOS · caméras publiques en direct (sources officielles uniquement).
// Chaque source est une agence publique ou un service qui publie ses caméras pour être vues.
// Aucune caméra privée mal protégée, aucun flux non destiné au public.

export const CAT = {
  all: ['🌐', 'Tout'], fav: ['⭐', 'Favoris'], live: ['🔴', 'Vidéo en direct'], golden: ['🌅', 'Soleil qui se lève ou se couche'], city: ['🏙️', 'Ville'], traffic: ['🚗', 'Trafic'], beach: ['🏖️', 'Plage'],
  harbor: ['⚓', 'Port'], airport: ['✈️', 'Aéroport'], mountain: ['🏔️', 'Montagne'], sport: ['🏟️', 'Stade'], meteo: ['🌦️', 'Météo'], nature: ['🌿', 'Nature']
};
// correspondance des catégories Windy -> filtres ARGOS
const WINDY_CAT = { city: 'city', square: 'city', building: 'city', traffic: 'traffic', beach: 'beach', coast: 'beach', island: 'beach', harbor: 'harbor', airport: 'airport', mountain: 'mountain', resort: 'mountain', sportArea: 'sport', golf: 'sport', pool: 'sport', meteo: 'meteo', observatory: 'meteo', landscape: 'nature', lake: 'nature', forest: 'nature', park: 'nature', water: 'nature', underwater: 'nature', camping: 'nature' };

export const SOURCES = [
  { id: 'nyc', name: 'NYC DOT · New York', note: 'Caméras de circulation de la ville de New York, image rafraîchie toutes les 2 à 3 secondes.', every: 3 },
  { id: 'tfl', name: 'Transport for London · JamCams', note: 'Caméras de circulation de Londres : courte vidéo et image mises à jour toutes les quelques minutes (Open Government Licence).', every: 120 },
  { id: 'sg', name: 'LTA · Singapour', note: 'Caméras routières de l\'Autorité des transports terrestres, image toutes les minutes (Singapore Open Data Licence).', every: 60 },
  { id: 'fi', name: 'Digitraffic · Finlande', note: 'Caméras météo des routes finlandaises, image toutes les 10 minutes (CC BY 4.0).', every: 600 },
  { id: 'dgt', eu: true, name: 'DGT · Espagne', note: 'Caméras de trafic des routes espagnoles de la Direction générale du trafic, image toutes les quelques minutes (CC BY, nap.dgt.es).', every: 300 },
  { id: 'mad', eu: true, name: 'Ville de Madrid', note: 'Caméras de trafic de la ville de Madrid, image toutes les 10 minutes (données ouvertes de l\'Ayuntamiento de Madrid).', every: 600 },
  { id: 'lyon', eu: true, name: 'Métropole de Lyon · Criter', note: 'Caméras web du trafic de Lyon, image toutes les minutes (Licence Ouverte 2.0).', every: 60 },
  { id: 'frod', eu: true, name: 'Villes de France · données ouvertes', note: 'Webcams publiées par des villes françaises sur data.gouv.fr sous licence ouverte.', every: 120 },
  { id: 'caltrans', eu: true, name: 'Caltrans · Californie', note: 'Caméras des autoroutes de Californie, image toutes les quelques minutes (département des transports de Californie).', every: 300 },
  { id: 'usdot', eu: true, name: 'États-Unis · transports des États', note: 'Caméras publiques des départements des transports américains, liste OpenTrafficCamMap (licence MIT).', every: 60 },
  { id: 'nz', eu: true, name: 'NZTA · Nouvelle-Zélande', note: 'Caméras des routes de Nouvelle-Zélande (Waka Kotahi NZ Transport Agency).', every: 60 },
  { id: 'hk', eu: true, name: 'Transport Department · Hong Kong', note: 'Images des caméras de trafic de Hong Kong, toutes les 2 minutes (DATA.GOV.HK).', every: 120 },
  { id: 'otcm', eu: true, name: 'Autres pays · OpenTrafficCamMap', note: 'Caméras routières publiques d\'autres pays, liste ouverte OpenTrafficCamMap (licence MIT).', every: 60 },
  { id: 'windy', name: 'Windy Webcams · monde entier', note: 'Des dizaines de milliers de webcams publiques (villes, plages, ports, montagnes…), avec une clé gratuite.', every: 600 }
];

export function makeCams(ctx) {
  const { getJSON, LS, dist, esc } = ctx;
  const all = new Map();          // id -> caméra
  const dead = LS.get('deadCams', {}); // id -> date du dernier échec
  const favs = new Set(LS.get('favCams', []));
  const counts = {};
  const isDead = id => dead[id] && Date.now() - dead[id] < 6 * 3600e3;
  function markDead(id) { dead[id] = Date.now(); LS.set('deadCams', dead); }
  function markAlive(id) { if (dead[id]) { delete dead[id]; LS.set('deadCams', dead); } }
  function add(c) { if (!Number.isFinite(c.lat) || !Number.isFinite(c.lon)) return; all.set(c.id, c); }
  function toggleFav(id) { favs.has(id) ? favs.delete(id) : favs.add(id); LS.set('favCams', [...favs]); LS.set('favData', [...favs].map(f => all.get(f)).filter(Boolean)); return favs.has(id); }
  // favoris gardés même si la source n'est pas encore chargée
  for (const c of LS.get('favData', [])) if (c && c.id) all.set(c.id, c);

  const loaders = {
    async nyc() {
      const d = await getJSON('https://webcams.nyctmc.org/api/cameras', { key: 'cam:nyc', timeout: 25000 });
      let n = 0;
      for (const c of d) { if (String(c.isOnline) === 'false') continue; add({ id: 'nyc:' + c.id, src: 'nyc', title: c.name, lat: +c.latitude, lon: +c.longitude, city: 'New York', country: 'États-Unis', cats: ['traffic', 'city'], img: c.imageUrl || `https://webcams.nyctmc.org/api/cameras/${c.id}/image`, every: 3, bust: true }); n++; }
      return n;
    },
    async tfl() {
      const d = await getJSON('https://api.tfl.gov.uk/Place/Type/JamCam', { key: 'cam:tfl', timeout: 30000 });
      let n = 0;
      for (const p of d) {
        const props = Object.fromEntries((p.additionalProperties || []).map(a => [a.key, a.value]));
        if (props.available === 'false') continue;
        add({ id: 'tfl:' + p.id, src: 'tfl', title: p.commonName, lat: p.lat, lon: p.lon, city: 'Londres', country: 'Royaume-Uni', cats: ['traffic', 'city'], img: props.imageUrl, video: props.videoUrl, every: 120, bust: true }); n++;
      }
      return n;
    },
    async sg() {
      const d = await getJSON('https://api.data.gov.sg/v1/transport/traffic-images', { key: 'cam:sg', timeout: 20000 });
      let n = 0;
      for (const c of d.items?.[0]?.cameras || []) { add({ id: 'sg:' + c.camera_id, src: 'sg', title: 'Caméra routière ' + c.camera_id, lat: c.location.latitude, lon: c.location.longitude, city: 'Singapour', country: 'Singapour', cats: ['traffic'], img: c.image, every: 60, t: Date.parse(c.timestamp) }); n++; }
      return n;
    },
    // Espagne et France : liste officielle rassemblée chaque jour par le dépôt, images servies par leurs éditeurs
    async eu() {
      const d = await getJSON(new URL('./data/cams-eu.json?d=' + new Date().toISOString().slice(0, 10), location.href).href, { key: 'cam:eu', timeout: 30000 });
      const n = {};
      for (const c of d.cams || []) { if (typeof c.city === 'string' && c.city.startsWith('{')) c.city = (/'name': '([^']+)'/.exec(c.city) || [])[1] || ''; add(c); n[c.src] = (n[c.src] || 0) + 1; }
      for (const k of Object.keys(n)) counts[k] = n[k];
      return 0;
    },
    async fi() {
      const d = await getJSON('https://tie.digitraffic.fi/api/weathercam/v1/stations', { key: 'cam:fi', timeout: 30000 });
      let n = 0;
      for (const f of d.features || []) {
        const p = f.properties || {}; if (p.collectionStatus && p.collectionStatus !== 'GATHERING') continue;
        const presets = (p.presets || []).filter(x => x.inCollection !== false); const pr = presets[0]; if (!pr) continue;
        const [lon, lat] = f.geometry.coordinates;
        const nm = (p.name || ('Caméra ' + p.id)).replace(/_/g, ' ').replace(/^(vt|kt|st|mt)(\d+)\s+/i, (m, x, n) => 'Route ' + n + ' · ');
        add({ id: 'fi:' + pr.id, src: 'fi', title: nm, lat, lon, city: '', country: 'Finlande', cats: ['traffic', 'meteo'], img: `https://weathercam.digitraffic.fi/${pr.id}.jpg`, every: 600, bust: true, alt: presets.slice(1, 4).map(x => `https://weathercam.digitraffic.fi/${x.id}.jpg`) }); n++;
      }
      return n;
    }
  };

  async function loadOpen() {
    const res = await Promise.allSettled(Object.entries(loaders).map(async ([k, f]) => { counts[k] = await f(); }));
    return res;
  }
  // Windy : clé personnelle gratuite. Liste mondiale des plus regardées + recherche autour d'un point.
  function windyMap(w) {
    const cats = [...new Set((w.categories || []).map(c => WINDY_CAT[c.id || c]).filter(Boolean))];
    const pl = w.player || {};
    return { id: 'windy:' + (w.webcamId || w.id), src: 'windy', title: w.title, lat: w.location?.latitude, lon: w.location?.longitude, city: w.location?.city, country: w.location?.country, cats: cats.length ? cats : ['city'], img: w.images?.current?.preview || w.images?.current?.thumbnail, player: pl.live || pl.day || pl.lifetime, liveVideo: !!pl.live, page: w.urls?.detail, every: 600, viewCount: w.viewCount, at: Date.now() };
  }
  async function windy(params, key) {
    if (!key) return [];
    const d = await getJSON(`https://api.windy.com/webcams/api/v3/webcams?${params}&include=images,location,player,urls,categories&lang=fr`, { key: 'cam:windy', headers: { 'x-windy-api-key': key }, timeout: 20000, gap: 400 });
    const list = (d.webcams || []).filter(w => !w.status || w.status === 'active').map(windyMap).filter(c => Number.isFinite(c.lat));
    list.forEach(add); counts.windy = [...all.values()].filter(c => c.src === 'windy').length;
    return list;
  }
  async function windyPopular(key) {
    if (!key) return;
    const c = LS.get('windyPop', null);
    if (c && Date.now() - c.at < 3600e3) { c.list.forEach(add); counts.windy = c.list.length; return; }
    const out = [];
    for (let off = 0; off < 250; off += 50) { try { out.push(...await windy(`sortKey=popularity&sortDirection=desc&limit=50&offset=${off}`, key)); } catch { break; } }
    LS.set('windyPop', { at: Date.now(), list: out.map(({ img, ...r }) => r) });
  }
  async function windyNear(lat, lon, km, key, cat) {
    const w = cat && cat !== 'all' && cat !== 'fav' && cat !== 'live' ? '&categories=' + Object.entries(WINDY_CAT).filter(([, v]) => v === cat).map(([k]) => k).join(',') : '';
    return windy(`nearby=${lat.toFixed(4)},${lon.toFixed(4)},${Math.max(5, Math.min(250, Math.round(km)))}&limit=50${w}`, key);
  }

  // une vraie vidéo en direct passe avant une photo : elle compte comme 5 fois plus proche
  const isVideo = c => !!(c.hls || c.liveVideo || c.every <= 5);
  // lieux de vie (plages, parcs, places, ports, centres-villes) avant les autoroutes
  const SCENIC = /beach|plage|playa|praia|park|parc|parque|jard|garden|plaza|square|place |piazza|harbou?r|marina|pier|port |puerto|bay\b|baie|bahia|waikiki|kalakaua|kuhio|downtown|centre|centro|center|old town|skyline|promenade|boardwalk|lake|lac |river|cathedral|catedral|gran via|sol\b|cibeles|callao|retiro|castellana|trafalgar|piccadilly|westminster|tower bridge|bellecour|confluence|vieux|central|victoria|tsim sha tsui|causeway|wan chai|mong kok|seafront|coast|ocean|sea\b/i;
  const CITY_SRC = new Set(['mad', 'tfl', 'hk', 'lyon', 'nyc', 'sg', 'frod']);
  function scenic(c) {
    if (c.cats?.some(k => ['beach', 'city', 'port', 'mountain', 'nature', 'landmark'].includes(k)) && c.src === 'windy') return 3;
    const t = c.title || '';
    if (/\b(I-\d|SR[- ]?\d|US[- ]?\d|H-\d|Hwy|Rte|Route \d|A-\d|AP-\d|N-\d|M-?\d|km \d|NB|SB|EB|WB)\b|_[A-Z]{2,3}\d{2,3}_|\b[A-Z]{3}-\d{2,3}-|Viaduct|Interchange|Freeway|Expressway|Overcross|Onr|Offr/i.test(t)) return /beach|playa|plage|pier|waikiki|bay\b|ocean|coast|PCH/i.test(t) ? 1.6 : 0.8;
    if (SCENIC.test(t)) return 3;
    if (CITY_SRC.has(c.src) || (c.src === 'usdot' && c.city === 'Hawaii')) return 2;
    return 1;
  }
  const rank = c => (isVideo(c) ? 5 : 1) * scenic(c);
  function list({ lat, lon, cat = 'all', q = '', max = 60 } = {}) {
    let arr = [...all.values()].filter(c => !isDead(c.id));
    if (cat === 'fav') arr = arr.filter(c => favs.has(c.id));
    else if (cat === 'live') arr = arr.filter(c => c.liveVideo || c.hls || c.every <= 5 || c.video).sort((a, b) => (b.hls || b.liveVideo ? 1 : 0) - (a.hls || a.liveVideo ? 1 : 0));
    else if (cat !== 'all') arr = arr.filter(c => c.cats?.includes(cat));
    if (q) { const k = q.toLowerCase(); arr = arr.filter(c => (c.title + ' ' + (c.city || '') + ' ' + (c.country || '')).toLowerCase().includes(k)); }
    if (Number.isFinite(lat)) { for (const c of arr) c._d = dist(lat, lon, c.lat, c.lon); arr.sort((a, b) => a._d / rank(a) - b._d / rank(b)); }
    else arr.sort((a, b) => rank(b) - rank(a));
    return arr.slice(0, max);
  }
  // URL d'image toujours fraîche
  function imgUrl(c, i = 0, fast = 0) {
    const u = i && c.alt?.[i - 1] ? c.alt[i - 1] : c.img; if (!u) return '';
    if (!c.bust) return u; return u + (u.includes('?') ? '&' : '?') + 'argos=' + Math.floor(Date.now() / 1000 / Math.max(2, fast || c.every));
  }
  async function refreshSg() { try { await loaders.sg(); } catch {} }
  function cadence(c) { return c.liveVideo || c.hls ? 'vidéo en direct' : c.video ? 'vidéo courte · ' + humanEvery(c.every) : 'image · ' + humanEvery(c.every); }
  function humanEvery(s) { return s < 60 ? 'toutes les ' + s + ' s' : s < 3600 ? 'toutes les ' + Math.round(s / 60) + ' min' : 'toutes les heures'; }
  const srcName = id => SOURCES.find(s => s.id === id)?.name || id;
  return { isVideo, scenic, rank, all, favs, counts, list, loadOpen, windyPopular, windyNear, imgUrl, refreshSg, markDead, markAlive, isDead, toggleFav, cadence, srcName, deadCount: () => Object.values(dead).filter(t => Date.now() - t < 6 * 3600e3).length };
}
