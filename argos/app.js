// ARGOS 1.4.0 · L'œil du monde, en direct (données publiques uniquement)
// Globe : CesiumJS (sans compte Cesium ion). Orbites : satellite.js dans un worker.
import { PLACES, findPlaces, placeByName, countrySuggest, AIRLINES } from './geo.js?v=1.7.3';
import { makeCams, CAT as CAMCAT, SOURCES } from './cams.js?v=1.7.3';
import { TV_URL, parseM3U, fixList, frCountry, playHls, youtubeEmbed } from './tv.js?v=1.7.3';

const VERSION = '1.7.3';
// Si CesiumJS n'a pas pu se charger (réseau lent, CDN injoignable), l'appli démarre quand même sans globe.
const HAVE_CESIUM = !!window.Cesium;
const C = window.Cesium || stub();
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RAD = Math.PI / 180;
const LS = {
  get(k, d) { try { const v = localStorage.getItem('argos.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('argos.' + k, JSON.stringify(v)); } catch {} }
};
const ABIDJAN = { lat: 5.3364, lon: -4.0267, h: 20, name: 'Abidjan', src: 'défaut' };

// ---------- état ----------
const S = {
  layers: Object.assign({ sat: true, iss: true, air: true, quake: true, events: true, cata: true, launches: true, ships: false, cams: true, aurora: false, radar: false, news: true, firms: false, me: true }, LS.get('layers', {})),
  theme: LS.get('theme', 'light'),
  style: LS.get('style', LS.get('theme', 'light') === 'light' ? 'hd' : 'night'),
  sats: Object.assign({ stations: true, visual: true, gnss: true, weather: true, science: false, geo: false, recent: true, starlink: false, oneweb: false, active: false }, LS.get('satGroups', {})),
  loc: LS.get('loc', null) || { ...ABIDJAN },
  keys: LS.get('keys', { windy: '', firms: '' }),
  alerts: Object.assign({ on: true, iss: true, quake: 6, launch: true, sqk: true, kp: 7, news: true }, LS.get('alerts', {})),
  units: LS.get('units', 'm'),
  perf: LS.get('perf', false),
  selected: null, follow: null, tab: 'globe'
};
const save = () => { LS.set('layers', S.layers); LS.set('style', S.style); LS.set('satGroups', S.sats); LS.set('keys', S.keys); LS.set('alerts', S.alerts); LS.set('units', S.units); LS.set('perf', S.perf); };

// ---------- petits outils ----------
const status = {}; // état des sources : ok | err | load
function setStatus(k, v, msg) { status[k] = { v, msg, at: Date.now() }; renderChips(); }
const pace = {}; // délai minimal entre deux requêtes vers un même hôte
async function getJSON(url, { timeout = 20000, key, headers, text = false, method, body, gap = 0 } = {}) {
  const host = new URL(url).host;
  if (gap) { const w = (pace[host] || 0) + gap - Date.now(); if (w > 0) await sleep(w); pace[host] = Date.now(); }
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), timeout);
  try {
    if (key) setStatus(key, 'load');
    const r = await fetch(url, { signal: ctl.signal, headers, method, body, cache: 'no-store' });
    if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
    const d = text ? await r.text() : await r.json();
    if (key) setStatus(key, 'ok');
    return d;
  } catch (e) {
    if (key) setStatus(key, 'err', e.name === 'AbortError' ? 'délai dépassé' : (e.message || 'erreur réseau'));
    throw e;
  } finally { clearTimeout(tm); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const fmtT = (t, sec = true) => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: sec ? '2-digit' : undefined, timeZone: 'Africa/Abidjan' });
const fmtD = t => new Date(t).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Abidjan' });
const fmtDT = t => fmtD(t) + ' ' + fmtT(t, false);
const ago = t => { const s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'il y a ' + s + ' s'; if (s < 3600) return 'il y a ' + Math.round(s / 60) + ' min'; if (s < 86400) return 'il y a ' + Math.round(s / 3600) + ' h'; return 'il y a ' + Math.round(s / 86400) + ' j'; };
const until = t => { let s = Math.round((t - Date.now()) / 1000); const neg = s < 0; s = Math.abs(s); const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; const str = d ? `${d} j ${h} h` : h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min ${String(x).padStart(2, '0')} s`; return neg ? 'il y a ' + str : 'dans ' + str; };
const alt = m => S.units === 'ft' ? Math.round(m / 0.3048).toLocaleString('fr-FR') + ' ft' : Math.round(m).toLocaleString('fr-FR') + ' m';
const kmh = kn => Math.round(kn * 1.852).toLocaleString('fr-FR') + ' km/h';
const card8 = d => ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(((d % 360) + 360) % 360 / 45) % 8];
function dist(lat1, lon1, lat2, lon2) { const R = 6371, dLa = (lat2 - lat1) * RAD, dLo = (lon2 - lon1) * RAD; const a = Math.sin(dLa / 2) ** 2 + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(a)); }
function dest(lat, lon, brg, km) { const R = 6371, d = km / R, b = brg * RAD, p1 = lat * RAD, l1 = lon * RAD; const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(b)); const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2)); return [p2 / RAD, ((l2 / RAD + 540) % 360) - 180]; }
function lookAngles(o, lat, lon, h) {
  // azimut / élévation d'un point vu depuis l'observateur (repère local ENU)
  const P = C.Cartesian3.fromDegrees(lon, lat, h), O = C.Cartesian3.fromDegrees(o.lon, o.lat, o.h || 0);
  const enu = C.Transforms.eastNorthUpToFixedFrame(O); const inv = C.Matrix4.inverseTransformation(enu, new C.Matrix4());
  const v = C.Matrix4.multiplyByPoint(inv, P, new C.Cartesian3()); const r = C.Cartesian3.magnitude(v);
  return { az: (Math.atan2(v.x, v.y) / RAD + 360) % 360, el: Math.asin(v.z / r) / RAD, range: r / 1000 };
}

// ---------- IndexedDB (cache des orbites) ----------
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('argos', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  return {
    async get(k) { try { const db = await open(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); }); } catch { return undefined; } },
    async set(k, v) { try { const db = await open(); db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch {} }
  };
})();

// ---------- toasts et alertes ----------
const alertsLog = LS.get('alertsLog', []);
function toast(e, title, sub = '', cls = '', ms = 6000, onClick) {
  const d = document.createElement('div'); d.className = 'toast glass ' + cls;
  d.innerHTML = `<span class="e">${e}</span><div><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
  if (onClick) d.onclick = () => { onClick(); d.remove(); };
  $('#toasts').prepend(d); setTimeout(() => d.remove(), ms);
}
const seenAlerts = new Set(LS.get('seenAlerts', []));
function alertOnce(id, e, title, sub, onClick, red = false) {
  if (seenAlerts.has(id)) return; seenAlerts.add(id); LS.set('seenAlerts', [...seenAlerts].slice(-400));
  alertsLog.unshift({ id, e, title, sub, t: Date.now() }); alertsLog.length = Math.min(alertsLog.length, 60); LS.set('alertsLog', alertsLog);
  updateAlertBadge();
  if (!S.alerts.on) return;
  toast(e, title, sub, red ? 'red' : '', 9000, onClick);
  if ('Notification' in window && Notification.permission === 'granted' && document.visibilityState !== 'visible') {
    navigator.serviceWorker?.ready.then(r => r.showNotification('ARGOS · ' + title, { body: sub, icon: 'icon-192.png', tag: id })).catch(() => {});
  }
}
let unread = LS.get('unread', 0);
function updateAlertBadge(reset) { if (reset) unread = 0; else unread++; LS.set('unread', unread); const i = $('#alertN'); i.textContent = unread > 99 ? '99+' : unread; i.style.display = unread ? 'block' : 'none'; }

// ---------- globe ----------
C.Ion.defaultAccessToken = '';
// Si l'appareil n'a pas de WebGL, le globe est remplacé par un objet neutre : caméras et télé marchent quand même.
const NOGL = (() => { try { const c = document.createElement('canvas'); return !(c.getContext('webgl2') || c.getContext('webgl')); } catch { return true; } })();
function stub() { const f = function () { return P; }; const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => NaN : k === 'then' ? undefined : k === 'length' ? 0 : P, set: () => true, apply: () => P, construct: () => P }); return P; }
let viewer = null, globeOk = HAVE_CESIUM && !NOGL;
if (globeOk) { try { viewer = new C.Viewer('globe', {
  baseLayer: false, animation: false, timeline: false, geocoder: false, homeButton: false, sceneModePicker: false,
  baseLayerPicker: false, navigationHelpButton: false, fullscreenButton: false, infoBox: false, selectionIndicator: false,
  creditContainer: document.getElementById('credits'), shouldAnimate: true,
  contextOptions: { webgl: { powerPreference: 'high-performance' } }
}); } catch (e) { globeOk = false; document.querySelectorAll('.cesium-widget-errorPanel').forEach(x => x.remove()); } }
if (!globeOk) viewer = stub();
const scene = viewer.scene, globe = scene.globe, camera = viewer.camera;
globe.enableLighting = true; globe.showGroundAtmosphere = true; globe.baseColor = C.Color.fromCssColorString('#06101f');
globe.maximumScreenSpaceError = 2.5; globe.tileCacheSize = 300;
scene.fog.enabled = true; scene.backgroundColor = C.Color.BLACK;
// thème : clair (fond blanc, globe photo sur ciel clair) ou sombre (espace noir)
function applyTheme() {
  const light = S.theme !== 'dark';
  document.documentElement.classList.toggle('light', light);
  const m = document.getElementById('themeColor'); if (m) m.content = light ? '#F3F6FA' : '#0B1A27';
  if (!globeOk) return;
  scene.backgroundColor = light ? C.Color.fromCssColorString('#E4EDF7') : C.Color.BLACK;
  if (scene.skyBox) scene.skyBox.show = !light;
  if (scene.sun) scene.sun.show = !light;
  if (scene.moon) scene.moon.show = !light;
  globe.baseColor = C.Color.fromCssColorString(light ? '#C9D7E6' : '#06101f');
}
applyTheme();
scene.screenSpaceCameraController.minimumZoomDistance = 300;
viewer.useBrowserRecommendedResolution = false;
function applyPerf() { const dpr = window.devicePixelRatio || 1; viewer.resolutionScale = S.perf ? Math.min(1, 1.2 / dpr) : Math.min(1, 2.2 / dpr); }
applyPerf();
camera.setView({ destination: C.Cartesian3.fromDegrees(S.loc.lon - 8, S.loc.lat - 6, 16_000_000) });

// horloge (machine à remonter le temps)
const clock = globeOk ? viewer.clock : HAVE_CESIUM ? new C.Clock({ shouldAnimate: true }) : new Proxy({ multiplier: 1, shouldAnimate: true }, { get: (t, k) => k in t ? t[k] : C[k], set: (t, k, v) => { t[k] = v; return true; } }); if (!globeOk) setInterval(() => clock.tick(), 250); clock.clockStep = C.ClockStep.SYSTEM_CLOCK_MULTIPLIER; clock.multiplier = 1; clock.shouldAnimate = true;
const T = HAVE_CESIUM ? () => C.JulianDate.toDate(clock.currentTime).getTime() : () => Date.now();
const isLive = () => Math.abs(T() - Date.now()) < 8000 && clock.multiplier === 1 && clock.shouldAnimate;

// ---------- fonds de carte ----------
const ymd = t => new Date(t).toISOString().slice(0, 10);
function gibs(layer, date, set, ext, maxLevel) {
  return new C.WebMapTileServiceImageryProvider({
    url: `https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/${layer}/default/${date}/${set}/{TileMatrix}/{TileRow}/{TileCol}.${ext}`,
    layer, style: 'default', format: 'image/' + (ext === 'jpg' ? 'jpeg' : ext), tileMatrixSetID: set, maximumLevel: maxLevel,
    tileWidth: 512, tileHeight: 512, tilingScheme: new C.GeographicTilingScheme({ numberOfLevelZeroTilesX: 2, numberOfLevelZeroTilesY: 1 }),
    credit: 'NASA GIBS / EOSDIS'
  });
}
const carto = (style) => new C.UrlTemplateImageryProvider({ url: `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}.png`, subdomains: 'abcd', maximumLevel: 19, credit: '© OpenStreetMap · © CARTO' });
const STYLES = {
  night: { name: 'Nuit vivante', sub: 'Blue & Black Marble', date: 'image fixe NASA' },
  hd: { name: 'Satellite HD', sub: 'Sentinel-2 (EOX)', date: 'mosaïque 2023 sans nuages' },
  today: { name: 'Terre du jour', sub: 'NASA MODIS/VIIRS', date: 'image du jour choisi' },
  live: { name: 'Nuages live', sub: 'Meteosat', date: 'toutes les 15 min' },
  plan: { name: 'Plan', sub: 'OpenStreetMap', date: 'carte' }
};
let baseLayers = [];
function trackErrors(provider, key) {
  try { provider.errorEvent.addEventListener(() => setStatus(key, 'err', 'tuiles indisponibles')); } catch {}
  setStatus(key, 'ok');
}
function setStyle(name) {
  S.style = name; save();
  const L = viewer.imageryLayers;
  baseLayers.forEach(l => L.remove(l, true)); baseLayers = [];
  const add = (p, opts = {}, key = 'style') => { trackErrors(p, key); const l = L.addImageryProvider(p, baseLayers.length); Object.assign(l, opts); baseLayers.push(l); return l; };
  const day = ymd(T() - 86400000 * (new Date(T()).getUTCHours() < 14 ? 1 : 0));
  if (name === 'night') {
    add(gibs('BlueMarble_ShadedRelief_Bathymetry', 'default', '500m', 'jpg', 7));
    add(gibs('VIIRS_Black_Marble', 'default', '500m', 'png', 7), { dayAlpha: 0, nightAlpha: 1, brightness: 1.4 });
    add(carto('dark_only_labels'), { alpha: 0.85 });
  } else if (name === 'hd') {
    add(new C.UrlTemplateImageryProvider({ url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2023_3857/default/g/{z}/{y}/{x}.jpg', maximumLevel: 15, credit: 'Sentinel-2 cloudless 2023 by EOX IT Services GmbH (contient des données Copernicus Sentinel modifiées 2023)' }));
    add(gibs('VIIRS_Black_Marble', 'default', '500m', 'png', 7), { dayAlpha: 0, nightAlpha: 0.8 });
    add(carto('dark_only_labels'), { alpha: 0.8 });
  } else if (name === 'today') {
    add(gibs('BlueMarble_ShadedRelief_Bathymetry', 'default', '500m', 'jpg', 7));
    add(gibs('MODIS_Terra_CorrectedReflectance_TrueColor', day, '250m', 'jpg', 8));
    add(gibs('VIIRS_NOAA20_CorrectedReflectance_TrueColor', day, '250m', 'jpg', 8), { alpha: 0.0001 }); // préchargée, voir bascule
    add(carto('dark_only_labels'), { alpha: 0.8 });
    STYLES.today.date = 'NASA MODIS Terra du ' + new Date(day).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  } else if (name === 'live') {
    add(gibs('BlueMarble_ShadedRelief_Bathymetry', 'default', '500m', 'jpg', 7));
    add(gibs('VIIRS_Black_Marble', 'default', '500m', 'png', 7), { dayAlpha: 0, nightAlpha: 1 });
    const p = new C.WebMapServiceImageryProvider({ url: 'https://view.eumetsat.int/geoserver/wms', layers: 'msg_fes:ir108', parameters: { transparent: true, format: 'image/png' }, credit: '© EUMETSAT (Meteosat, infrarouge 10,8 µm)' });
    add(p, { alpha: 0.55 }, 'eumetsat');
    add(carto('dark_only_labels'), { alpha: 0.85 });
  } else {
    add(carto(S.theme === 'dark' ? 'dark_all' : 'rastertiles/voyager'));
  }
  renderStyles(); updateHud();
}

// ---------- icônes dessinées ----------
const iconCache = {};
function planeIcon() {
  if (iconCache.plane) return iconCache.plane;
  const c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d');
  g.translate(24, 24); g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.65)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, -21); g.lineTo(3, -12); g.lineTo(3, -4); g.lineTo(20, 5); g.lineTo(20, 9); g.lineTo(3, 4); g.lineTo(2.5, 14); g.lineTo(8, 18); g.lineTo(8, 21);
  g.lineTo(0, 19); g.lineTo(-8, 21); g.lineTo(-8, 18); g.lineTo(-2.5, 14); g.lineTo(-3, 4); g.lineTo(-20, 9); g.lineTo(-20, 5); g.lineTo(-3, -4); g.lineTo(-3, -12); g.closePath();
  g.stroke(); g.fill(); return iconCache.plane = c;
}
function shipIcon() {
  if (iconCache.ship) return iconCache.ship;
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
  g.translate(16, 16); g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, -13); g.lineTo(7, 4); g.lineTo(5, 12); g.lineTo(-5, 12); g.lineTo(-7, 4); g.closePath(); g.stroke(); g.fill(); return iconCache.ship = c;
}
function emojiIcon(e, size = 40, ring) {
  const k = e + size + (ring || ''); if (iconCache[k]) return iconCache[k];
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  if (ring) { g.fillStyle = 'rgba(3,6,13,.72)'; g.strokeStyle = ring; g.lineWidth = 2; g.beginPath(); g.arc(size / 2, size / 2, size / 2 - 2, 0, 7); g.fill(); g.stroke(); }
  g.font = `${Math.round(size * (ring ? .55 : .8))}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(e, size / 2, size / 2 + size * .04); return iconCache[k] = c;
}
function dotIcon(color, size = 22) {
  const k = 'dot' + color + size; if (iconCache[k]) return iconCache[k];
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2); gr.addColorStop(0, color); gr.addColorStop(.45, color); gr.addColorStop(.5, 'rgba(255,255,255,.9)'); gr.addColorStop(.62, 'rgba(255,255,255,.0)');
  g.fillStyle = gr; g.fillRect(0, 0, size, size); return iconCache[k] = c;
}
const altColor = (m, ground) => ground ? C.Color.fromCssColorString('#8ea3c7') : m < 1500 ? C.Color.fromCssColorString('#7CFFB2') : m < 5000 ? C.Color.fromCssColorString('#C6F36B') : m < 8000 ? C.Color.fromCssColorString('#FFD166') : m < 10500 ? C.Color.fromCssColorString('#FFA552') : C.Color.fromCssColorString('#FF7AA8');

// collections
const airBB = scene.primitives.add(new C.BillboardCollection({ scene }));
const shipBB = scene.primitives.add(new C.BillboardCollection({ scene }));
const satPts = scene.primitives.add(new C.PointPrimitiveCollection());
const quakePts = scene.primitives.add(new C.PointPrimitiveCollection());
const miscBB = scene.primitives.add(new C.BillboardCollection({ scene }));
const labels = scene.primitives.add(new C.LabelCollection({ scene }));
const lblFont = '600 13px -apple-system, system-ui, sans-serif';
function mkLabel(text, pos, color = '#e8f0ff', offY = -22) {
  return labels.add({ text, position: pos, font: lblFont, fillColor: C.Color.fromCssColorString(color), outlineColor: C.Color.BLACK, outlineWidth: 3, style: C.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new C.Cartesian2(0, offY), horizontalOrigin: C.HorizontalOrigin.CENTER, distanceDisplayCondition: new C.DistanceDisplayCondition(0, 4.5e7), disableDepthTestDistance: 1e6 });
}
const nearFar = new C.NearFarScalar(2e5, 1.0, 2.5e7, 0.35);

// =====================================================================
// SATELLITES (CelesTrak) + ISS
// =====================================================================
const GROUPS = [
  { id: 'stations', name: 'Stations spatiales', g: 'stations', color: '#FFD166' },
  { id: 'visual', name: 'Les plus brillants', g: 'visual', color: '#FFFFFF' },
  { id: 'gnss', name: 'Navigation (GPS, Galileo…)', g: 'gnss', color: '#4ADE80' },
  { id: 'weather', name: 'Météo', g: 'weather', color: '#4FD1FF' },
  { id: 'science', name: 'Science', g: 'science', color: '#A78BFA' },
  { id: 'geo', name: 'Géostationnaires', g: 'geo', color: '#F472B6' },
  { id: 'recent', name: 'Lancés ces 30 jours', g: 'last-30-days', color: '#FB923C' },
  { id: 'starlink', name: 'Starlink', g: 'starlink', color: '#9DB4FF', heavy: true },
  { id: 'oneweb', name: 'OneWeb', g: 'oneweb', color: '#7DD3FC', heavy: true },
  { id: 'active', name: 'Tous les actifs', g: 'active', color: '#CBD5E1', heavy: true }
];
const sat = { rows: [], group: [], byNorad: new Map(), worker: null, ready: false, points: [], pending: false, lastT: 0 };
const ISS = 25544, CSS = 48274;

function parseCSV(txt) {
  const lines = txt.trim().split(/\r?\n/); const head = splitCSV(lines.shift());
  return lines.map(l => { const v = splitCSV(l); const o = {}; head.forEach((h, i) => o[h] = v[i]); return o; });
}
function splitCSV(l) { const out = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === ',') { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; }

async function loadGroup(g) {
  // politique CelesTrak : données mises à jour toutes les 2 h, on ne retélécharge pas avant
  const key = 'gp:' + g.g; const cached = await idb.get(key);
  if (cached && Date.now() - cached.at < 2 * 3600e3) return cached.rows;
  const block = LS.get('celestrakBlock', 0);
  if (Date.now() < block) return cached ? cached.rows : [];
  try {
    const txt = await getJSON(`https://celestrak.org/NORAD/elements/gp.php?GROUP=${g.g}&FORMAT=csv`, { text: true, key: 'celestrak', timeout: 40000, gap: 1500 });
    const rows = parseCSV(txt).filter(r => r.NORAD_CAT_ID);
    if (rows.length) { idb.set(key, { at: Date.now(), rows }); return rows; }
  } catch (e) {
    // toute réponse non 200 : on arrête et on attend (15 min, ou 2 h si refus)
    LS.set('celestrakBlock', Date.now() + (e.status === 403 ? 7200e3 : 900e3));
  }
  return cached ? cached.rows : [];
}

async function loadSats() {
  if (!S.layers.sat && !S.layers.iss) return;
  setStatus('celestrak', 'load');
  const want = GROUPS.filter(g => S.sats[g.id] || (g.id === 'stations'));
  const rows = [], group = [], seen = new Set();
  for (const g of want) {
    const r = await loadGroup(g);
    for (const x of r) { const n = +x.NORAD_CAT_ID; if (seen.has(n)) continue; seen.add(n); rows.push(x); group.push(g.id); }
    $('#ld').textContent = `Satellites : ${rows.length.toLocaleString('fr-FR')}`;
  }
  sat.rows = rows; sat.group = group; sat.byNorad = new Map(rows.map((r, i) => [+r.NORAD_CAT_ID, i]));
  if (!sat.worker) {
    sat.worker = new Worker('sat-worker.js?v=' + VERSION, { type: 'module' });
    sat.worker.onmessage = onWorker; sat.worker.onerror = e => setStatus('celestrak', 'err', 'calcul impossible : ' + (e.message || ''));
  }
  sat.ready = false;
  sat.worker.postMessage({ type: 'load', rows });
  // points
  satPts.removeAll(); sat.points = [];
  rows.forEach((r, i) => {
    const gid = group[i]; const g = GROUPS.find(x => x.id === gid);
    const n = +r.NORAD_CAT_ID; const big = n === ISS || n === CSS;
    sat.points.push(satPts.add({ position: C.Cartesian3.ZERO, pixelSize: big ? 0 : (g.heavy ? 2.2 : 3.2), color: C.Color.fromCssColorString(g.color).withAlpha(g.heavy ? .75 : .95), outlineWidth: 0, id: { kind: 'sat', i }, show: false, scaleByDistance: new C.NearFarScalar(5e5, 1.6, 4e7, 0.8) }));
  });
  if (!rows.length) setStatus('celestrak', 'err', 'aucune donnée');
  updateHud();
}

const workerCbs = new Map(); let wid = 0;
function ask(msg) { return new Promise(res => { const id = ++wid; workerCbs.set(id, res); sat.worker.postMessage({ ...msg, id }); setTimeout(() => { if (workerCbs.has(id)) { workerCbs.delete(id); res(null); } }, 30000); }); }
const scratch = new C.Cartesian3();
const issBB = { iss: null, css: null, lblIss: null, lblCss: null };
function onWorker(e) {
  const m = e.data;
  if (m.type === 'loaded') { sat.ready = true; tickSats(true); return; }
  if (m.type === 'pos') {
    sat.pending = false; sat.lastT = m.t;
    const b = m.buf; const showAll = S.layers.sat;
    for (let i = 0; i < sat.points.length; i++) {
      const k = i * 3; const p = sat.points[i];
      if (Number.isNaN(b[k])) { p.show = false; continue; }
      scratch.x = b[k]; scratch.y = b[k + 1]; scratch.z = b[k + 2];
      p.position = scratch; p.show = showAll && p.pixelSize > 0;
    }
    placeStation(ISS, 'iss', 'lblIss', 'ISS', '#FFD166', b);
    placeStation(CSS, 'css', 'lblCss', 'Tiangong', '#FCA5A5', b);
    if (S.follow && S.follow.kind === 'sat') followSat(b);
    return;
  }
  const cb = workerCbs.get(m.id); if (cb) { workerCbs.delete(m.id); cb(m); }
}
function placeStation(norad, k, lk, name, color, b) {
  const i = sat.byNorad.get(norad); if (i == null) return;
  const j = i * 3; if (Number.isNaN(b[j])) return;
  const pos = new C.Cartesian3(b[j], b[j + 1], b[j + 2]);
  if (!issBB[k]) { issBB[k] = miscBB.add({ image: emojiIcon(norad === ISS ? '🛰️' : '🛰️', 46, color), position: pos, id: { kind: 'sat', i }, scaleByDistance: new C.NearFarScalar(3e5, 1.2, 3e7, .7), disableDepthTestDistance: 0 }); issBB[lk] = mkLabel(name, pos, color, -30); }
  issBB[k].position = pos; issBB[lk].position = pos;
  issBB[k].show = issBB[lk].show = !!S.layers.iss;
}
function tickSats(force) {
  if (!sat.ready || (sat.pending && !force)) return;
  if (!S.layers.sat && !S.layers.iss && !(S.follow && S.follow.kind === 'sat')) return;
  sat.pending = true; sat.worker.postMessage({ type: 'tick', t: T() });
}
function satName(i) { const r = sat.rows[i]; return r ? r.OBJECT_NAME : '?'; }

// =====================================================================
// AVIONS (ADS-B ouvert : adsb.lol, airplanes.live, adsb.fi ; vue mondiale : OpenSky)
// =====================================================================
const air = new Map(); // hex -> {hex, cs, lat, lon, alt, gs, trk, t, src, type, reg, sqk, bb}
const PROV = [
  { id: 'adsb.lol', base: 'https://api.adsb.lol/v2/', point: (a, b, r) => `point/${a}/${b}/${r}`, cs: c => `callsign/${c}`, hex: h => `hex/${h}`, reg: r => `reg/${r}`, sqk: s => `sqk/${s}` },
  { id: 'airplanes.live', base: 'https://api.airplanes.live/v2/', point: (a, b, r) => `point/${a}/${b}/${r}`, cs: c => `callsign/${c}`, hex: h => `hex/${h}`, reg: r => `reg/${r}`, sqk: s => `squawk/${s}` },
  { id: 'adsb.fi', base: 'https://opendata.adsb.fi/api/', point: (a, b, r) => `v3/lat/${a}/lon/${b}/dist/${r}`, cs: c => `v2/callsign/${c}`, hex: h => `v2/hex/${h}`, reg: r => `v2/registration/${r}`, sqk: s => `v2/sqk/${s}` }
];
let provIdx = LS.get('provIdx', 0) % PROV.length;
async function adsb(kind, ...args) {
  // on essaie la source qui a marché la dernière fois, puis les autres (1 requête/s au plus)
  let lastErr;
  for (let k = 0; k < PROV.length; k++) {
    const p = PROV[(provIdx + k) % PROV.length];
    try {
      const d = await getJSON(p.base + p[kind](...args), { key: 'adsb', timeout: 12000, gap: 1100 });
      if (k) { provIdx = (provIdx + k) % PROV.length; LS.set('provIdx', provIdx); }
      status.adsb.msg = 'via ' + p.id;
      return (d.ac || d.aircraft || []).filter(a => a.lat != null && a.lon != null);
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
function upsertPlane(a, src) {
  const hex = (a.hex || a.icao24 || '').toLowerCase(); if (!hex) return;
  const ground = a.alt_baro === 'ground' || a.on_ground === true;
  const altM = ground ? 0 : (typeof a.alt_baro === 'number' ? a.alt_baro * 0.3048 : (a.alt_geom != null ? a.alt_geom * 0.3048 : (a.baro_altitude ?? a.geo_altitude ?? 0)));
  const p = air.get(hex) || { hex };
  const t = a._t || (Date.now() - (a.seen_pos != null ? a.seen_pos * 1000 : (a.seen || 0) * 1000));
  if (p.t && t < p.t - 1000 && src === 'opensky' && p.src !== 'opensky') return; // on garde la donnée régionale plus fraîche
  Object.assign(p, {
    cs: (a.flight || a.callsign || '').trim() || p.cs || '', lat: a.lat, lon: a.lon, alt: altM, ground,
    gs: a.gs ?? (a.velocity != null ? a.velocity / 0.514444 : p.gs || 0), trk: a.track ?? a.true_track ?? p.trk ?? 0,
    t, src, type: a.t || p.type || '', reg: a.r || p.reg || '', sqk: a.squawk || p.sqk || '', desc: a.desc || p.desc || '',
    country: a.origin_country || p.country || '', emergency: a.emergency && a.emergency !== 'none' ? a.emergency : '', vr: a.baro_rate ?? a.vertical_rate ?? 0, seenAt: Date.now()
  });
  if (!p.bb) p.bb = airBB.add({ image: planeIcon(), position: C.Cartesian3.fromDegrees(p.lon, p.lat, p.alt), id: { kind: 'air', hex }, alignedAxis: C.Cartesian3.UNIT_Z, scale: .5, scaleByDistance: new C.NearFarScalar(1e5, 1.1, 1.2e7, 0.32) });
  p.bb.color = (p.sqk === '7700' || p.emergency) ? C.Color.RED : altColor(p.alt, p.ground);
  p.bb.rotation = -p.trk * RAD;
  p.bb.show = !!S.layers.air;
  air.set(hex, p);
}
function removePlane(hex) { const p = air.get(hex); if (p && p.bb) airBB.remove(p.bb); air.delete(hex); }
let regionalTimer = 0, globalAt = 0;
async function pollAir() {
  if (!S.layers.air || !isLive() || document.hidden) return;
  const h = camera.positionCartographic.height;
  try {
    if (h < 3.2e6) {
      // vue rapprochée : rayon autour du centre de l'écran (250 milles nautiques au plus)
      const c = centerLatLon(); if (!c) return;
      const r = Math.max(25, Math.min(250, Math.round(h / 1000 * 0.55 / 1.852)));
      const list = await adsb('point', c.lat.toFixed(3), c.lon.toFixed(3), r);
      const seen = new Set();
      for (const a of list) { upsertPlane(a, 'regional'); seen.add(a.hex.toLowerCase()); }
      // nettoyage : avions de la zone qui ne répondent plus
      for (const [hex, p] of air) if (!seen.has(hex) && p.src === 'regional' && Date.now() - p.seenAt > 45000) removePlane(hex);
      recordAir();
    } else if (Date.now() - globalAt > 240000) {
      globalAt = Date.now();
      await pollOpenSky();
    }
  } catch (e) { /* état visible dans les couches */ }
  updateHud();
}
async function pollOpenSky() {
  // OpenSky (accès anonyme, quota quotidien) : une image mondiale toutes les 4 min au plus
  if (Date.now() < LS.get('openskyBlock', 0)) return;
  try {
    const d = await getJSON('https://opensky-network.org/api/states/all', { key: 'opensky', timeout: 30000 });
    const now = (d.time || Date.now() / 1000) * 1000; const seen = new Set();
    for (const s of d.states || []) {
      if (s[5] == null || s[6] == null) continue;
      upsertPlane({ icao24: s[0], callsign: s[1], origin_country: s[2], lon: s[5], lat: s[6], baro_altitude: s[7], on_ground: s[8], velocity: s[9], true_track: s[10], vertical_rate: s[11], geo_altitude: s[13], squawk: s[14], _t: (s[3] || d.time) * 1000 }, 'opensky');
      seen.add(s[0]);
    }
    for (const [hex, p] of air) if (p.src === 'opensky' && !seen.has(hex)) removePlane(hex);
    recordAir(now);
  } catch (e) { if (e.status === 429) LS.set('openskyBlock', Date.now() + 3 * 3600e3); }
}
// estimation de la position entre deux relevés (cap + vitesse)
function deadReckon() {
  if (!S.layers.air) return;
  const now = T(); const live = isLive();
  if (!live) return;
  for (const p of air.values()) {
    if (!p.bb) continue;
    const dt = Math.min((Date.now() - p.t) / 1000, p.src === 'opensky' ? 420 : 90);
    const km = p.ground ? 0 : p.gs * 1.852 * dt / 3600;
    const [la, lo] = km > 0.01 ? dest(p.lat, p.lon, p.trk, km) : [p.lat, p.lon];
    p.cur = { lat: la, lon: lo };
    p.bb.position = C.Cartesian3.fromDegrees(lo, la, p.alt);
  }
  if (S.follow && S.follow.kind === 'air') followAir();
}
// mémoire des dernières heures pour la machine à remonter le temps
const airHist = [];
function recordAir(t = Date.now()) {
  const snap = []; for (const p of air.values()) snap.push([p.hex, p.lat, p.lon, p.alt, p.trk, p.gs, p.ground ? 1 : 0]);
  airHist.push({ t, snap }); while (airHist.length && t - airHist[0].t > 3 * 3600e3) airHist.shift();
  if (airHist.length > 1500) airHist.splice(0, airHist.length - 1500);
}
function replayAir() {
  const t = T(); if (isLive() || !airHist.length) return;
  let best = null; for (const h of airHist) { if (h.t <= t) best = h; else break; }
  const keep = new Set();
  if (best && t - best.t < 15 * 60000) {
    for (const [hex, lat, lon, a, trk, gs, g] of best.snap) {
      keep.add(hex); const p = air.get(hex); if (!p || !p.bb) continue;
      const km = g ? 0 : gs * 1.852 * ((t - best.t) / 1000) / 3600; const [la, lo] = km > .01 ? dest(lat, lon, trk, km) : [lat, lon];
      p.bb.position = C.Cartesian3.fromDegrees(lo, la, a); p.bb.rotation = -trk * RAD; p.bb.show = S.layers.air;
    }
  }
  for (const p of air.values()) if (p.bb && !keep.has(p.hex)) p.bb.show = false;
}
function centerLatLon() {
  if (!globeOk) return null;
  const cv = scene.canvas; const ray = camera.getPickRay(new C.Cartesian2(cv.clientWidth / 2, cv.clientHeight / 2));
  const pt = ray && globe.pick(ray, scene) || camera.pickEllipsoid(new C.Cartesian2(cv.clientWidth / 2, cv.clientHeight / 2));
  if (!pt) return null; const c = C.Cartographic.fromCartesian(pt); return { lat: c.latitude / RAD, lon: c.longitude / RAD };
}
// urgences aériennes (code transpondeur 7700), dans le monde entier
async function pollSquawk() {
  if (!S.layers.air) return;
  try {
    const list = await adsb('sqk', '7700');
    sqkList = list.map(a => { upsertPlane(a, 'sqk'); return air.get(a.hex.toLowerCase()); }).filter(Boolean);
    if (S.alerts.sqk) for (const p of sqkList) alertOnce('sqk:' + p.hex + ':' + new Date().toISOString().slice(0, 13), '🚨', `Urgence en vol : ${p.cs || p.hex.toUpperCase()}`, `Code 7700 · ${alt(p.alt)} · touche pour voir`, () => select({ kind: 'air', hex: p.hex }, true), true);
  } catch {}
}
let sqkList = [];

// =====================================================================
// SÉISMES (USGS)
// =====================================================================
let quakes = [];
async function pollQuakes() {
  if (!S.layers.quake) return;
  try {
    const d = await getJSON('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson', { key: 'usgs' });
    quakes = d.features.map(f => ({ id: f.id, mag: f.properties.mag, place: f.properties.place, t: f.properties.time, url: f.properties.url, tsunami: f.properties.tsunami, lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1], depth: f.geometry.coordinates[2], alert: f.properties.alert }));
    drawQuakes();
    for (const q of quakes) if (q.mag >= S.alerts.quake && Date.now() - q.t < 6 * 3600e3) alertOnce('eq:' + q.id, '🌍', `Séisme de magnitude ${q.mag.toFixed(1)}`, `${q.place} · ${ago(q.t)}`, () => flyTo(q.lat, q.lon, 1.8e6, { kind: 'quake', id: q.id }), q.mag >= 7);
  } catch {}
  updateHud();
}
function drawQuakes() {
  quakePts.removeAll(); if (!S.layers.quake) return;
  const t = T();
  for (const q of quakes) {
    if (q.t > t || t - q.t > 7 * 86400e3) continue;
    const age = (t - q.t) / 3600e3; const col = age < 1 ? '#ff3b5c' : age < 24 ? '#ff8a3d' : age < 72 ? '#ffc94a' : '#e7d38a';
    quakePts.add({ position: C.Cartesian3.fromDegrees(q.lon, q.lat, 0), pixelSize: Math.max(5, (q.mag - 1.5) * 4.2), color: C.Color.fromCssColorString(col).withAlpha(.55), outlineColor: C.Color.fromCssColorString(col), outlineWidth: 1.5, id: { kind: 'quake', id: q.id }, scaleByDistance: new C.NearFarScalar(5e5, 1.5, 2e7, .8) });
  }
}

// =====================================================================
// ÉVÉNEMENTS NATURELS (NASA EONET) : feux, volcans, tempêtes, glaces…
// =====================================================================
const CAT = { wildfires: ['🔥', 'Feu'], volcanoes: ['🌋', 'Volcan'], severeStorms: ['🌀', 'Tempête'], seaLakeIce: ['🧊', 'Glace'], floods: ['🌊', 'Inondation'], dustHaze: ['🌫️', 'Poussière'], drought: ['🏜️', 'Sécheresse'], landslides: ['⛰️', 'Glissement'], snow: ['❄️', 'Neige'], tempExtremes: ['🌡️', 'Température extrême'], manmade: ['🏭', 'Événement humain'], waterColor: ['💧', 'Eau colorée'], earthquakes: ['🌍', 'Séisme'] };
let events = []; const evBB = [];
let stormLines = null;
async function pollEvents() {
  if (!S.layers.events) return;
  try {
    const d = await getJSON('https://eonet.gsfc.nasa.gov/api/v3/events?status=open&days=45', { key: 'eonet', timeout: 30000 });
    events = d.events.map(e => {
      const geo = e.geometry || []; const last = geo[geo.length - 1]; if (!last) return null;
      let c = last.coordinates; if (last.type === 'Polygon') { const ring = c[0]; c = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length]; }
      const cat = e.categories?.[0]?.id || 'manmade';
      return { id: e.id, title: e.title, cat, lon: c[0], lat: c[1], t: Date.parse(last.date), track: geo.filter(g => g.type === 'Point').map(g => g.coordinates), src: e.sources?.[0]?.url, mag: last.magnitudeValue, magU: last.magnitudeUnit };
    }).filter(Boolean);
    drawEvents();
    for (const e of events) if ((e.cat === 'volcanoes' || e.cat === 'severeStorms') && Date.now() - e.t < 24 * 3600e3) alertOnce('ev:' + e.id, CAT[e.cat][0], e.title, 'Signalé par la NASA · ' + ago(e.t), () => flyTo(e.lat, e.lon, 2.5e6, { kind: 'event', id: e.id }));
  } catch {}
  updateHud();
}
function drawEvents() {
  evBB.forEach(b => miscBB.remove(b)); evBB.length = 0;
  if (stormLines) { scene.primitives.remove(stormLines); stormLines = null; }
  if (!S.layers.events) return;
  stormLines = scene.primitives.add(new C.PolylineCollection());
  for (const e of events) {
    const [em] = CAT[e.cat] || ['⚠️'];
    evBB.push(miscBB.add({ image: emojiIcon(em, e.cat === 'wildfires' ? 26 : 36), position: C.Cartesian3.fromDegrees(e.lon, e.lat, 0), id: { kind: 'event', id: e.id }, scaleByDistance: new C.NearFarScalar(3e5, 1.1, 2e7, .55), heightReference: C.HeightReference.NONE }));
    if (e.cat === 'severeStorms' && e.track.length > 1) stormLines.add({ positions: C.Cartesian3.fromDegreesArray(e.track.flat()), width: 2, material: C.Material.fromType('Color', { color: C.Color.fromCssColorString('#7dd3fc').withAlpha(.7) }) });
  }
}

// =====================================================================
// CATASTROPHES EN COURS (GDACS : ONU et Commission européenne)
// =====================================================================
const GTYPE = { EQ: ['🌍', 'Séisme'], TC: ['🌀', 'Cyclone'], FL: ['🌊', 'Inondation'], VO: ['🌋', 'Éruption'], WF: ['🔥', 'Feu de forêt'], DR: ['🏜️', 'Sécheresse'], TS: ['🌊', 'Tsunami'] };
const GLVL = { Red: ['#ff3b5c', 'Alerte rouge', 'impact humain grave probable, aide internationale souvent nécessaire'], Orange: ['#ff9f1c', 'Alerte orange', 'impact important possible'], Green: ['#2fbf71', 'Alerte verte', 'impact limité attendu'] };
let catas = [], cataAt = 0; const cataBB = [];
const regionFr = (() => { try { const d = new Intl.DisplayNames(['fr'], { type: 'region' }); return c => { try { return d.of(c); } catch { return c; } }; } catch { return c => c; } })();
function cataPlace(x) { const names = (x.cc || []).map(regionFr).filter(Boolean); if (names.length > 3) return names.slice(0, 3).join(', ') + ` et ${names.length - 3} autres pays`; if (names.length) return names.join(', '); return x.country || 'En mer'; }
function cataTitle(x) {
  const [em, nm] = GTYPE[x.type] || ['⚠️', 'Catastrophe'];
  let t = nm;
  if (x.type === 'EQ' && x.mag) t += ' M ' + (+x.mag).toFixed(1);
  else if (x.type === 'TC' && x.name) t += ' ' + x.name.replace(/-\d+$/, '');
  else if (x.type === 'VO' && x.name) t = 'Éruption du ' + x.name;
  return { em, t, place: cataPlace(x) };
}
function cataSev(x) {
  if (x.type === 'EQ' && x.mag) { const dp = /Depth:\s*([\d.]+)/i.exec(x.sev || ''); return `Magnitude ${(+x.mag).toFixed(1)}` + (dp ? `, profondeur ${Math.round(+dp[1])} km` : ''); }
  if (x.type === 'TC' && x.mag) return `Vents jusqu'à ${Math.round(x.mag)} km/h`;
  if (x.type === 'DR' && x.mag) return `Sécheresse agricole sur ${Math.round(x.mag).toLocaleString('fr-FR')} km²`;
  return '';
}
async function pollCata(force) {
  if (!force && catas.length && Date.now() - cataAt < 15 * 60e3) return catas;
  try {
    const d = await getJSON(new URL('./data/gdacs.json?h=' + Math.floor(Date.now() / 600000), location.href).href, { key: 'gdacs', timeout: 15000 });
    catas = (d.items || []).filter(x => isFinite(x.lat) && isFinite(x.lon)); cataAt = d.at || Date.now();
    drawCata();
    for (const x of catas) if (x.lvl === 'Red' && (x.cur || Date.now() - (x.to || 0) < 48 * 3600e3)) { const c = cataTitle(x); alertOnce('gd:' + x.id, c.em, `${GLVL.Red[1]} : ${c.t}`, c.place + ' · GDACS', () => select({ kind: 'cata', id: x.id }, true), true); }
  } catch {}
  updateHud(); return catas;
}
function drawCata() {
  cataBB.forEach(b => miscBB.remove(b)); cataBB.length = 0;
  if (!S.layers.cata) return;
  for (const x of catas) {
    const [em] = GTYPE[x.type] || ['⚠️']; const col = (GLVL[x.lvl] || GLVL.Green)[0];
    cataBB.push(miscBB.add({ image: emojiIcon(em, x.lvl === 'Red' ? 46 : x.lvl === 'Orange' ? 40 : 32, col), position: C.Cartesian3.fromDegrees(x.lon, x.lat, 0), id: { kind: 'cata', id: x.id }, scaleByDistance: new C.NearFarScalar(3e5, 1.15, 2e7, .6), heightReference: C.HeightReference.NONE }));
  }
}
function cataRow(x) {
  const c = cataTitle(x); const col = (GLVL[x.lvl] || GLVL.Green)[0];
  return `<button class="row" data-cata="${esc(x.id)}"><span class="ic" style="box-shadow:inset 0 0 0 2px ${col};border-radius:12px">${c.em}</span><div class="tx"><b>${esc(c.t)}</b><small>${esc(c.place)} · ${x.cur ? 'en cours' : ago(x.to || x.from)}</small></div><span class="rt" style="color:${col};font-weight:700">${x.lvl === 'Red' ? 'Rouge' : x.lvl === 'Orange' ? 'Orange' : 'Vert'}</span></button>`;
}
function wireCataRows(root = document) { root.querySelectorAll('[data-cata]').forEach(b => b.onclick = () => select({ kind: 'cata', id: b.dataset.cata }, true)); }
function cataSheet(x, fly) {
  if (fly) flyTo(x.lat, x.lon, x.type === 'DR' ? 6e6 : 1.6e6);
  const c = cataTitle(x); const L = GLVL[x.lvl] || GLVL.Green; const sev = cataSev(x);
  const when = x.from && x.to && x.to - x.from > 3600e3 ? `du ${fmtDT(x.from)} au ${fmtDT(x.to)}` : fmtDT(x.from || x.to);
  return openSheet(`${c.em} ${c.t}`, c.place, `<div class="row" style="border:1px solid ${L[0]};border-radius:14px;margin-bottom:10px"><span class="ic" style="color:${L[0]}">●</span><div class="tx"><b style="color:${L[0]}">${L[1]}</b><small style="white-space:normal">${L[2]}</small></div></div>
  <div class="grid2">${stat(x.cur ? 'En cours' : 'Dernière mise à jour', when)}${sev ? stat('Gravité', sev) : stat('Position', x.lat.toFixed(2) + ', ' + x.lon.toFixed(2))}</div>
  <div class="acts">${camBtn(x.lat, x.lon, c.place)}${x.url && /^https:\/\/www\.gdacs\.org\//.test(x.url) ? `<a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">Rapport GDACS ↗</a>` : ''}${liveSearchBtn(c.place.split(',')[0])}</div>
  <p class="note">Source : GDACS, le système mondial d'alerte des Nations unies et de la Commission européenne. Le niveau d'alerte estime l'impact sur la population, pas seulement la force du phénomène.</p>`);
}
function openCata() {
  const list = catas.slice().sort((a, b) => ({ Red: 0, Orange: 1, Green: 2 }[a.lvl] - { Red: 0, Orange: 1, Green: 2 }[b.lvl]) || (b.to || 0) - (a.to || 0));
  const by = t => list.filter(x => x.type === t);
  const groups = [['EQ', 'Séismes'], ['TC', 'Cyclones'], ['FL', 'Inondations'], ['VO', 'Éruptions'], ['WF', 'Feux de forêt'], ['DR', 'Sécheresses']].map(([t, n]) => { const xs = by(t); return xs.length ? `<div class="sec">${GTYPE[t][0]} ${n} · ${xs.length}</div><div class="list">${xs.map(cataRow).join('')}</div>` : ''; }).join('');
  const red = list.filter(x => x.lvl === 'Red').length, orange = list.filter(x => x.lvl === 'Orange').length;
  openSheet('🆘 Catastrophes en cours', list.length ? `${red ? red + ' alerte' + (red > 1 ? 's' : '') + ' rouge' + (red > 1 ? 's' : '') + ' · ' : ''}${orange} orange · mis à jour ${ago(cataAt)}` : 'Chargement…',
    (list.length ? groups : '<p class="note">Aucune alerte reçue pour l\'instant. GDACS répond peut-être lentement : réessaie dans quelques minutes.</p>') +
    `<p class="note" style="margin-top:12px">Alertes du GDACS (Nations unies et Commission européenne) des 10 derniers jours, et sécheresses ou inondations encore actives. Touche une alerte pour la voir sur le globe et chercher des caméras proches.</p>`);
  wireCataRows($('#sheetBody'));
  if (!catas.length) pollCata(true).then(() => { if ($('#sheet').classList.contains('open') && catas.length) openCata(); });
}

// =====================================================================
// LANCEMENTS SPATIAUX (Launch Library 2 · 15 requêtes/h sans clé → cache 1 h)
// =====================================================================
let launches = []; const lchBB = [];
async function pollLaunches() {
  if (!S.layers.launches) return;
  const c = LS.get('launches', null);
  if (c && Date.now() - c.at < 3600e3) launches = c.list;
  else {
    try {
      const d = await getJSON('https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=12&hide_recent_previous=true', { key: 'll2', timeout: 30000 });
      launches = (d.results || []).map(l => ({ id: l.id, name: l.name, net: Date.parse(l.net), status: l.status?.abbrev || '', statusName: l.status?.name || '', lsp: l.launch_service_provider?.name || '', rocket: l.rocket?.configuration?.full_name || l.rocket?.configuration?.name || '', pad: l.pad?.name || '', loc: l.pad?.location?.name || '', lat: +l.pad?.latitude, lon: +l.pad?.longitude, mission: l.mission?.description || '', orbit: l.mission?.orbit?.name || '', img: l.image?.thumbnail_url || l.image?.image_url || (typeof l.image === 'string' ? l.image : ''), webcast: !!l.webcast_live }));
      LS.set('launches', { at: Date.now(), list: launches });
    } catch { if (c) launches = c.list; }
  }
  if (c && status.ll2?.v !== 'err') setStatus('ll2', 'ok');
  drawLaunches();
  for (const l of launches) { const dt = l.net - Date.now(); if (S.alerts.launch && dt > 0 && dt < 3600e3 && l.status === 'Go') alertOnce('l:' + l.id, '🚀', `Lancement ${until(l.net)}`, `${l.name} · ${l.loc}`, () => select({ kind: 'launch', id: l.id }, true)); }
}
function drawLaunches() {
  lchBB.forEach(b => miscBB.remove(b)); lchBB.length = 0; if (!S.layers.launches) return;
  const pads = new Set();
  for (const l of launches) { if (!Number.isFinite(l.lat)) continue; const k = l.lat.toFixed(2) + l.lon.toFixed(2); if (pads.has(k)) continue; pads.add(k); lchBB.push(miscBB.add({ image: emojiIcon('🚀', 40, '#fb923c'), position: C.Cartesian3.fromDegrees(l.lon, l.lat, 0), id: { kind: 'launch', id: l.id }, scaleByDistance: new C.NearFarScalar(3e5, 1, 2e7, .6) })); }
}

// =====================================================================
// MÉTÉO DE L'ESPACE (NOAA SWPC) : indice Kp et ovale des aurores
// =====================================================================
let kp = null, auroraLayer = null;
async function pollSpace() {
  try {
    const d = await getJSON('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json', { key: 'swpc' });
    const last = d[d.length - 1]; kp = { v: +(last.estimated_kp ?? last.kp_index), t: Date.parse(last.time_tag + 'Z') };
    if (kp.v >= S.alerts.kp) alertOnce('kp:' + new Date().toISOString().slice(0, 13), '🌌', `Tempête géomagnétique (Kp ${kp.v.toFixed(1)})`, 'Aurores possibles loin des pôles', () => { S.layers.aurora = true; save(); drawAurora(); });
  } catch {}
  if (S.layers.aurora) drawAurora();
  updateHud();
}
async function drawAurora() {
  if (auroraLayer) { viewer.imageryLayers.remove(auroraLayer, true); auroraLayer = null; }
  if (!S.layers.aurora) return;
  try {
    const d = await getJSON('https://services.swpc.noaa.gov/json/ovation_aurora_latest.json', { key: 'aurora', timeout: 30000 });
    const cv = document.createElement('canvas'); cv.width = 360; cv.height = 181; const g = cv.getContext('2d'); const img = g.createImageData(360, 181);
    for (const [lon, lat, v] of d.coordinates) {
      if (v < 3) continue; const x = lon < 180 ? lon + 180 : lon - 180; const y = 90 - lat; const k = (y * 360 + x) * 4;
      const f = Math.min(1, v / 60); img.data[k] = 60 + 195 * f; img.data[k + 1] = 255 - 120 * f; img.data[k + 2] = 120 + 80 * f; img.data[k + 3] = 70 + 185 * f;
    }
    g.putImageData(img, 0, 0);
    const p = await C.SingleTileImageryProvider.fromUrl(cv.toDataURL(), { rectangle: C.Rectangle.fromDegrees(-180, -90, 180, 90), credit: 'NOAA SWPC OVATION' });
    auroraLayer = viewer.imageryLayers.addImageryProvider(p); auroraLayer.alpha = .75;
  } catch {}
}

// =====================================================================
// RADAR DE PLUIE (RainViewer, 2 dernières heures)
// =====================================================================
let radarLayer = null, radarFrames = null;
async function drawRadar() {
  if (radarLayer) { viewer.imageryLayers.remove(radarLayer, true); radarLayer = null; }
  if (!S.layers.radar) return;
  try {
    if (!radarFrames || Date.now() - radarFrames.at > 600000) { const d = await getJSON('https://api.rainviewer.com/public/weather-maps.json', { key: 'radar' }); radarFrames = { at: Date.now(), host: d.host, past: d.radar?.past || [] }; }
    const t = T() / 1000; let f = radarFrames.past[radarFrames.past.length - 1];
    for (const x of radarFrames.past) if (x.time <= t) f = x;
    if (!f) return;
    const p = new C.UrlTemplateImageryProvider({ url: `${radarFrames.host}${f.path}/256/{z}/{x}/{y}/2/1_1.png`, maximumLevel: 7, credit: 'RainViewer' });
    radarLayer = viewer.imageryLayers.addImageryProvider(p); radarLayer.alpha = .8; radarLayer._argosT = f.time;
    setStatus('radar', 'ok', 'image de ' + fmtT(f.time * 1000, false));
  } catch {}
}

// =====================================================================
// NAVIRES (AIS ouvert de Digitraffic, Finlande : mer Baltique)
// =====================================================================
const ships = new Map(); let shipMeta = new Map(), shipMetaAt = 0;
const SHIPCOL = t => t >= 60 && t < 70 ? '#60a5fa' : t >= 70 && t < 80 ? '#4ade80' : t >= 80 && t < 90 ? '#f87171' : t === 30 ? '#fb923c' : t >= 40 && t < 50 ? '#facc15' : t === 52 || t === 31 || t === 32 ? '#c084fc' : '#cbd5e1';
const SHIPTYPE = t => t >= 60 && t < 70 ? 'Passagers' : t >= 70 && t < 80 ? 'Cargo' : t >= 80 && t < 90 ? 'Pétrolier' : t === 30 ? 'Pêche' : t >= 40 && t < 50 ? 'Grande vitesse' : t === 52 ? 'Remorqueur' : t === 36 ? 'Voilier' : t === 37 ? 'Plaisance' : t === 35 ? 'Militaire' : t === 55 ? 'Police' : t === 50 ? 'Pilote' : t === 51 ? 'Sauvetage' : 'Autre';
async function pollShips() {
  if (!S.layers.ships || document.hidden) return;
  try {
    if (Date.now() - shipMetaAt > 1800e3) {
      const m = await getJSON('https://meri.digitraffic.fi/api/ais/v1/vessels', { key: 'ais', timeout: 40000 });
      shipMeta = new Map(m.map(v => [v.mmsi, v])); shipMetaAt = Date.now();
    }
    const d = await getJSON('https://meri.digitraffic.fi/api/ais/v1/locations', { key: 'ais', timeout: 40000 });
    const seen = new Set();
    for (const f of d.features || []) {
      const pr = f.properties; const [lon, lat] = f.geometry.coordinates; const mmsi = pr.mmsi; seen.add(mmsi);
      if (Date.now() - pr.timestampExternal > 3600e3) continue;
      let s = ships.get(mmsi); const meta = shipMeta.get(mmsi) || {};
      if (!s) { s = { mmsi }; s.bb = shipBB.add({ image: shipIcon(), position: C.Cartesian3.ZERO, id: { kind: 'ship', mmsi }, alignedAxis: C.Cartesian3.UNIT_Z, scale: .55, scaleByDistance: new C.NearFarScalar(5e4, 1, 4e6, .35) }); ships.set(mmsi, s); }
      Object.assign(s, { lat, lon, sog: pr.sog, cog: pr.cog, hdg: pr.heading, t: pr.timestampExternal, name: meta.name || '', dest: meta.destination || '', type: meta.shipType, cs: meta.callSign || '', imo: meta.imo || '' });
      s.bb.position = C.Cartesian3.fromDegrees(lon, lat, 0); s.bb.rotation = -((s.hdg != null && s.hdg < 360 ? s.hdg : s.cog) || 0) * RAD; s.bb.color = C.Color.fromCssColorString(SHIPCOL(s.type)); s.bb.show = true;
    }
    for (const [k, s] of ships) if (!seen.has(k)) { shipBB.remove(s.bb); ships.delete(k); }
  } catch {}
  updateHud();
}
function clearShips() { shipBB.removeAll(); ships.clear(); }

// =====================================================================
// FOYERS DE FEU (NASA FIRMS, clé gratuite MAP_KEY, zone visible)
// =====================================================================
const firePts = scene.primitives.add(new C.PointPrimitiveCollection()); let fireAt = 0;
async function pollFirms(force) {
  firePts.removeAll(); if (!S.layers.firms || !S.keys.firms) return;
  if (!force && Date.now() - fireAt < 900000) return; fireAt = Date.now();
  const r = camera.computeViewRectangle(); if (!r) return;
  let w = r.west / RAD, s = r.south / RAD, e = r.east / RAD, n = r.north / RAD; if (e < w) { w = -180; e = 180; }
  try {
    const txt = await getJSON(`https://firms.modaps.eosdis.nasa.gov/api/area/csv/${encodeURIComponent(S.keys.firms)}/VIIRS_NOAA20_NRT/${w.toFixed(2)},${s.toFixed(2)},${e.toFixed(2)},${n.toFixed(2)}/1`, { key: 'firms', text: true, timeout: 40000 });
    const rows = parseCSV(txt);
    for (const f of rows.slice(0, 20000)) { const la = +f.latitude, lo = +f.longitude; if (!Number.isFinite(la)) continue; firePts.add({ position: C.Cartesian3.fromDegrees(lo, la, 0), pixelSize: 4, color: C.Color.fromCssColorString(f.confidence === 'h' ? '#ff3b1f' : '#ff9f1c').withAlpha(.85) }); }
    setStatus('firms', 'ok', rows.length + ' foyers (24 h)');
  } catch {}
}

// =====================================================================
// À LA UNE : actualité mondiale localisée (GDELT) + séismes + NASA
// =====================================================================
let news = [], newsAt = 0; const newsBB = [];
const NEWSQ = [
  { id: 'crise', label: 'Crises et conflits', q: '(attack OR explosion OR airstrike OR missile OR attaque OR bombardement OR invasion OR coup)' },
  { id: 'cata', label: 'Catastrophes', q: '(earthquake OR tsunami OR hurricane OR cyclone OR flood OR eruption OR wildfire OR séisme OR inondation OR ouragan)' },
  { id: 'sport', label: 'Sport en direct', q: '(final OR derby OR "Champions League" OR "Ligue des champions" OR "Coupe du monde" OR CAN)' }
];
async function pollNews(force) {
  if (!force && Date.now() - newsAt < 15 * 60000) return; newsAt = Date.now();
  const out = [];
  for (const g of NEWSQ) {
    try {
      const d = await getJSON(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(g.q + ' sourcelang:(english OR french)')}&mode=artlist&format=json&maxrecords=40&sort=datedesc&timespan=12h`, { key: 'gdelt', timeout: 30000, gap: 5500 });
      for (const a of d.articles || []) {
        const pl = findPlaces(a.title || ''); if (!pl.length) continue;
        const t = parseGdeltDate(a.seendate);
        out.push({ id: a.url, kind: g.id, label: g.label, title: a.title, url: a.url, domain: a.domain, t, img: a.socialimage, place: pl[0].p, placeName: pl[0].n, lang: a.language });
      }
    } catch {}
  }
  // regroupe les titres par lieu : un lieu cité par plusieurs médias remonte en tête
  const byPlace = new Map();
  for (const n of out) { const k = n.place.fr + n.kind; const g = byPlace.get(k) || { place: n.place, placeName: n.placeName, kind: n.kind, label: n.label, items: [], t: 0 }; if (!g.items.some(x => x.title === n.title)) g.items.push(n); g.t = Math.max(g.t, n.t); byPlace.set(k, g); }
  news = [...byPlace.values()].sort((a, b) => b.items.length - a.items.length || b.t - a.t).slice(0, 40);
  drawNews();
  if (S.alerts.news) for (const g of news.filter(g => g.kind !== 'sport' && g.items.length >= 4).slice(0, 2)) alertOnce('news:' + g.place.fr + ':' + g.kind + ':' + new Date().toISOString().slice(0, 13), '📰', `${g.place.fr} : ${g.items.length} médias en parlent`, g.items[0].title, () => openNewsPlace(g));
  if (S.tab === 'news') renderNews();
}
function parseGdeltDate(s) { if (!s) return Date.now(); const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/.exec(s); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : Date.parse(s); }
function drawNews() {
  newsBB.forEach(b => miscBB.remove(b)); newsBB.length = 0; if (!S.layers.news) return;
  news.forEach((g, i) => newsBB.push(miscBB.add({ image: emojiIcon(g.kind === 'sport' ? '⚽' : g.kind === 'cata' ? '⚠️' : '📰', 38, g.kind === 'crise' ? '#ff5468' : g.kind === 'cata' ? '#ffb547' : '#4ade80'), position: C.Cartesian3.fromDegrees(g.place.lon + (i % 3) * .4, g.place.lat + (i % 2) * .4, 0), id: { kind: 'news', i }, scaleByDistance: new C.NearFarScalar(3e5, 1, 2e7, .6) })));
}

// =====================================================================
// MA POSITION (GPS de l'appareil : reste sur le téléphone)
// =====================================================================
let meBB = null, meAcc = null, geoWatch = null;
function drawMe() {
  const pos = C.Cartesian3.fromDegrees(S.loc.lon, S.loc.lat, 0);
  if (!meBB) meBB = miscBB.add({ image: dotIcon('#3b82f6', 26), position: pos, id: { kind: 'me' }, disableDepthTestDistance: 0 });
  meBB.position = pos; meBB.show = !!S.layers.me;
  if (meAcc) viewer.entities.remove(meAcc);
  if (S.layers.me && S.loc.acc && S.loc.acc < 5000) meAcc = viewer.entities.add({ position: pos, ellipse: { semiMajorAxis: S.loc.acc, semiMinorAxis: S.loc.acc, material: C.Color.fromCssColorString('#3b82f6').withAlpha(.18), outline: false } });
}
function locate(fly = true) {
  return new Promise(res => {
    if (!navigator.geolocation) { toast('📍', 'Position indisponible', 'Ce navigateur ne donne pas la position.'); return res(false); }
    navigator.geolocation.getCurrentPosition(p => {
      S.loc = { lat: p.coords.latitude, lon: p.coords.longitude, h: p.coords.altitude || 20, acc: p.coords.accuracy, name: 'Ma position', src: 'GPS', at: Date.now() };
      LS.set('loc', S.loc); drawMe(); if (fly) flyTo(S.loc.lat, S.loc.lon, 6000, null, -70);
      if (!geoWatch) geoWatch = navigator.geolocation.watchPosition(q => { Object.assign(S.loc, { lat: q.coords.latitude, lon: q.coords.longitude, acc: q.coords.accuracy, at: Date.now() }); LS.set('loc', S.loc); drawMe(); }, () => {}, { enableHighAccuracy: true, maximumAge: 10000 });
      res(true);
    }, err => { toast('📍', 'Position refusée', err.code === 1 ? 'Autorise la localisation pour ARGOS dans Réglages > Safari.' : 'Signal GPS introuvable pour l\'instant.'); res(false); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  });
}

// =====================================================================
// SÉLECTION, SUIVI, CAMÉRA
// =====================================================================
const handler = new C.ScreenSpaceEventHandler(scene.canvas);
handler.setInputAction(ev => {
  const p = scene.pick(ev.position);
  if (p && p.id && p.id.kind) { select(p.id); return; }
  if (p && p.primitive && p.primitive.id && p.primitive.id.kind) { select(p.primitive.id); return; }
  if (S.tab === 'globe') closeSheet();
}, C.ScreenSpaceEventType.LEFT_CLICK);
// toucher le globe libère le suivi
handler.setInputAction(() => { if (S.follow) unfollow(); }, C.ScreenSpaceEventType.LEFT_DOWN);

function flyTo(lat, lon, h = 1.5e6, sel, pitch = -90, dur = 2.2) {
  unfollow();
  if (!globeOk) { if (sel) select(sel, false); return; }
  camera.flyTo({ destination: C.Cartesian3.fromDegrees(lon, lat - (pitch > -80 ? h / 111000 * 0.6 : 0), h), orientation: { heading: 0, pitch: C.Math.toRadians(pitch), roll: 0 }, duration: dur, complete: () => sel && select(sel, false) });
}
let orbitPrim = null, trackPrim = null;
function clearOrbit() { if (orbitPrim) { scene.primitives.remove(orbitPrim); orbitPrim = null; } if (trackPrim) { scene.primitives.remove(trackPrim); trackPrim = null; } }
async function showOrbit(i) {
  clearOrbit(); const m = await ask({ type: 'orbit', i, t: T() }); if (!m) return;
  const pos = []; for (let k = 0; k < m.orbit.length; k += 3) pos.push(new C.Cartesian3(m.orbit[k], m.orbit[k + 1], m.orbit[k + 2]));
  orbitPrim = scene.primitives.add(new C.PolylineCollection()); orbitPrim.add({ positions: pos, width: 2, material: C.Material.fromType('Color', { color: C.Color.fromCssColorString('#4fd1ff').withAlpha(.85) }) });
  trackPrim = scene.primitives.add(new C.PolylineCollection());
  // trace au sol découpée au passage de l'antiméridien
  let seg = []; for (let k = 0; k < m.track.length; k += 2) { const lo = m.track[k], la = m.track[k + 1]; if (seg.length && Math.abs(lo - seg[seg.length - 2]) > 180) { if (seg.length > 2) trackPrim.add({ positions: C.Cartesian3.fromDegreesArray(seg), width: 1.5, material: C.Material.fromType('Color', { color: C.Color.fromCssColorString('#ffd166').withAlpha(.55) }) }); seg = []; } seg.push(lo, la); }
  if (seg.length > 2) trackPrim.add({ positions: C.Cartesian3.fromDegreesArray(seg), width: 1.5, material: C.Material.fromType('Color', { color: C.Color.fromCssColorString('#ffd166').withAlpha(.55) }) });
}
function follow(sel, mode = 'chase') { S.follow = { ...sel, mode }; toast('🎯', 'Suivi activé', 'Touche le globe pour libérer la caméra.', '', 3500); }
function unfollow() { if (!S.follow) return; S.follow = null; camera.lookAtTransform(C.Matrix4.IDENTITY); }
function followAir() {
  const p = air.get(S.follow.hex); if (!p || !p.bb) return;
  camera.lookAt(p.bb.position, new C.HeadingPitchRange(p.trk * RAD, -0.45, 45000));
}
let lastSatPos = null;
function followSat(b) {
  const i = S.follow.i; const k = i * 3; if (Number.isNaN(b[k])) return;
  const pos = new C.Cartesian3(b[k], b[k + 1], b[k + 2]);
  if (S.follow.mode === 'cockpit' && lastSatPos) {
    // vue depuis la station : on regarde vers l'avant, un peu vers la Terre
    const fwd = C.Cartesian3.normalize(C.Cartesian3.subtract(pos, lastSatPos, new C.Cartesian3()), new C.Cartesian3());
    const up = C.Cartesian3.normalize(pos, new C.Cartesian3());
    const dir = C.Cartesian3.normalize(C.Cartesian3.add(C.Cartesian3.multiplyByScalar(fwd, 1, new C.Cartesian3()), C.Cartesian3.multiplyByScalar(up, -0.55, new C.Cartesian3()), new C.Cartesian3()), new C.Cartesian3());
    camera.lookAtTransform(C.Matrix4.IDENTITY);
    camera.setView({ destination: pos, orientation: { direction: dir, up } });
  } else camera.lookAt(pos, new C.HeadingPitchRange(0, -0.6, 1.6e6));
  lastSatPos = pos;
}

// ---------- feuille du bas ----------
let sheetTimer = 0;
function openSheet(title, sub, html, refresh) {
  $('#sheetTitle').innerHTML = esc(title) + (sub ? `<small>${esc(sub)}</small>` : '');
  $('#sheetBody').innerHTML = html; $('#sheet').classList.add('open'); document.body.classList.add('sheet');
  clearInterval(sheetTimer); if (refresh) sheetTimer = setInterval(refresh, 1000);
}
function closeSheet() { $('#sheet').classList.remove('open'); document.body.classList.remove('sheet'); clearInterval(sheetTimer); S.selected = null; clearOrbit(); if (S.tab !== 'globe') setTab('globe', true); }
$('#sheetX').onclick = closeSheet;
let touchY = null; $('#sheet .grab').addEventListener('touchstart', e => touchY = e.touches[0].clientY); $('#sheet .grab').addEventListener('touchend', e => { if (touchY != null && e.changedTouches[0].clientY - touchY > 50) closeSheet(); touchY = null; });

function stat(k, v) { return `<div class="stat"><small>${k}</small><b>${v}</b></div>`; }
async function select(sel, fly) {
  S.selected = sel; if (S.tab !== 'globe') setTab('globe', true);
  if (sel.kind === 'air') return selectAir(sel.hex, fly);
  if (sel.kind === 'sat') return selectSat(sel.i, fly);
  if (sel.kind === 'quake') { const q = quakes.find(x => x.id === sel.id); if (!q) return; if (fly) flyTo(q.lat, q.lon, 1.5e6); return openSheet(`Séisme M ${q.mag.toFixed(1)}`, q.place, `<div class="grid2">${stat('Heure', fmtDT(q.t))}${stat('Il y a', ago(q.t).replace('il y a ', ''))}${stat('Profondeur', Math.round(q.depth) + ' km')}${stat('Alerte tsunami', q.tsunami ? '<span class="red">oui</span>' : 'non')}</div><div class="acts"><a class="btn" href="${esc(q.url)}" target="_blank" rel="noopener">Fiche USGS ↗</a>${camBtn(q.lat, q.lon, q.place)}</div><p class="note">Source : USGS (Institut d'études géologiques des États-Unis).</p>`); }
  if (sel.kind === 'cata') { const x = catas.find(y => y.id === sel.id); if (!x) return; return cataSheet(x, fly); }
  if (sel.kind === 'event') { const e = events.find(x => x.id === sel.id); if (!e) return; if (fly) flyTo(e.lat, e.lon, 1.5e6); const [em, nm] = CAT[e.cat] || ['⚠️', 'Événement']; return openSheet(`${em} ${e.title}`, nm + ' · ' + ago(e.t), `<div class="grid2">${stat('Dernière position', fmtDT(e.t))}${e.mag ? stat('Intensité', e.mag + ' ' + (e.magU || '')) : stat('Position', e.lat.toFixed(2) + ', ' + e.lon.toFixed(2))}</div><div class="acts">${e.src ? `<a class="btn" href="${esc(e.src)}" target="_blank" rel="noopener">Source ↗</a>` : ''}${camBtn(e.lat, e.lon, e.title)}</div><p class="note">Source : NASA EONET (événements naturels en cours).</p>`); }
  if (sel.kind === 'launch') { const l = launches.find(x => x.id === sel.id); if (!l) return; if (fly) flyTo(l.lat, l.lon, 8e5); return openSheet('🚀 ' + l.name, `${l.lsp} · ${l.loc}`, launchHtml(l), () => { const el = $('#lcd'); if (el) el.textContent = until(l.net); }); }
  if (sel.kind === 'ship') { const s = ships.get(sel.mmsi); if (!s) return; return openSheet('🚢 ' + (s.name || 'MMSI ' + s.mmsi), SHIPTYPE(s.type) + (s.dest ? ' · vers ' + s.dest : ''), `<div class="grid2">${stat('Vitesse', (s.sog ?? 0).toFixed(1) + ' nœuds')}${stat('Cap', Math.round(s.cog || 0) + '° ' + card8(s.cog || 0))}${stat('Indicatif', esc(s.cs || '—'))}${stat('IMO', esc(s.imo || '—'))}${stat('MMSI', s.mmsi)}${stat('Relevé', ago(s.t))}</div><p class="note">Source : Digitraffic (Agence finlandaise des infrastructures de transport), données AIS ouvertes CC BY 4.0.</p>`); }
  if (sel.kind === 'cam') return openCam(sel.id);
  if (sel.kind === 'news') return openNewsPlace(news[sel.i]);
  if (sel.kind === 'me') return openSheet('📍 ' + (S.loc.name || 'Ma position'), S.loc.src === 'GPS' ? `GPS · précision ${Math.round(S.loc.acc || 0)} m` : 'Position par défaut', `<div class="grid2">${stat('Latitude', S.loc.lat.toFixed(5))}${stat('Longitude', S.loc.lon.toFixed(5))}</div><div class="acts"><button class="btn pri" id="meAbove">Ce qui passe au-dessus</button>${camBtn(S.loc.lat, S.loc.lon, 'près de moi')}</div><p class="note">Ta position est calculée par le téléphone. Elle reste sur cet appareil et n'est envoyée nulle part, sauf la zone approximative utilisée pour demander les avions proches.</p>`) || ($('#meAbove').onclick = () => setTab('above'));
}
function camBtn(lat, lon, name) { return `<button class="btn" onclick="ARGOS.camsNear(${lat},${lon},'${esc(String(name).replace(/'/g, ' '))}')">📷 Caméras proches</button>`; }

async function selectAir(hex, fly) {
  const p = air.get(hex); if (!p) return;
  if (fly) flyTo(p.cur?.lat ?? p.lat, p.cur?.lon ?? p.lon, 250000);
  const body = () => {
    const q = air.get(hex); if (!q) return '';
    return `<div class="grid2">${stat('Altitude', q.ground ? 'au sol' : alt(q.alt))}${stat('Vitesse', kmh(q.gs))}${stat('Cap', Math.round(q.trk) + '° ' + card8(q.trk))}${stat('Vario', q.vr ? (q.vr > 0 ? '↗ ' : '↘ ') + Math.abs(Math.round(q.vr)) + ' ft/min' : 'stable')}${stat('Type', esc(q.type || q.desc || '—'))}${stat('Immatriculation', esc(q.reg || '—'))}${stat('Transpondeur', esc(q.sqk || '—') + (q.sqk === '7700' ? ' <span class="red">URGENCE</span>' : ''))}${stat('Code OACI', q.hex.toUpperCase())}</div>`;
  };
  openSheet('✈️ ' + (p.cs || p.hex.toUpperCase()), [p.desc || p.type, p.country].filter(Boolean).join(' · ') || 'Avion en vol',
    `<div id="airBody">${body()}</div><div id="route" class="note" style="margin-top:10px"></div><div id="photo"></div><div class="acts"><button class="btn pri" id="fol">🎯 Suivre</button><button class="btn" id="hist">Relevés : ${ago(p.t)}</button></div><p class="note">Données ADS-B ouvertes (${esc(status.adsb?.msg || p.src)}). Les positions entre deux relevés sont estimées d'après le cap et la vitesse.</p>`,
    () => { const b = $('#airBody'); if (b) b.innerHTML = body(); const q = air.get(hex); const h = $('#hist'); if (h && q) h.textContent = 'Relevé ' + ago(q.t); });
  $('#fol').onclick = () => follow({ kind: 'air', hex });
  // trajet (base communautaire des routes, adsb.lol) et photo (Planespotters), si disponibles
  if (p.cs) getJSON('https://api.adsb.lol/api/0/routeset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ planes: [{ callsign: p.cs, lat: p.lat, lng: p.lon }] }), timeout: 10000 }).then(r => {
    const x = r && r[0]; if (!x || !x._airports || x.plausible === 0) return; const el = $('#route'); if (!el || S.selected?.hex !== hex) return;
    el.innerHTML = '🛫 ' + x._airports.map(a => `<b>${esc(a.iata || a.icao)}</b> ${esc(a.location || a.name || '')}`).join(' → ') + ' <span class="muted">(trajet habituel de ce vol, à confirmer)</span>';
  }).catch(() => {});
  getJSON(`https://api.planespotters.net/pub/photos/hex/${hex}`, { timeout: 10000 }).then(r => {
    const ph = r.photos && r.photos[0]; if (!ph || S.selected?.hex !== hex) return; const el = $('#photo'); if (!el) return;
    el.innerHTML = `<a href="${esc(ph.link)}" target="_blank" rel="noopener"><img class="ph" src="${esc(ph.thumbnail_large?.src || ph.thumbnail?.src)}" alt="Photo de l'avion"></a><div class="note">Photo © ${esc(ph.photographer)} · Planespotters.net</div>`;
  }).catch(() => {});
}
async function selectSat(i, fly) {
  const r = sat.rows[i]; if (!r) return; const n = +r.NORAD_CAT_ID;
  const g = GROUPS.find(x => x.id === sat.group[i]);
  openSheet((n === ISS ? '🛰️ ' : '') + r.OBJECT_NAME, `${g ? g.name : ''} · NORAD ${n} · ${r.OBJECT_ID}`, `<div id="satBody" class="grid2"></div><div class="acts"><button class="btn pri" id="sfol">🎯 Suivre</button>${n === ISS || n === CSS ? '<button class="btn" id="scock">👨‍🚀 Vue depuis la station</button>' : ''}<button class="btn" id="spass">🌙 Passages visibles chez moi</button></div><div id="passes"></div><p class="note">Orbite calculée en direct sur ton téléphone (modèle SGP4) à partir des éléments publiés par CelesTrak, époque ${esc(r.EPOCH?.slice(0, 16).replace('T', ' '))} UTC.</p>`, upd);
  async function upd() {
    const m = await ask({ type: 'detail', i, t: T(), obs: S.loc }); const b = $('#satBody'); if (!m || !b || !m.ok) return;
    b.innerHTML = stat('Altitude', Math.round(m.alt).toLocaleString('fr-FR') + ' km') + stat('Vitesse', Math.round(m.speed).toLocaleString('fr-FR') + ' km/h') + stat('Position', m.lat.toFixed(2) + '°, ' + m.lon.toFixed(2) + '°') + stat('Un tour en', Math.round(m.period) + ' min') + stat('Éclairage', m.lit ? '☀️ au soleil' : '🌑 dans l\'ombre') + stat('Vu de ' + esc(S.loc.name || 'chez moi'), m.look.el > 0 ? `<span class="green">${Math.round(m.look.el)}° · ${card8(m.look.az)}</span>` : 'sous l\'horizon');
    if (fly && !upd.flown) { upd.flown = true; flyTo(m.lat, m.lon, Math.max(4e6, m.alt * 1000 * 3)); }
  }
  upd(); showOrbit(i);
  $('#sfol').onclick = () => follow({ kind: 'sat', i });
  const c = $('#scock'); if (c) c.onclick = () => follow({ kind: 'sat', i }, 'cockpit');
  $('#spass').onclick = () => showPasses(i, '#passes');
}
async function showPasses(i, target) {
  const el = $(target); if (!el) return; el.innerHTML = '<p class="note">Calcul des 10 prochains jours…</p>';
  const m = await ask({ type: 'passes', i, obs: S.loc, start: Date.now(), days: 10, max: 12 });
  if (!m || !m.list.length) { el.innerHTML = '<p class="note">Aucun passage visible à l\'œil nu dans les 10 jours (il faut un ciel sombre et le satellite au soleil).</p>'; return; }
  const name = satName(i);
  el.innerHTML = '<div class="sec">Passages visibles · ' + esc(S.loc.name || '') + '</div><div class="list">' + m.list.map(p => `<div class="row"><span class="ic">${p.maxEl > 50 ? '🌟' : '✨'}</span><div class="tx"><b>${fmtD(p.visT)} à ${fmtT(p.visT, false)}</b><small>${Math.round((p.visEnd - p.visT) / 60000) || 1} min · monte à ${Math.round(p.maxEl)}° · apparaît au ${card8(p.azStart)}, disparaît au ${card8(p.azEnd)}</small></div><span class="rt">${until(p.visT).replace('dans ', '')}</span></div>`).join('') + `</div><div class="acts"><button class="btn" id="ics">📅 Ajouter à mon calendrier</button></div>`;
  $('#ics').onclick = () => downloadIcs(name, m.list);
  if (S.alerts.iss && +sat.rows[i].NORAD_CAT_ID === ISS) LS.set('issPasses', m.list.map(p => ({ t: p.visT, el: p.maxEl, az: p.azStart })));
}
function downloadIcs(name, list) {
  const z = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = list.map((p, k) => `BEGIN:VEVENT\r\nUID:argos-${z(p.visT)}-${k}@argos\r\nDTSTAMP:${z(Date.now())}\r\nDTSTART:${z(p.visT)}\r\nDTEND:${z(p.visEnd + 60000)}\r\nSUMMARY:${name} visible dans le ciel\r\nDESCRIPTION:Monte à ${Math.round(p.maxEl)}°. Apparaît au ${card8(p.azStart)}\\, disparaît au ${card8(p.azEnd)}. Calculé par ARGOS.\r\nBEGIN:VALARM\r\nTRIGGER:-PT10M\r\nACTION:DISPLAY\r\nDESCRIPTION:${name} passe dans 10 minutes\r\nEND:VALARM\r\nEND:VEVENT`).join('\r\n');
  const blob = new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//ARGOS//FR\r\nCALSCALE:GREGORIAN\r\n${ev}\r\nEND:VCALENDAR\r\n`], { type: 'text/calendar' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'argos-passages.ics'; document.body.appendChild(a); a.click(); a.remove();
  toast('📅', 'Fichier calendrier prêt', 'Ouvre-le pour ajouter les passages avec un rappel 10 min avant.');
}
function launchHtml(l) {
  return `${l.img ? `<img class="ph" src="${esc(l.img)}" alt="">` : ''}<div class="card" style="margin-top:10px;text-align:center"><div class="muted mono" style="font-size:11px">DÉCOLLAGE</div><div class="big" id="lcd">${until(l.net)}</div><div class="muted">${fmtDT(l.net)} (heure d'Abidjan) · ${esc(l.statusName)}</div></div>
  <div class="grid2" style="margin-top:8px">${stat('Fusée', esc(l.rocket || '—'))}${stat('Orbite', esc(l.orbit || '—'))}${stat('Pas de tir', esc(l.pad))}${stat('Opérateur', esc(l.lsp))}</div>${l.mission ? `<p class="note" style="margin-top:10px">${esc(l.mission)}</p>` : ''}
  <div class="acts">${l.webcast ? '<span class="pill live">DIRECT VIDÉO ANNONCÉ</span>' : ''}<a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.name + ' live')}&sp=EgJAAQ%253D%253D">▶️ Chercher le direct</a></div><p class="note">Source : Launch Library 2 (The Space Devs).</p>`;
}

// =====================================================================
// CAMÉRAS PUBLIQUES EN DIRECT : le cœur d'ARGOS
// =====================================================================
const CM = makeCams({ getJSON, LS, dist, esc });
const camPts = scene.primitives.add(new C.PointPrimitiveCollection());
const camPtsMap = new Map();
const CAMCOL = { nyc: '#FFB547', tfl: '#FFB547', sg: '#FFB547', fi: '#7FD8D2', windy: '#F2F5FA' };
const cams = CM.all; // compatibilité avec les compteurs
function drawCams() {
  camPts.show = !!S.layers.cams;
  for (const c of CM.all.values()) {
    if (camPtsMap.has(c.id)) { camPtsMap.get(c.id).show = !CM.isDead(c.id); continue; }
    camPtsMap.set(c.id, camPts.add({ position: C.Cartesian3.fromDegrees(c.lon, c.lat, 30), pixelSize: CM.isVideo(c) ? 9 : c.src === 'windy' ? 6 : 5, color: C.Color.fromCssColorString(CM.isVideo(c) ? '#FF3B57' : CAMCOL[c.src] || '#fff'), outlineColor: C.Color.fromCssColorString('#050A1A'), outlineWidth: 1.5, id: { kind: 'cam', id: c.id }, scaleByDistance: new C.NearFarScalar(2e4, 2.2, 1.5e7, 0.9), disableDepthTestDistance: 5e6 }));
  }
}
let camAt = 0, camCenter = null;
async function pollCams() {
  // en vue rapprochée, Windy complète la carte autour du centre de l'écran
  if (!S.layers.cams || !S.keys.windy || document.hidden) return;
  const h = camera.positionCartographic.height; if (h > 3e6) return;
  const c = centerLatLon(); if (!c) return;
  if (camCenter && dist(c.lat, c.lon, camCenter.lat, camCenter.lon) < 40 && Date.now() - camAt < 600000) return;
  camCenter = c; camAt = Date.now();
  try { await CM.windyNear(c.lat, c.lon, Math.min(250, h / 1000 * .6), S.keys.windy); drawCams(); if (S.tab === 'cams') renderCamList(); } catch {}
}
async function loadAllCams() {
  await CM.loadOpen(); drawCams();
  if (S.keys.windy) { try { await CM.windyPopular(S.keys.windy); } catch {} try { await CM.windyNear(S.loc.lat, S.loc.lon, 250, S.keys.windy); } catch {} drawCams(); }
  updateHud(); if (S.tab === 'cams') renderCamList();
}

// image ou vidéo d'une caméra, avec écartement automatique des caméras mortes
function camMedia(c, big) {
  if (c.player && big) return `<iframe class="camv" src="${esc(c.player)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  if (c.hls && big) return `<video class="camv" data-hls="${esc(c.hls)}" poster="${esc(CM.imgUrl(c))}" autoplay muted playsinline webkit-playsinline></video><div class="vmsg" id="hlsErr" hidden></div>`;
  if (c.video && big) return `<video class="camv" src="${esc(c.video)}" poster="${esc(CM.imgUrl(c))}" autoplay muted loop playsinline webkit-playsinline></video>`;
  if (!c.img) return `<div class="camv camph" style="display:grid;place-items:center;width:100%;height:100%;background:linear-gradient(135deg,#0D1B2B,#1769E0)"><span style="font-size:30px;color:#fff">▶</span></div>`;
  return `<img class="camv" data-cid="${esc(c.id)}" src="${esc(CM.imgUrl(c))}" alt="" loading="lazy" decoding="async">`;
}
function wireMedia(root) {
  root.querySelectorAll('img[data-cid]').forEach(img => {
    img.onerror = () => { const id = img.dataset.cid; CM.markDead(id); const card = img.closest('[data-card]'); if (card) card.classList.add('dead'); if (camPtsMap.get(id)) camPtsMap.get(id).show = false; };
    img.onload = () => { CM.markAlive(img.dataset.cid); img.classList.add('in'); img.dataset.at = Date.now(); if (img.closest('#vMedia')) freshUi(); };
  });
}
// rafraîchit les images visibles au rythme de chaque source
let camRefresh = 0;
function startCamRefresh() {
  clearInterval(camRefresh);
  camRefresh = setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll('img[data-cid]').forEach(img => {
      const c = CM.all.get(img.dataset.cid); if (!c || !c.bust) return;
      const big = !!img.closest('#vMedia');
      const want = CM.imgUrl(c, 0, big ? 20 : 0); if ((img.dataset.last || img.src) === want) return;
      const pre = new Image(); pre.onload = () => { img.src = want; img.dataset.last = want; img.dataset.at = Date.now(); if (big) freshUi(); }; pre.src = want;
    });
    if ($('#viewer').classList.contains('open')) freshUi();
  }, 3000);
}
startCamRefresh();
// heure de la dernière image dans la visionneuse : on voit que la caméra est bien vivante
function freshUi() {
  const el = $('#vFresh'); if (!el) return; const c = CM.all.get(viewList[viewIdx]); if (!c) return;
  if (c.hls || c.liveVideo) { const he = $('#hlsErr'); el.textContent = he && !he.hidden ? 'direct indisponible, dernière photo affichée' : ''; return; }
  if (c.video) { el.textContent = 'courte vidéo mise à jour ' + humanEvery(c.every).replace(/^(\d)/, 'toutes les $1'); return; }
  const img = $('#vMedia img'); const at = +(img?.dataset.at || 0);
  el.textContent = (at ? `photo reçue à ${fmtT(at)} · ` : 'photo en chargement · ') + `la caméra en publie une ${c.every < 60 ? 'toutes les ' + c.every + ' s' : 'toutes les ' + Math.round(c.every / 60) + ' min'}, ARGOS vérifie toutes les 20 s`;
}
setInterval(() => { if (S.tab === 'cams' || $('#wall').classList.contains('open')) { CM.refreshSg().then(() => document.querySelectorAll('img[data-cid^="sg:"]').forEach(img => { const c = CM.all.get(img.dataset.cid); if (c && img.src !== c.img) img.src = c.img; })); } }, 60000);

let camQ = { cat: 'all', q: '', place: null };
function camRef() {
  if (camQ.place) return camQ.place;
  const h = camera.positionCartographic.height; if (h < 4e6) { const c = centerLatLon(); if (c) return { ...c, name: 'la zone affichée' }; }
  return { lat: S.loc.lat, lon: S.loc.lon, name: S.loc.name || 'toi' };
}
function renderCams() {
  const chips = Object.entries(CAMCAT).map(([k, [e, n]]) => `<button class="chip ${camQ.cat === k ? 'on' : ''}" data-cc="${k}">${e} ${n}</button>`).join('');
  openSheet('Caméras en direct', '', `
    <form class="camsearch" id="camF" action="#" role="search"><input type="search" id="camQ" placeholder="Ville, quartier, pays… (ex. Cocody, Londres, Shibuya)" value="${esc(camQ.place?.name || '')}" enterkeyhint="search"><button class="btn pri" id="camGo" type="submit">Voir</button></form>
    <div class="chips">${chips}</div>
    <div id="camHero"></div>
    <div id="camHead" class="camhead"></div>
    <div id="camGrid" class="camgrid"></div>
    <div id="camMore"></div>`);
  $$('[data-cc]').forEach(b => b.onclick = () => { camQ.cat = b.dataset.cc; $$('[data-cc]').forEach(x => x.classList.toggle('on', x === b)); renderCamList(true); });
  const goPlace = async g => {
    camQ.place = g; camQ._fetched = {}; $('#camQ').value = g.name;
    $('#camHero').innerHTML = ''; placePhoto(g.name, g.lat, g.lon, g.country).then(ph => { if (ph && camQ.place === g && $('#camHero')) $('#camHero').innerHTML = heroHtml(g.name, ph, g.sub); });
    flyTo(g.lat, g.lon, g.country ? 2.5e6 : 90000, null, -90, 1.6);
    renderCamList(true);
    if (S.keys.windy) { $('#camHead').innerHTML = `<span class="muted">Je cherche les webcams autour de ${esc(g.name)}…</span>`; try { await CM.windyNear(g.lat, g.lon, g.country ? 250 : 80, S.keys.windy, camQ.cat); const n = CM.list({ lat: g.lat, lon: g.lon, max: 1 })[0]; if (!g.country && (!n || n._d > 80)) await CM.windyNear(g.lat, g.lon, 250, S.keys.windy, camQ.cat); drawCams(); } catch {} renderCamList(true); }
    $('#camF')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const go = async (v, first) => {
    if (!v) { camQ.place = null; return renderCamList(); }
    if (first) return goPlace(first);
    $('#camHead').innerHTML = `<span class="muted">Je cherche « ${esc(v)} »…</span>`;
    const g = await geocode(v).catch(() => null);
    if (!g) { $('#camHead').innerHTML = `<span class="warn">Je ne trouve pas « ${esc(v)} ». Vérifie l'orthographe, ou essaie la ville ou le pays.</span>`; return; }
    goPlace(g);
  };
  attachSuggest($('#camQ'), { onPick: goPlace, onEnter: go, after: $('#camF') });
  $('#camQ').addEventListener('search', () => { if (!$('#camQ').value) { camQ.place = null; $('#camHero').innerHTML = ''; renderCamList(); } });
  if (camQ.place) placePhoto(camQ.place.name, camQ.place.lat, camQ.place.lon, camQ.place.country).then(ph => { if (ph && $('#camHero')) $('#camHero').innerHTML = heroHtml(camQ.place.name, ph, camQ.place.sub); });
  renderCamList(true);
}
function renderCamList(animate) {
  const grid = $('#camGrid'); if (!grid) return;
  const ref = camRef();
  if (camQ.place && S.keys.windy && camQ.cat !== 'all' && camQ.cat !== 'fav' && !camQ._fetched?.[camQ.cat + camQ.place.name]) { camQ._fetched = { ...(camQ._fetched || {}), [camQ.cat + camQ.place.name]: 1 }; CM.windyNear(ref.lat, ref.lon, 120, S.keys.windy, camQ.cat).then(() => { drawCams(); renderCamList(); }).catch(() => {}); }
  let list = camQ.cat === 'golden'
    ? CM.list({ lat: ref.lat, lon: ref.lon, max: 6000 }).filter(c => { const e = sunEl(c.lat, c.lon); return e > -5 && e < 7; }).slice(0, 40)
    : CM.list({ lat: ref.lat, lon: ref.lon, cat: camQ.cat, max: 40 });
  let mixed = false;
  if (!camQ.place && list.length && list[0]._d > 600 && camQ.cat !== 'fav' && camQ.cat !== 'golden') {
    // rien près d'ici : on montre le monde, en mêlant les villes et les sources
    const pool = CM.list({ cat: camQ.cat, max: 5000 }); const byCity = new Map();
    for (const c of pool) { const k = c.src === 'windy' ? (c.country || 'monde') : c.src; if (!byCity.has(k)) byCity.set(k, []); byCity.get(k).push(c); }
    const buckets = [...byCity.values()].map(b => b.sort(() => Math.random() - .5)); list = [];
    const per = new Map(); list = [];
    for (const c of pool.filter(CM.isVideo).map(c => [c, CM.scenic(c) + Math.random()]).sort((a, b) => b[1] - a[1]).map(x => x[0])) { const k = c.src + ':' + (c.city || ''); const n = per.get(k) || 0; if (n >= 3) continue; per.set(k, n + 1); list.push(c); if (list.length >= 24) break; } const seen = new Set(list.map(c => c.id));
    for (const b of buckets) b.sort((x, y) => CM.scenic(y) - CM.scenic(x) || Math.random() - .5);
    for (let r = 0; list.length < 40 && r < 40; r++) for (const b of buckets) { if (b[r] && !seen.has(b[r].id)) list.push(b[r]); if (list.length >= 40) break; }
    list.forEach(c => c._d = dist(ref.lat, ref.lon, c.lat, c.lon)); mixed = true;
  }
  const total = [...CM.all.values()].length;
  const near = list.length && list[0]._d;
  const far = camQ.place && near > (camQ.place.country ? 600 : 150);
  $('#camHead').innerHTML = far
    ? `<div class="farnote"><b>${esc(camQ.place.name)}</b> : aucune caméra publique dans les sources chargées. Les plus proches sont à ${fmtKm(near)}, les voici.${!S.keys.windy ? ' Avec la clé gratuite Windy, ARGOS ajoute les webcams du monde entier, Afrique comprise.<div class="acts" style="margin-top:8px"><button class="btn pri" id="howKey2">Ajouter la clé Windy</button></div>' : ''}</div>`
    : camQ.place ? `<b>${esc(camQ.place.name)}</b> · caméras les plus proches d'abord${CM.deadCount() ? ` · <span class="muted">${CM.deadCount()} hors ligne écartées</span>` : ''}`
    : `<b>${total.toLocaleString('fr-FR')}</b> caméras publiques sur le globe · ${mixed ? 'aucune tout près de ' + esc(ref.name || '') + ', voici le monde en direct' : 'triées depuis ' + esc(ref.name || '')}${CM.deadCount() ? ` · <span class="muted">${CM.deadCount()} hors ligne écartées</span>` : ''}`;
  if (!list.length) grid.innerHTML = `<p class="note">${camQ.cat === 'golden' ? 'Aucune caméra chargée n\'est au lever ou au coucher du soleil en ce moment. Ajoute la clé Windy pour couvrir tous les fuseaux horaires.' : camQ.cat === 'fav' ? 'Pas encore de favori. Ouvre une caméra et touche ☆ pour la garder ici.' : 'Aucune caméra dans cette catégorie pour l\'instant.'}</p>`;
  else grid.innerHTML = list.map((c, k) => `<button class="camcard ${animate ? 'pop' : ''}" style="--k:${Math.min(k, 12)}" data-card data-open="${esc(c.id)}"><div class="camimg">${camMedia(c)}<span class="badge ${c.every <= 5 || c.liveVideo || c.hls ? 'live' : ''}">${c.hls || c.liveVideo ? 'VIDÉO EN DIRECT' : c.every <= 5 ? 'DIRECT' : c.video ? 'VIDÉO' : '📷 ' + humanEvery(c.every)}</span>${CM.favs.has(c.id) ? '<span class="star">★</span>' : ''}</div><div class="camtx"><b>${esc(c.title)}</b><small>${esc([c.city, c.country].filter(Boolean).join(', '))}${Number.isFinite(c._d) ? ' · ' + fmtKm(c._d) : ''}</small></div></button>`).join('');
  wireMedia(grid);
  $$('[data-open]').forEach(b => b.onclick = e => { const v = $('#viewer'); v.style.setProperty('--ox', e.clientX + 'px'); v.style.setProperty('--oy', e.clientY + 'px'); openCamView(b.dataset.open, list.map(c => c.id)); });
  const m = $('#camMore');
  m.innerHTML = `<div class="acts"><button class="btn pri" id="wallGo">Mur d'écrans</button><button class="btn" id="cineGo">🎬 Mode cinéma</button><button class="btn" id="tpGo">🎲 Téléportation</button>${liveSearchBtn(camQ.place?.name || ref.name || '')}</div>
    ${!S.keys.windy ? `<div class="card ${camQ.place && near > 150 ? 'glow' : ''}" style="margin-top:12px"><b>Ouvrir toutes les caméras du monde</b><p class="note" style="margin:6px 0 0">Sans clé, ARGOS montre les caméras officielles de plusieurs pays (voir la liste plus bas). Avec une clé gratuite Windy, tu ajoutes des dizaines de milliers de webcams publiques sur tous les continents, Abidjan comprise quand il y en a.</p><div class="acts"><button class="btn" id="howKey">Comment avoir la clé</button></div></div>` : ''}
    ${near && near > 300 && !camQ.place ? `<p class="note">La caméra publique la plus proche de ${esc(ref.name)} est à ${fmtKm(near)}.</p>` : ''}
    ${coverageHtml()}<div class="sec">Sources</div><div class="list">${SOURCES.filter(s => !s.eu || CM.counts[s.id]).map(s => { const st = s.eu ? (CM.counts[s.id] ? { v: 'ok' } : status['cam:eu']?.v === 'err' ? { v: 'err' } : null) : status['cam:' + s.id]; return `<div class="row"><span class="ic">${!st ? '⚪' : st.v === 'ok' ? '🟢' : st.v === 'err' ? '🔴' : '🟡'}</span><div class="tx"><b>${esc(s.name)} <span class="muted" style="font-weight:500">${CM.counts[s.id] ? CM.counts[s.id].toLocaleString('fr-FR') : ''}</span></b><small style="white-space:normal">${esc(s.note)}${st?.v === 'err' ? ' · indisponible pour l\'instant' : ''}${s.id === 'windy' && !S.keys.windy ? ' · clé à ajouter dans Réglages' : ''}</small></div></div>`; }).join('')}</div>
    <p class="note">Uniquement des caméras publiées pour être vues par le public : aucune caméra privée, aucun flux détourné. Webcams Windy : Webcams provided by <a href="https://www.windy.com/" target="_blank" rel="noopener">windy.com</a>.</p>`;
  $('#tpGo').onclick = teleport;
  $('#cineGo').onclick = () => { if (!list.length) return; openCamView(list[0].id, list.map(c => c.id)); cinema(true); };
  $('#wallGo').onclick = () => openWall(list.slice(0, 9).map(c => c.id), camQ.place?.name || ref.name);
  $$('[data-cov]').forEach(b => b.onclick = () => { const q = $('#camQ'); if (!q) return; q.value = b.dataset.cov; q.closest('form').requestSubmit ? q.closest('form').requestSubmit() : q.closest('form').dispatchEvent(new Event('submit', { cancelable: true })); });
  const hk2 = $('#howKey2'); if (hk2) hk2.onclick = () => openSheet('Clé Windy gratuite', 'Une seule fois, cinq minutes', noKeyHtml(''));
  const hk = $('#howKey'); if (hk) hk.onclick = () => openSheet('Clé Windy gratuite', 'Une seule fois, cinq minutes', noKeyHtml(''));
}
// pays couverts sans clé, avec le nombre de caméras ; un toucher cherche le pays
function coverageHtml() {
  const by = new Map();
  for (const c of CM.all.values()) if (c.src !== 'windy' && c.country) by.set(c.country, (by.get(c.country) || 0) + 1);
  const rows = [...by.entries()].sort((a, b) => b[1] - a[1]);
  if (!rows.length) return '';
  return `<div class="sec">Pays couverts sans clé</div><div class="chips wrap">${rows.map(([k, n]) => `<button class="chip" data-cov="${esc(k)}">${esc(k)} <span class="muted">${n.toLocaleString('fr-FR')}</span></button>`).join('')}</div>
    <p class="note">${rows.length} pays ou territoires pour l'instant. Pas encore de source officielle ouverte et gratuite pour l'Afrique, l'Amérique du Sud et la plus grande partie de l'Asie : ARGOS en ajoute à chaque version. ${S.keys.windy ? 'Ta clé Windy couvre déjà le reste du monde.' : 'La clé gratuite Windy couvre déjà le reste du monde, Côte d\'Ivoire comprise quand une webcam y est publiée.'}</p>`;
}
function sunEl(lat, lon, t = Date.now()) {
  const n = t / 86400000 + 2440587.5 - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360, g = (357.528 + 0.9856003 * n) * RAD;
  const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, eps = (23.439 - 0.0000004 * n) * RAD;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam)), ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
  const gmst = (280.46061837 + 360.98564736629 * n) % 360, ha = (gmst + lon - ra / RAD) * RAD;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
}
function teleport() {
  const pool = [...CM.all.values()].filter(c => !CM.isDead(c.id)); if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  toast('🎲', 'Téléportation', [pick.city, pick.country].filter(Boolean).join(', ') || pick.title, '', 2500);
  flyTo(pick.lat, pick.lon, 6000, null, -35, 3);
  const near = CM.list({ lat: pick.lat, lon: pick.lon, max: 12 }).map(c => c.id);
  openCamView(pick.id, [pick.id, ...near.filter(x => x !== pick.id)]);
}
const fmtKm = d => d < 1 ? Math.round(d * 1000) + ' m' : d < 10 ? d.toFixed(1).replace('.', ',') + ' km' : Math.round(d).toLocaleString('fr-FR') + ' km';
const humanEvery = s => s < 60 ? s + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : '1 h';

// visionneuse plein écran, balayage gauche/droite entre caméras
let viewList = [], viewIdx = 0;
function openCamView(id, list) {
  tvZap = null;
  viewList = list && list.length ? list : [id]; viewIdx = Math.max(0, viewList.indexOf(id));
  $('#viewer').classList.add('open'); wakeOn(); showView();
}
function showView() {
  const c = CM.all.get(viewList[viewIdx]); if (!c) return;
  const fav = CM.favs.has(c.id);
  $('#vMedia').innerHTML = camMedia(c, true); wireMedia($('#vMedia')); const mi = $('#vMedia .camv'); if (mi) { mi.addEventListener('load', placeWm); mi.addEventListener('loadedmetadata', placeWm); } setTimeout(placeWm, 60);
  $('#vTitle').innerHTML = `<b>${esc(c.title)}</b><small>${esc([c.city, c.country].filter(Boolean).join(', '))} · <span class="${c.hls || c.liveVideo ? 'green' : ''}">${esc(CM.cadence(c))}</span></small><small id="vFresh"></small>`;
  const hv = $('#vMedia video[data-hls]'); if (hv) { hv.addEventListener('error', () => { const m = $('#hlsErr'); if (!m) return; hv.remove(); m.hidden = false; CM.markDead(c.id); freshUi(); if (c.img) { m.classList.add('ph'); m.innerHTML = `<img class="camv" src="${esc(CM.imgUrl(c, 0, 20))}" alt=""><p>Le direct vidéo de cette caméra ne répond pas. Voici sa dernière photo.</p>`; } else { m.innerHTML = '<p>Cette caméra ne diffuse pas en ce moment. Je passe à la suivante…</p>'; const id = c.id; setTimeout(() => { if (viewList[viewIdx] === id && viewList.length > 1) $('#vNext').click(); }, 1500); } }); playHls(hv, c.hls).catch(() => hv.dispatchEvent(new Event('error'))); }
  freshUi();
  $('#vFav').textContent = fav ? '★' : '☆'; $('#vFav').classList.toggle('on', fav);
  $('#vSrc').innerHTML = `${esc(CM.srcName(c.src))}${c.page ? ` · <a href="${esc(c.page)}" target="_blank" rel="noopener">page de la caméra</a>` : ''}${c.src === 'windy' ? ' · Webcams provided by <a href="https://www.windy.com/" target="_blank" rel="noopener">windy.com</a>' : ''}`;
  $('#vPos').textContent = viewList.length > 1 ? `${viewIdx + 1} / ${viewList.length}` : '';
  S.selected = { kind: 'cam', id: c.id };
}
let cineTimer = 0;
// Écran allumé pendant qu'on regarde (Screen Wake Lock, Safari iOS 16.4+)
let wakeL = null, wakeWant = false;
const watching = () => $('#viewer').classList.contains('open') || $('#wall').classList.contains('open');
async function wakeOn() { wakeWant = true; if (wakeL || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return; try { wakeL = await navigator.wakeLock.request('screen'); wakeL.addEventListener('release', () => { wakeL = null; }); if (!wakeWant) wakeOff(); } catch { wakeL = null; } }
function wakeOff() { if (watching()) return; wakeWant = false; const l = wakeL; wakeL = null; if (l) l.release().catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && watching()) wakeOn(); });
function cinema(on) {
  clearInterval(cineTimer); $('#vCine').classList.toggle('on', !!on);
  if (!on) return;
  toast('🎬', 'Mode cinéma', 'Une nouvelle caméra toutes les 10 secondes. Touche 🎬 pour arrêter.', '', 3500);
  cineTimer = setInterval(() => { const m = $('#vMedia'); m.classList.add('fade'); setTimeout(() => { $('#vNext').click(); m.classList.remove('fade'); }, 500); }, 10000);
}
function closeView() { cinema(false); $('#viewer').classList.remove('rot', 'immersive', 'fill'); fsSize(); fsPage(false); const fsEl = document.fullscreenElement || document.webkitFullscreenElement; if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document); $('#viewer').classList.remove('tv', 'immersive', 'bars'); $('#vCine').style.display = ''; $('#viewer').classList.remove('open'); wakeOff(); const v0 = $('#vMedia video'); if (v0 && v0._hls) v0._hls.destroy(); $('#vMedia').innerHTML = ''; tvZap = null; $('#vFav').style.display = ''; $('#vMap').style.display = ''; }
$('#vX').onclick = closeView;
$('#vCine').onclick = () => cinema(!$('#vCine').classList.contains('on'));
$('#vFav').onclick = () => { const c = viewList[viewIdx]; const on = CM.toggleFav(c); $('#vFav').textContent = on ? '★' : '☆'; $('#vFav').classList.toggle('on', on); toast(on ? '⭐' : '☆', on ? 'Ajoutée aux favoris' : 'Retirée des favoris', '', '', 2000); };
$('#vMap').onclick = () => { const c = CM.all.get(viewList[viewIdx]); closeView(); if (c) { setTab('globe'); flyTo(c.lat, c.lon, 4000, null, -35); } };
$('#vPrev').onclick = () => { if (tvZap && tvArr.length) { tvZap.i = (tvZap.i - 1 + tvArr.length) % tvArr.length; return playTv(tvArr[tvZap.i]); } viewIdx = (viewIdx - 1 + viewList.length) % viewList.length; showView(); };
$('#vNext').onclick = () => { if (tvZap && tvArr.length) { tvZap.i = (tvZap.i + 1) % tvArr.length; return playTv(tvArr[tvZap.i]); } viewIdx = (viewIdx + 1) % viewList.length; showView(); };
{ let x0 = null; const v = $('#viewer'); v.addEventListener('touchstart', e => { x0 = v.classList.contains('rot') ? e.touches[0].clientY : e.touches[0].clientX; }, { passive: true }); v.addEventListener('touchend', e => { if (x0 == null) return; const dx = (v.classList.contains('rot') ? e.changedTouches[0].clientY : e.changedTouches[0].clientX) - x0; if (Math.abs(dx) > 60) (dx < 0 ? $('#vNext') : $('#vPrev')).click(); x0 = null; }); }

// mur d'écrans plein écran, façon salle de contrôle
function openWall(ids, name) {
  ids = ids.filter(id => CM.all.get(id)); if (!ids.length) return toast('🖥️', 'Pas de caméra à afficher', '');
  const n = ids.length <= 1 ? 1 : ids.length <= 4 ? 2 : 3;
  $('#wallGrid').style.gridTemplateColumns = `repeat(${n},1fr)`;
  $('#wallGrid').innerHTML = ids.map(id => { const c = CM.all.get(id); return `<button class="wt" data-w="${esc(id)}">${c.player ? `<iframe src="${esc(c.player)}" allow="autoplay" loading="lazy"></iframe>` : c.video ? `<video src="${esc(c.video)}" autoplay muted loop playsinline></video>` : `<img data-cid="${esc(id)}" src="${esc(CM.imgUrl(c))}" alt="">`}<span class="wl"><i></i>${esc(c.title)}</span></button>`; }).join('');
  wireMedia($('#wallGrid'));
  $('#wallName').textContent = (name ? name + ' · ' : '') + ids.length + ' caméras';
  $('#wall').classList.add('open'); wakeOn();
  $$('[data-w]').forEach(b => b.onclick = () => openCamView(b.dataset.w, ids));
}
$('#wallX').onclick = () => { $('#wall').classList.remove('open'); $('#wallGrid').innerHTML = ''; wakeOff(); };
setInterval(() => { if ($('#wall').classList.contains('open')) $('#wallClock').textContent = fmtT(Date.now()); }, 1000);

function openCam(id) { openCamView(id, [id]); }
async function camsNear(lat, lon, name) {
  camQ.place = { lat, lon, name }; setTab('cams');
  if (S.keys.windy) { try { await CM.windyNear(lat, lon, 150, S.keys.windy); drawCams(); renderCamList(true); } catch {} }
}
function liveSearchBtn(name) { return `<a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('live ' + name)}&sp=EgJAAQ%253D%253D">Directs vidéo publics</a>`; }
function noKeyHtml(name) { return `<p>Windy publique gratuitement les webcams du monde entier. Il faut une clé personnelle, à créer une seule fois :</p><ol class="steps"><li>Ouvre le site <b>api.windy.com</b>, rubrique <b>Webcams API</b>, et crée un compte gratuit.</li><li>Dans « API keys », crée une clé <b>Webcams</b> (offre gratuite).</li><li>Copie-la ici : Réglages › Clés › Windy.</li></ol><div class="acts"><button class="btn pri" onclick="ARGOS.tab('settings')">Ouvrir les réglages</button>${name ? liveSearchBtn(name) : ''}</div>`; }

// =====================================================================
// TÉLÉVISION GRATUITE ET OFFICIELLE DU MONDE
// =====================================================================
let tvList = null, tvQ = { f: 'here', q: '', g: null }, tvArr = [], tvZap = null, ytLive = {}, ytLiveAt = 0;
// directs YouTube en cours des chaînes de la liste, repérés chaque heure par le robot (data/ytlive.json)
async function loadYtLive() {
  if (Date.now() - ytLiveAt < 10 * 60e3) return ytLive;
  try { const d = await getJSON(new URL('./data/ytlive.json?h=' + Math.floor(Date.now() / 600000), location.href).href, { key: 'ytlive', timeout: 12000 }); ytLive = d.live || {}; ytLiveAt = Date.now(); } catch { /* garde le précédent */ }
  return ytLive;
}
const tvEmbed = c => !c.yt || !!youtubeEmbed(c.url, ytLive);
async function loadTv() {
  await loadYtLive();
  if (tvList) { tvList.forEach(x => { x.embed = tvEmbed(x); }); return tvList; }
  const c = await idb.get('tv');
  if (c && Date.now() - c.at < 12 * 3600e3) { tvList = fixList(c.list); tvList.forEach(x => { x.embed = tvEmbed(x); }); return tvList; }
  try { const txt = await getJSON(TV_URL, { text: true, key: 'tv', timeout: 30000 }); tvList = parseM3U(txt); idb.set('tv', { at: Date.now(), list: tvList }); tvList.forEach(x => { x.embed = tvEmbed(x); }); }
  catch { tvList = c ? fixList(c.list) : []; tvList.forEach(x => { x.embed = tvEmbed(x); }); }
  return tvList;
}
function hereCountry() {
  // pays où se trouve le téléphone : d'après la position (GPS ou choisie), sinon le fuseau horaire
  let best = null, bd = 1e9; for (const p of PLACES) { const d = dist(S.loc.lat, S.loc.lon, p.lat, p.lon); if (d < bd) { bd = d; best = p; } }
  return best || PLACES[0];
}
async function renderTv() {
  openSheet('Télé gratuite', 'Chaînes officielles du monde, en direct', '<p class="note">Chargement de la liste des chaînes…</p>');
  const list = await loadTv(); if (S.tab !== 'tv') return;
  const here = hereCountry();
  const groups = [...new Set(list.map(c => c.group))].sort((a, b) => frCountry(a).localeCompare(frCountry(b), 'fr'));
  openSheet('Télé gratuite', `${list.length.toLocaleString('fr-FR')} chaînes · ${groups.length} pays`, `
    <div class="camsearch"><input type="search" id="tvQ" placeholder="Chaîne ou pays (ex. France 24, RTI, Brésil)" value="${esc(tvQ.q)}"></div>
    <div class="chips"><button class="chip" data-tf="here">📍 ${esc(here.fr)}</button><button class="chip" data-tf="news">📰 Infos</button><button class="chip" data-tf="sport">⚽ Sport</button><button class="chip" data-tf="open">🌍 Partout</button><button class="chip" data-tf="all">Tous les pays</button></div>
    <div id="tvBody"></div>
    <p class="note" style="margin-top:12px">Liste du projet Free-TV, qui ne garde que les chaînes diffusées gratuitement et officiellement par leurs éditeurs. ARGOS repère le pays où tu es et masque les chaînes que leur éditeur bloque hors de leur territoire, pour ne te montrer que ce qui marche d'ici. Ce blocage vient des chaînes : ARGOS ne le contourne pas. Les grands matchs payants (Canal+, beIN…) n'y sont pas.</p>`);
  const draw = () => {
    $$('[data-tf]').forEach(b => b.classList.toggle('on', b.dataset.tf === tvQ.f && !tvQ.g));
    let arr = list.filter(c => c.https || c.yt); let hereEmpty = false;
    // chaînes réservées à un autre pays : masquées, elles ne marcheraient pas d'ici
    const inHere = c => here.names.some(n => n.toLowerCase() === c.group.toLowerCase()) || frCountry(c.group) === here.fr;
    const hidden = arr.filter(c => c.geo && !inHere(c)).length;
    if (!tvQ.showGeo) arr = arr.filter(c => !c.geo || inHere(c));
    const k = tvQ.q.toLowerCase();
    if (k) arr = arr.filter(c => (c.name + ' ' + c.group + ' ' + frCountry(c.group)).toLowerCase().includes(k));
    else if (tvQ.g) arr = arr.filter(c => c.group === tvQ.g);
    else if (tvQ.f === 'here') { const h = arr.filter(inHere); if (!h.length) { arr = arr.filter(c => c.news && !c.geo); hereEmpty = true; } else arr = h; }
    else if (tvQ.f === 'news') arr = arr.filter(c => c.news);
    else if (tvQ.f === 'sport') arr = arr.filter(c => c.sport);
    else if (tvQ.f === 'open') arr = arr.filter(c => !c.geo);
    if (tvQ.f === 'all' && !k && !tvQ.g) { $('#tvBody').innerHTML = '<div class="chips wrap">' + groups.map(g => `<button class="chip" data-tg="${esc(g)}">${esc(frCountry(g))} <span class="muted">${list.filter(c => c.group === g).length}</span></button>`).join('') + '</div>'; $$('[data-tg]').forEach(b => b.onclick = () => { tvQ.g = b.dataset.tg; draw(); }); return; }
    const geoNote = hidden ? `<p class="note">${tvQ.showGeo ? `${hidden} chaînes réservées à leur pays sont affichées : elles ne marcheront pas depuis ${esc(here.fr)}.` : `${hidden} chaînes réservées à d'autres pays sont masquées : elles ne marchent pas depuis ${esc(here.fr)}.`} <a href="#" id="tvGeo">${tvQ.showGeo ? 'Les masquer' : 'Les afficher quand même'}</a></p>` : '';
    const head = geoNote + (tvQ.g ? `<div class="camhead"><button class="btn" id="tvBack">‹ Pays</button> <b>${esc(frCountry(tvQ.g))}</b></div>` : (tvQ.f === 'here' && !k ? (hereEmpty ? `<div class="camhead">Tu es en <b>${esc(here.fr)}</b>. La liste officielle gratuite n'a pas encore de chaîne de ce pays : voici les chaînes d'info ouvertes au monde entier, qui marchent d'ici.</div>` : `<div class="camhead">Tu es en <b>${esc(here.fr)}</b> : les chaînes de ce pays et celles ouvertes à tous marchent depuis ici.</div>`) : ''));
    arr.sort((a, b) => (a.embed === b.embed ? 0 : a.embed ? -1 : 1)); tvArr = arr.slice(0, 120);
    $('#tvBody').innerHTML = head + (arr.length ? '<div class="tvgrid">' + tvArr.map(c => `<button class="tvc" data-tv="${esc(c.url)}">${c.logo ? `<img src="${esc(c.logo)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'tvl',textContent:'${esc(c.name.slice(0, 2).toUpperCase())}'}))">` : `<span class="tvl">${esc(c.name.slice(0, 2).toUpperCase())}</span>`}<b>${esc(c.name)}</b><small>${esc(frCountry(c.group))}${c.geo ? (inHere(c) ? ' · <span class="green">ton pays</span>' : ' · <span class="amber">bloquée ici</span>') : ''}${!c.embed ? ' · <span class="muted">s\'ouvre ailleurs</span>' : c.yt ? ' · YouTube' : ''}</small></button>`).join('') + '</div>' : '<p class="note">Aucune chaîne gratuite officielle dans cette liste pour ce choix.</p>');
    const tg = $('#tvGeo'); if (tg) tg.onclick = e => { e.preventDefault(); tvQ.showGeo = !tvQ.showGeo; draw(); };
    const tb = $('#tvBack'); if (tb) tb.onclick = () => { tvQ.g = null; tvQ.f = 'all'; draw(); };
    $$('[data-tv]').forEach(b => b.onclick = () => playTv(list.find(c => c.url === b.dataset.tv)));
  };
  $$('[data-tf]').forEach(b => b.onclick = () => { tvQ.f = b.dataset.tf; tvQ.g = null; tvQ.q = ''; $('#tvQ').value = ''; draw(); });
  $('#tvQ').oninput = e => { tvQ.q = e.target.value.trim(); draw(); };
  draw();
}
function playTv(c) {
  if (!c) return;
  $('#viewer').classList.add('open', 'tv'); wakeOn(); viewList = []; tvZap = { i: Math.max(0, tvArr.indexOf(c)) }; $('#vPos').textContent = tvArr.length > 1 ? `${tvZap.i + 1} / ${tvArr.length} · glisse pour zapper` : ''; $('#vFav').style.display = 'none'; $('#vMap').style.display = 'none'; $('#vCine').style.display = 'none';
  $('#vTitle').innerHTML = `<b>${esc(c.name)}</b><small>${esc(frCountry(c.group))}${c.geo ? ' · réservée à son pays par l\'éditeur' : ''}</small>`;
  $('#vSrc').innerHTML = c.note ? `${esc(c.note)}${c.alt ? ` · <a href="${esc(c.alt)}" target="_blank" rel="noopener">${esc(c.altName || 'site officiel')}</a>` : ''}` : 'Flux officiel gratuit · liste Free-TV';
  if (c.yt) {
    const e = youtubeEmbed(c.url, ytLive), chan = /\/live\/?$/.test(c.url);
    $('#vMedia').innerHTML = e ? `<iframe class="camv" src="${esc(e)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>` : `<div class="vmsg"><p>${chan ? `${esc(c.name)} n'a pas de direct en cours sur sa chaîne YouTube officielle. ARGOS le lancera ici dès qu'il reprend (vérifié toutes les heures).` : `${esc(c.name)} ne permet de regarder son direct que sur sa propre page YouTube.`}</p><a class="btn" href="${esc(c.url)}" target="_blank" rel="noopener">S'ouvre ailleurs : YouTube</a>${c.alt ? ` <a class="btn" href="${esc(c.alt)}" target="_blank" rel="noopener">${esc(c.altName || 'Site officiel')}</a>` : ''}</div>`;
    placeWm(); return;
  }
  $('#vMedia').innerHTML = '<video class="camv" playsinline autoplay x-webkit-airplay="allow"></video><div class="vmsg" id="tvErr" hidden></div>';
  const v = $('#vMedia video');
  v.addEventListener('error', () => { const m = $('#tvErr'); if (!m) return; m.hidden = false; m.innerHTML = c.geo ? `<p>${esc(c.name)} limite son direct à son pays (${esc(frCountry(c.group))}). Il marchera quand tu y seras.</p>` : `<p>Le direct de ${esc(c.name)} ne répond pas pour l'instant. La chaîne a peut-être changé son adresse.</p>`; });
  v.addEventListener('loadedmetadata', placeWm); v.addEventListener('playing', () => { $('#vPlay').textContent = '⏸'; }); v.addEventListener('pause', () => { $('#vPlay').textContent = '▶️'; });
  playHls(v, c.url).catch(() => v.dispatchEvent(new Event('error')));
  $('#vMute').textContent = v.muted ? '🔇' : '🔊';
  placeWm();
}
// logo ARGOS posé sur l'image, en haut au centre (là où les chaînes mettent rarement le leur)
function placeWm() {
  const wm = $('#vWm'), box = $('#vMedia'); if (!wm || !box) return;
  const el = box.querySelector('.camv'); const R = box.getBoundingClientRect();
  let w = R.width, h = R.height;
  const nw = el?.videoWidth || el?.naturalWidth || (el?.tagName === 'IFRAME' ? 16 : 0), nh = el?.videoHeight || el?.naturalHeight || (el?.tagName === 'IFRAME' ? 9 : 0);
  if (nw && nh) { const k = Math.min(R.width / nw, R.height / nh); w = nw * k; h = nh * k; }
  wm.style.top = (R.top + (R.height - h) / 2 + 8) + 'px'; wm.style.left = (R.left + R.width / 2) + 'px'; wm.hidden = !el;
}
addEventListener('resize', () => setTimeout(placeWm, 150));
// plein écran : vrai plein écran quand l'appareil le permet, sinon mode immersif (iPhone)
const phonePortrait = () => matchMedia('(pointer:coarse)').matches && innerHeight > innerWidth;
function fsUi() { const v = $('#viewer'); v.classList.toggle('hasvid', !!$('#vMedia video')); v.classList.toggle('single', !(tvZap ? tvArr.length > 1 : viewList.length > 1)); }
function fsSize() { const v = $('#viewer'); if (!v.classList.contains('rot')) { v.style.removeProperty('--fsW'); v.style.removeProperty('--fsH'); return; } const coarse = matchMedia('(pointer:coarse)').matches; const sw = Math.max(screen.width, screen.height), sh = Math.min(screen.width, screen.height); const vvh = (window.visualViewport && visualViewport.height) || 0; const W = coarse ? Math.max(sw, innerHeight, vvh, document.documentElement.clientHeight) : innerHeight; const H = coarse ? Math.max(sh, innerWidth) : innerWidth; v.style.setProperty('--fsW', W + 'px'); v.style.setProperty('--fsH', H + 'px'); }
let fsTheme = null; function fsPage(on) { document.documentElement.classList.toggle('fsOn', on); const m = $('#themeColor'); if (!m) return; if (on) { if (fsTheme == null) fsTheme = m.content; m.content = '#000000'; } else if (fsTheme != null) { m.content = fsTheme; fsTheme = null; } }
function setRot(on) { $('#viewer').classList.toggle('rot', on); fsSize(); }
function exitFull() { const v = $('#viewer'); const fsEl = document.fullscreenElement || document.webkitFullscreenElement; if (fsEl) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch {} } v.classList.remove('immersive', 'rot', 'bars', 'fill'); fsSize(); fsPage(false); setTimeout(placeWm, 250); }
function toggleFull() {
  const v = $('#viewer');
  if (v.classList.contains('immersive')) return exitFull();
  fsUi(); v.classList.add('immersive'); v.classList.remove('bars'); v.classList.toggle('fill', LS.get('fsFill', true) !== false); fsPage(true);
  const req = v.requestFullscreen || v.webkitRequestFullscreen;
  let real = false;
  if (req && !/iPhone|iPod/.test(navigator.userAgent)) { try { const r = req.call(v); real = true; if (r && r.then) r.then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => { if (phonePortrait()) setRot(true); }); } catch { real = false; } }
  // iPhone : Safari ne met pas une page en plein écran, ARGOS occupe tout l'écran et tourne l'image en paysage
  if (!real && phonePortrait()) setRot(true);
  setTimeout(placeWm, 300);
}
$('#vFsX').onclick = e => { e.stopPropagation(); exitFull(); };
$('#vRot').onclick = e => { e.stopPropagation(); setRot(!$('#viewer').classList.contains('rot')); };
$('#vFit').onclick = e => { e.stopPropagation(); const on = !$('#viewer').classList.contains('fill'); $('#viewer').classList.toggle('fill', on); LS.set('fsFill', on); };
$('#vNative').onclick = e => { e.stopPropagation(); const vd = $('#vMedia video'); if (!vd) return; try { if (vd.webkitEnterFullscreen) vd.webkitEnterFullscreen(); else if (vd.requestFullscreen) vd.requestFullscreen(); } catch {} };
$('#vSPrev').onclick = e => { e.stopPropagation(); $('#vPrev').click(); };
$('#vSNext').onclick = e => { e.stopPropagation(); $('#vNext').click(); };
addEventListener('keydown', e => { if (!$('#viewer').classList.contains('open')) return; if (e.key === 'ArrowRight') $('#vNext').click(); else if (e.key === 'ArrowLeft') $('#vPrev').click(); else if (e.key === 'Escape') { if ($('#viewer').classList.contains('immersive')) exitFull(); else closeView(); } });
{ const onSz = () => { const v = $('#viewer'); if (v.classList.contains('rot') && innerWidth > innerHeight && matchMedia('(pointer:coarse)').matches) v.classList.remove('rot'); fsSize(); }; addEventListener('resize', onSz); addEventListener('orientationchange', () => setTimeout(onSz, 300)); if (window.visualViewport) visualViewport.addEventListener('resize', onSz); }
$('#vFull').onclick = toggleFull;
$('#vMedia').addEventListener('click', e => { if (e.target.closest('a,button')) return; const v = $('#viewer'); if (v.classList.contains('immersive')) v.classList.toggle('bars'); });
$('#vPlay').onclick = () => { const v = $('#vMedia video'); if (!v) return; v.paused ? v.play() : v.pause(); };
$('#vMute').onclick = () => { const v = $('#vMedia video'); if (!v) return; v.muted = !v.muted; $('#vMute').textContent = v.muted ? '🔇' : '🔊'; };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && !$('#viewer').classList.contains('rot')) { $('#viewer').classList.remove('immersive', 'fill'); fsPage(false); } setTimeout(placeWm, 200); });

// =====================================================================
// MENU « PLUS »
// =====================================================================
function renderMore() {
  const tiles = [['above', '🔭', 'Au-dessus de moi', 'Avions et satellites dans ton ciel, vue caméra'], ['pulse', '💓', 'Pouls de la planète', 'Le monde maintenant, briefing vocal, tour du monde'], ['alerts', '🔔', 'Alertes', alertsLog.length + ' dernières'], ['settings', '⚙️', 'Réglages', 'Position, clés, sources, alertes']];
  openSheet('Plus', '', '<div class="tiles">' + tiles.map(([k, e, n, s]) => `<button class="tile" data-mt="${k}"><span>${e}</span><b>${n}</b><small>${esc(s)}</small></button>`).join('') + '</div>');
  $$('[data-mt]').forEach(b => b.onclick = () => b.dataset.mt === 'alerts' ? $('#alertBtn').click() : setTab(b.dataset.mt));
}

// =====================================================================
// ONGLETS
// =====================================================================
function setTab(t, quiet) {
  S.tab = t; const dt = ['above', 'pulse', 'settings'].includes(t) ? 'more' : t; $$('#dock button').forEach(b => b.classList.toggle('on', b.dataset.tab === dt));
  if (quiet) return;
  if (t === 'globe') { closeSheet(); return; }
  if (t === 'track') return renderTrack();
  if (t === 'cams') renderCams();
  if (t === 'tv') renderTv();
  if (t === 'more') renderMore();
  if (t === 'above') renderAbove();
  if (t === 'pulse') renderPulse();
  if (t === 'news') renderNews();
  if (t === 'settings') renderSettings();
}
$$('#dock button').forEach(b => b.onclick = () => setTab(b.dataset.tab));

// ---------- SUIVRE : vols et navires ----------
let trackMode = 'air';
const ftFmt = p => `${p.ground ? 'au sol' : alt(p.alt)} · ${kmh(p.gs || 0)}`;
function planeRow(p) { return `<button class="row" data-hex="${esc(p.hex)}"><span class="ic">✈️</span><div class="tx"><b>${esc(p.cs || p.reg || p.hex.toUpperCase())}${p.type ? ' <span class="muted" style="font-weight:500">' + esc(p.type) + '</span>' : ''}</b><small>${esc([p.reg, p.desc].filter(Boolean).join(' · ') || 'code ' + p.hex.toUpperCase())}</small></div><span class="rt">${ftFmt(p)}</span></button>`; }
function shipRow(s) { return `<button class="row" data-mmsi="${s.mmsi}"><span class="ic">🚢</span><div class="tx"><b>${esc(s.name || 'MMSI ' + s.mmsi)}</b><small>${esc(SHIPTYPE(s.type))}${s.dest ? ' · vers ' + esc(s.dest) : ''}</small></div><span class="rt">${(s.sog ?? 0).toFixed(1)} nd</span></button>`; }
function wireTrack() {
  $$('[data-hex]').forEach(b => b.onclick = () => { const p = air.get(b.dataset.hex); select({ kind: 'air', hex: b.dataset.hex }, true); if (p) flyTo(p.lat, p.lon, 300000, { kind: 'air', hex: b.dataset.hex }); });
  $$('[data-mmsi]').forEach(b => b.onclick = () => { const s = ships.get(+b.dataset.mmsi); if (s) { flyTo(s.lat, s.lon, 40000); select({ kind: 'ship', mmsi: s.mmsi }, true); } });
}
async function trackFlights(q) {
  const r = $('#trRes'); const raw = q.trim(); if (!raw) return;
  r.innerHTML = '<p class="note">Je cherche dans le ciel en direct…</p>';
  const Q = raw.toUpperCase().replace(/^VOL\s+/, '').replace(/\s+/g, '');
  let list = [];
  try {
    if (/^[0-9A-F]{6}$/.test(Q) && /\d/.test(Q)) list = await adsb('hex', Q.toLowerCase());
    else if (/^[A-Z0-9]{1,2}-[A-Z0-9]{3,5}$/.test(Q) || /^N\d{1,5}[A-Z]{0,2}$/.test(Q)) list = await adsb('reg', Q);
    else {
      const m = /^([A-Z]{2}|[A-Z]\d|\d[A-Z]|[A-Z]{3})(\d{1,4}[A-Z]?)$/.exec(Q);
      if (m) { const icao = m[1].length === 3 ? m[1] : AIRLINES[m[1]]; list = await adsb('cs', (icao || m[1]) + m[2]); if (!list.length && icao && m[1].length === 2) list = await adsb('cs', m[1] + m[2]); }
    }
  } catch {}
  if (!list.length && !/\d/.test(Q)) {
    // compagnie : vols visibles dont l'indicatif commence par son code
    const code = Q.length === 3 ? Q : AIRLINES[Q.slice(0, 2)];
    if (code && Q.length <= 3) { const hits = [...air.values()].filter(p => (p.cs || '').startsWith(code)); if (hits.length) { r.innerHTML = `<div class="sec">${hits.length} vols ${esc(code)} visibles</div><div class="list">${hits.slice(0, 40).map(planeRow).join('')}</div>`; return wireTrack(); } }
    // aéroport ou ville : avions dans un rayon de 40 milles nautiques
    const g = await geocode(/a[ée]roport|airport/i.test(raw) || raw.length !== 3 ? raw : raw + ' airport').catch(() => null);
    if (g) {
      try {
        const near = await adsb('point', g.lat.toFixed(3), g.lon.toFixed(3), 40); near.forEach(a => upsertPlane(a, 'regional'));
        const ps = near.map(a => air.get((a.hex || '').toLowerCase())).filter(Boolean).sort((x, y) => (x.alt || 0) - (y.alt || 0));
        flyTo(g.lat, g.lon, 250000);
        r.innerHTML = ps.length ? `<div class="sec">${ps.length} avions autour de ${esc(g.name)}</div><div class="list">${ps.slice(0, 60).map(planeRow).join('')}</div>` : `<p class="note">Aucun avion capté autour de ${esc(g.name)} en ce moment par les récepteurs ouverts.</p>`;
        return wireTrack();
      } catch {}
    }
  }
  list.forEach(a => upsertPlane(a, 'regional'));
  const ps = list.map(a => air.get((a.hex || '').toLowerCase())).filter(Boolean);
  if (ps.length === 1) { const p = ps[0]; r.innerHTML = `<div class="list">${planeRow(p)}</div>`; wireTrack(); select({ kind: 'air', hex: p.hex }, true); flyTo(p.lat, p.lon, 300000, { kind: 'air', hex: p.hex }); return; }
  r.innerHTML = ps.length ? `<div class="list">${ps.map(planeRow).join('')}</div>` : `<p class="note">« ${esc(raw)} » n'est pas en l'air en ce moment, ou aucun récepteur ouvert ne le capte. Essaie le numéro de vol (AF702, ET935), l'immatriculation (F-HPJA, TU-TSX), une compagnie (AFR, ou HF pour Air Côte d'Ivoire) ou un aéroport (Abidjan, CDG).</p>`;
  wireTrack();
}
async function trackShips(q) {
  const r = $('#trRes'); const raw = q.trim().toLowerCase();
  if (!S.layers.ships) { S.layers.ships = true; save(); renderChips(); }
  if (!ships.size) { r.innerHTML = '<p class="note">Je charge les navires…</p>'; await pollShips(); }
  let hits = [...ships.values()];
  if (raw) hits = hits.filter(s => String(s.mmsi).includes(raw) || String(s.imo || '').includes(raw) || (s.name || '').toLowerCase().includes(raw) || (s.dest || '').toLowerCase().includes(raw) || (s.cs || '').toLowerCase() === raw);
  hits.sort((a, b) => (b.sog || 0) - (a.sog || 0));
  if (!$('#trRes')) return;
  r.innerHTML = hits.length ? `<div class="sec">${hits.length.toLocaleString('fr-FR')} navires${raw ? ' trouvés' : ' en mer en ce moment'}</div><div class="list">${hits.slice(0, 60).map(shipRow).join('')}</div>` : `<p class="note">Aucun navire « ${esc(q)} » dans la zone couverte en ce moment.</p>`;
  wireTrack();
}
function renderTrack() {
  const chips = trackMode === 'air' ? ['AF702', 'HF', 'ET935', 'Abidjan', 'CDG', 'Au-dessus de moi'] : ['Tous', 'Helsinki', 'Tallinn', 'Stockholm', 'Viking'];
  openSheet('Suivre', 'Vols et navires en direct', `
    <div class="seg"><button data-tm="air" class="${trackMode === 'air' ? 'on' : ''}">✈️ Vols</button><button data-tm="sea" class="${trackMode === 'sea' ? 'on' : ''}">🚢 Navires</button></div>
    <form class="camsearch" id="trF" action="#" role="search"><input type="search" id="trQ" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${trackMode === 'air' ? 'Vol, immatriculation, compagnie, aéroport' : 'Navire, MMSI, IMO ou destination'}"><button class="btn pri" type="submit">Chercher</button></form>
    <div class="chips">${chips.map(x => `<button class="chip" data-tq="${x}">${x}</button>`).join('')}</div>
    <div id="trRes"></div>
    <p class="note">${trackMode === 'air' ? 'Positions ADS-B ouvertes (adsb.lol, airplanes.live, adsb.fi) et OpenSky. Touche un vol pour voir sa trajectoire, son altitude et sa vitesse, et le suivre sur le globe.' : 'Navires : AIS ouvert de Digitraffic (CC BY 4.0), qui couvre la mer Baltique et les côtes de Finlande. Les sources AIS mondiales gratuites ne délivrent plus de clé ou sont payantes, donc ARGOS ne peut pas encore suivre un navire au large de l\'Afrique.'}</p>`);
  $$('[data-tm]').forEach(b => b.onclick = () => { trackMode = b.dataset.tm; renderTrack(); });
  const go = q => trackMode === 'air' ? (/au.dessus/i.test(q) ? setTab('above') : trackFlights(q)) : trackShips(q === 'Tous' ? '' : q);
  $('#trF').addEventListener('submit', e => { e.preventDefault(); $('#trQ').blur(); go($('#trQ').value); });
  $$('[data-tq]').forEach(b => b.onclick = () => { $('#trQ').value = b.dataset.tq === 'Tous' ? '' : b.dataset.tq; go(b.dataset.tq); });
  if (trackMode === 'sea') { trackShips(''); return; }
  const vis = [...air.values()].filter(p => !p.ground && dist(S.loc.lat, S.loc.lon, p.lat, p.lon) < 400).sort((x, y) => dist(S.loc.lat, S.loc.lon, x.lat, x.lon) - dist(S.loc.lat, S.loc.lon, y.lat, y.lon));
  $('#trRes').innerHTML = vis.length ? `<div class="sec">Près de toi</div><div class="list">${vis.slice(0, 15).map(planeRow).join('')}</div>` : '';
  wireTrack();
}

// ---------- AU-DESSUS DE MOI ----------
let aboveData = { air: [], sats: [], sunEl: null };
async function computeAbove() {
  const o = S.loc;
  let planes = [];
  try {
    const list = await adsb('point', o.lat.toFixed(3), o.lon.toFixed(3), 60);
    for (const a of list) upsertPlane(a, 'regional');
    planes = list.map(a => air.get(a.hex.toLowerCase())).filter(Boolean).map(p => { const la = lookAngles(o, p.lat, p.lon, p.alt); return { p, ...la, d: dist(o.lat, o.lon, p.lat, p.lon) }; }).sort((a, b) => a.d - b.d);
  } catch {}
  let sats = [], sunEl = null;
  if (sat.ready) { const m = await ask({ type: 'above', t: T(), obs: o, minEl: 5, max: 400 }); if (m) { sats = m.list; sunEl = m.sunEl; } }
  aboveData = { air: planes, sats, sunEl, at: Date.now() };
  return aboveData;
}
async function renderAbove() {
  openSheet('Au-dessus de moi', `${S.loc.name || ''} · ${S.loc.src === 'GPS' ? 'position GPS' : 'position par défaut'}`, `<canvas id="sky"></canvas><div class="acts" style="justify-content:center"><button class="btn pri" id="arBtn">📱 Pointer vers le ciel</button><button class="btn" id="gps">📍 ${S.loc.src === 'GPS' ? 'Actualiser ma position' : 'Utiliser ma position'}</button></div><div id="abList"><p class="note">Je regarde le ciel…</p></div>`);
  $('#gps').onclick = async () => { if (await locate(false)) renderAbove(); };
  $('#arBtn').onclick = startAR;
  const d = await computeAbove(); if (S.tab !== 'above') return;
  drawSky($('#sky'), d);
  const iss = d.sats.find(s => +sat.rows[s.i].NORAD_CAT_ID === ISS);
  const visSats = d.sats.filter(s => s.lit && d.sunEl < -6);
  let h = '';
  h += `<div class="grid2" style="margin-top:6px">${stat('Avions à moins de 110 km', d.air.length)}${stat('Satellites au-dessus de 5°', d.sats.length)}${stat('Visibles à l\'œil nu', d.sunEl < -6 ? visSats.length : 'il fait jour')}${stat('ISS', iss ? `<span class="green">là, à ${Math.round(iss.el)}°</span>` : 'pas maintenant')}</div>`;
  h += '<div class="sec">Avions les plus proches</div><div class="list">' + (d.air.slice(0, 15).map(x => `<button class="row" data-hex="${x.p.hex}"><span class="ic">✈️</span><div class="tx"><b>${esc(x.p.cs || x.p.hex.toUpperCase())} <span class="muted" style="font-weight:500">${esc(x.p.type || '')}</span></b><small>${x.p.ground ? 'au sol' : alt(x.p.alt)} · ${kmh(x.p.gs)} · vers le ${card8(x.p.trk)}</small></div><span class="rt">${x.d.toFixed(1)} km<br><span class="muted">${x.el > 0 ? Math.round(x.el) + '° ' + card8(x.az) : 'horizon'}</span></span></button>`).join('') || '<p class="note">Aucun avion capté autour de toi pour l\'instant. La couverture dépend des récepteurs bénévoles de la région.</p>') + '</div>';
  h += '<div class="sec">Satellites au-dessus de toi</div><div class="list">' + d.sats.slice(0, 20).map(s => `<button class="row" data-sat="${s.i}"><span class="ic">${+sat.rows[s.i].NORAD_CAT_ID === ISS ? '🛰️' : s.lit ? '✨' : '•'}</span><div class="tx"><b>${esc(satName(s.i))}</b><small>${Math.round(s.range).toLocaleString('fr-FR')} km · ${s.lit ? 'au soleil' : 'dans l\'ombre'}</small></div><span class="rt">${Math.round(s.el)}°<br><span class="muted">${card8(s.az)}</span></span></button>`).join('') + '</div>';
  const issI = sat.byNorad.get(ISS); if (issI != null) h += '<div id="issP"></div>';
  $('#abList').innerHTML = h;
  $$('[data-hex]').forEach(b => b.onclick = () => select({ kind: 'air', hex: b.dataset.hex }, true));
  $$('[data-sat]').forEach(b => b.onclick = () => select({ kind: 'sat', i: +b.dataset.sat }, true));
  if (issI != null) showPasses(issI, '#issP');
}
function drawSky(cv, d) {
  if (!cv) return; const W = cv.clientWidth * (devicePixelRatio || 1); cv.width = cv.height = W; const g = cv.getContext('2d'); const R = W / 2 - 18 * devicePixelRatio, cx = W / 2, cy = W / 2; const dp = devicePixelRatio || 1;
  g.fillStyle = d.sunEl > 0 ? '#0d2a4d' : d.sunEl > -6 ? '#0a1a33' : '#050b18'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,170,255,.22)'; g.lineWidth = dp; [30, 60].forEach(e => { g.beginPath(); g.arc(cx, cy, R * (90 - e) / 90, 0, 7); g.stroke(); });
  g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  g.fillStyle = '#8ea3c7'; g.font = `700 ${12 * dp}px ui-monospace,monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
  [['N', 0], ['E', 90], ['S', 180], ['O', 270]].forEach(([t, a]) => { const p = proj(a, -6); g.fillText(t, p[0], p[1]); });
  function proj(az, el) { const r = R * (90 - el) / 90; return [cx + r * Math.sin(az * RAD), cy - r * Math.cos(az * RAD)]; }
  for (const s of d.sats) { const [x, y] = proj(s.az, s.el); const iss = +sat.rows[s.i].NORAD_CAT_ID === ISS; g.fillStyle = iss ? '#FFD166' : s.lit ? '#fff' : 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x, y, (iss ? 5 : 1.8) * dp, 0, 7); g.fill(); if (iss) { g.fillText('ISS', x, y - 12 * dp); } }
  for (const a of d.air) { if (a.el < 0) continue; const [x, y] = proj(a.az, a.el); g.save(); g.translate(x, y); g.rotate(a.p.trk * RAD); g.fillStyle = '#FFB547'; g.beginPath(); g.moveTo(0, -7 * dp); g.lineTo(5 * dp, 6 * dp); g.lineTo(-5 * dp, 6 * dp); g.fill(); g.restore(); g.fillStyle = '#ffd9a0'; g.font = `600 ${10 * dp}px -apple-system,sans-serif`; g.fillText(a.p.cs || '', x, y + 14 * dp); }
}

// ---------- réalité augmentée ----------
let arStream = null, arOri = { h: 0, p: 0, r: 0 }, arRaf = 0, arTimer = 0;
async function startAR() {
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) { const r = await DeviceOrientationEvent.requestPermission(); if (r !== 'granted') throw new Error('Accès aux capteurs refusé'); }
    arStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    $('#arVid').srcObject = arStream; $('#ar').classList.add('open');
    window.addEventListener('deviceorientation', onOri, true);
    await computeAbove(); arTimer = setInterval(computeAbove, 15000);
    arLoop();
  } catch (e) { toast('📱', 'Vue ciel impossible', e.message || 'La caméra ou les capteurs ne sont pas accessibles.'); stopAR(); }
}
function onOri(e) {
  const h = e.webkitCompassHeading != null ? e.webkitCompassHeading : (360 - (e.alpha || 0));
  arOri.h = arOri.h + (((h - arOri.h + 540) % 360) - 180) * .25; arOri.p = arOri.p + (((e.beta || 0) - 90) - arOri.p) * .25; arOri.r = e.gamma || 0;
}
function arLoop() {
  const cv = $('#arCan'); const dp = devicePixelRatio || 1; const W = cv.clientWidth * dp, H = cv.clientHeight * dp; if (cv.width !== W) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
  const vf = 62, hf = vf * W / H; const items = [];
  for (const a of aboveData.air) if (a.el > -2) items.push({ az: a.az, el: a.el, t: a.p.cs || a.p.hex.toUpperCase(), s: `${alt(a.p.alt)} · ${a.d.toFixed(0)} km`, c: '#FFB547' });
  for (const s of aboveData.sats) { const iss = +sat.rows[s.i].NORAD_CAT_ID === ISS; if (!iss && !s.lit) continue; items.push({ az: s.az, el: s.el, t: iss ? 'ISS' : satName(s.i), s: Math.round(s.range) + ' km', c: iss ? '#FFD166' : '#cfe6ff', small: !iss }); }
  for (const it of items) {
    const dx = ((it.az - arOri.h + 540) % 360) - 180, dy = it.el - arOri.p;
    if (Math.abs(dx) > hf / 1.6 || Math.abs(dy) > vf / 1.6) continue;
    const x = W / 2 + dx / hf * W, y = H / 2 - dy / vf * H;
    g.strokeStyle = it.c; g.lineWidth = 2 * dp; g.beginPath(); g.arc(x, y, (it.small ? 6 : 12) * dp, 0, 7); g.stroke();
    g.fillStyle = it.c; g.font = `700 ${(it.small ? 11 : 14) * dp}px -apple-system,sans-serif`; g.textAlign = 'center'; g.shadowColor = '#000'; g.shadowBlur = 6;
    g.fillText(it.t, x, y - (it.small ? 12 : 20) * dp); if (!it.small) { g.font = `600 ${11 * dp}px ui-monospace,monospace`; g.fillText(it.s, x, y + 26 * dp); } g.shadowBlur = 0;
  }
  $('#arInfo').textContent = `Cap ${Math.round(arOri.h)}° ${card8(arOri.h)} · hauteur ${Math.round(arOri.p)}° · ${aboveData.air.length} avions, ${aboveData.sats.filter(s => s.lit).length} satellites éclairés`;
  arRaf = requestAnimationFrame(arLoop);
}
function stopAR() { cancelAnimationFrame(arRaf); clearInterval(arTimer); window.removeEventListener('deviceorientation', onOri, true); if (arStream) arStream.getTracks().forEach(t => t.stop()); arStream = null; $('#ar').classList.remove('open'); }
$('#arX').onclick = stopAR;

// ---------- POULS DE LA PLANÈTE ----------
function pulseData() {
  const t = Date.now(); const q24 = quakes.filter(q => t - q.t < 86400e3); const strong = q24.reduce((a, b) => !a || b.mag > a.mag ? b : a, null);
  const nextL = launches.filter(l => l.net > t - 600000).sort((a, b) => a.net - b.net)[0];
  const evc = {}; events.forEach(e => evc[e.cat] = (evc[e.cat] || 0) + 1);
  const issP = (LS.get('issPasses', []) || []).filter(p => p.t > t)[0];
  return { q24, strong, nextL, evc, issP, planes: air.size, sats: sat.rows.length, ships: ships.size };
}
function renderPulse() {
  const d = pulseData(); const kpv = kp ? kp.v : null;
  const h = `<div class="grid2">${stat('Avions suivis', d.planes.toLocaleString('fr-FR'))}${stat('Satellites suivis', d.sats.toLocaleString('fr-FR'))}${stat('Séismes 24 h (M2,5+)', d.q24.length)}${stat('Plus fort', d.strong ? 'M ' + d.strong.mag.toFixed(1) : '—')}</div>
  ${d.strong ? `<button class="row" style="margin-top:8px" id="pStrong"><span class="ic">🌍</span><div class="tx"><b>M ${d.strong.mag.toFixed(1)} · ${esc(d.strong.place)}</b><small>${ago(d.strong.t)} · profondeur ${Math.round(d.strong.depth)} km</small></div></button>` : ''}
  ${d.nextL ? `<button class="row" style="margin-top:8px" id="pLaunch"><span class="ic">🚀</span><div class="tx"><b>${esc(d.nextL.name)}</b><small>${esc(d.nextL.loc)}</small></div><span class="rt" id="pl">${until(d.nextL.net)}</span></button>` : ''}
  ${d.issP ? `<div class="row" style="margin-top:8px"><span class="ic">🛰️</span><div class="tx"><b>ISS visible chez toi</b><small>${fmtD(d.issP.t)} à ${fmtT(d.issP.t, false)} · ${Math.round(d.issP.el)}° de haut</small></div><span class="rt">${until(d.issP.t).replace('dans ', '')}</span></div>` : ''}
  <div class="card" style="margin-top:8px"><div style="display:flex;justify-content:space-between"><b>🌌 Météo de l'espace</b><span class="mono">${kpv != null ? 'Kp ' + kpv.toFixed(1) : '—'}</span></div><div class="kp"><i style="left:${kpv != null ? Math.min(98, kpv / 9 * 100) : 0}%"></i></div><div class="note" style="margin-top:6px">${kpv == null ? 'Données NOAA en attente.' : kpv >= 7 ? 'Forte tempête géomagnétique : aurores possibles très loin des pôles.' : kpv >= 5 ? 'Tempête géomagnétique : aurores visibles en Europe du Nord et au Canada.' : 'Champ magnétique calme.'}</div></div>
  <div class="sec">Événements naturels en cours (NASA)</div><div class="grid2">${Object.entries(d.evc).sort((a, b) => b[1] - a[1]).map(([k, v]) => stat((CAT[k] || ['⚠️', k])[0] + ' ' + (CAT[k] || ['', k])[1], v)).join('') || '<p class="note">En attente…</p>'}</div>
  <div class="acts"><button class="btn pri" id="brief">🔊 Écouter le briefing</button><button class="btn" id="tour">🌐 Tour du monde en 60 s</button></div>`;
  openSheet('Pouls de la planète', 'Ce qui se passe maintenant', h, () => { const e = $('#pl'); if (e && d.nextL) e.textContent = until(d.nextL.net); });
  const s = $('#pStrong'); if (s) s.onclick = () => select({ kind: 'quake', id: d.strong.id }, true);
  const l = $('#pLaunch'); if (l) l.onclick = () => select({ kind: 'launch', id: d.nextL.id }, true);
  $('#brief').onclick = () => openDebrief(false, true);
  $('#tour').onclick = worldTour;
}
function briefingText() {
  const d = pulseData(); const parts = [];
  const hr = new Date().getUTCHours(); parts.push(hr < 12 ? 'Bonjour Charles.' : hr < 18 ? 'Bon après-midi Charles.' : 'Bonsoir Charles.');
  parts.push(`ARGOS suit en ce moment ${d.planes.toLocaleString('fr-FR')} avions et ${d.sats.toLocaleString('fr-FR')} satellites.`);
  if (d.strong) parts.push(`Le séisme le plus fort des dernières 24 heures a atteint une magnitude de ${d.strong.mag.toFixed(1).replace('.', ',')}, ${d.strong.place.replace(/^\d+ km [NSEW]+ of /, 'près de ')}.`);
  const hot = news.filter(g => g.kind !== 'sport').slice(0, 3); if (hot.length) parts.push('Dans l\'actualité, les médias parlent surtout de ' + hot.map(g => g.place.fr).join(', ') + '.');
  if (d.evc.volcanoes) parts.push(`${d.evc.volcanoes} volcans sont en activité selon la NASA.`);
  if (d.evc.severeStorms) parts.push(`${d.evc.severeStorms} tempêtes sont suivies sur les océans.`);
  if (sqkList.length) parts.push(`${sqkList.length} avion${sqkList.length > 1 ? 's déclarent' : ' déclare'} une urgence en vol.`);
  if (d.nextL) parts.push(`Prochain lancement : ${d.nextL.name.split('|')[0]}, ${until(d.nextL.net)}.`);
  if (d.issP) parts.push(`La station spatiale sera visible chez toi ${fmtD(d.issP.t)} à ${fmtT(d.issP.t, false)}.`);
  if (kp && kp.v >= 5) parts.push(`Tempête géomagnétique en cours, indice K ${Math.round(kp.v)}.`);
  return parts.join(' ');
}
function speak(text) {
  if (!('speechSynthesis' in window)) { toast('🔊', 'Lecture vocale indisponible', ''); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = 1.02;
  const v = speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang) && /Thomas|Amélie|Audrey|Daniel|Google/i.test(v.name)) || speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang)); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
async function worldTour() {
  closeSheet(); const d = pulseData(); const stops = [];
  const issI = sat.byNorad.get(ISS);
  if (issI != null) { const m = await ask({ type: 'detail', i: issI, t: T() }); if (m && m.ok) stops.push({ lat: m.lat, lon: m.lon, h: 3.5e6, say: `Voici la station spatiale internationale, à ${Math.round(m.alt)} kilomètres d'altitude, à ${Math.round(m.speed / 1000)} mille kilomètres heure.`, sel: { kind: 'sat', i: issI } }); }
  if (d.strong) stops.push({ lat: d.strong.lat, lon: d.strong.lon, h: 2e6, say: `Séisme de magnitude ${d.strong.mag.toFixed(1).replace('.', ',')}, ${ago(d.strong.t)}.`, sel: { kind: 'quake', id: d.strong.id } });
  const g = news.find(x => x.kind === 'crise'); if (g) stops.push({ lat: g.place.lat, lon: g.place.lon, h: 2.5e6, say: `${g.place.fr} : ${g.items.length} médias en parlent ces dernières heures.`, sel: { kind: 'news', i: news.indexOf(g) } });
  const v = events.find(e => e.cat === 'volcanoes'); if (v) stops.push({ lat: v.lat, lon: v.lon, h: 1.2e6, say: `Volcan actif : ${v.title}.`, sel: { kind: 'event', id: v.id } });
  if (d.nextL && Number.isFinite(d.nextL.lat)) stops.push({ lat: d.nextL.lat, lon: d.nextL.lon, h: 9e5, say: `Prochain lancement depuis ${d.nextL.loc.split(',')[0]}, ${until(d.nextL.net)}.`, sel: { kind: 'launch', id: d.nextL.id } });
  if (sqkList[0]) { const p = sqkList[0]; stops.push({ lat: p.lat, lon: p.lon, h: 4e5, say: `Avion en urgence : ${p.cs || 'indicatif inconnu'}.`, sel: { kind: 'air', hex: p.hex } }); }
  stops.push({ lat: S.loc.lat, lon: S.loc.lon, h: 1.2e6, say: `Et retour chez toi. Bonne journée.` });
  for (const s of stops) { flyTo(s.lat, s.lon, s.h, null, -90, 3); speak(s.say); await sleep(3200); if (s.sel) select(s.sel); await sleep(Math.max(4500, s.say.length * 65)); }
}

// ---------- DÉBRIEFING : le point de l'actualité, lu à voix haute ----------
const TITAN_AGENT = 'agent_1501m8gypmc0ef1rjshjw9sxfzsy'; // agent public de CLB Voix (aucune clé secrète dans la page)
const DEB_SRC = {
  'france24.com': 'France 24', 'rfi.fr': 'RFI', 'lemonde.fr': 'Le Monde', 'lefigaro.fr': 'Le Figaro', 'liberation.fr': 'Libération', 'francetvinfo.fr': 'franceinfo', 'franceinfo.fr': 'franceinfo',
  'radiofrance.fr': 'Radio France', 'bfmtv.com': 'BFMTV', 'tf1info.fr': 'TF1 Info', 'ouest-france.fr': 'Ouest-France', 'la-croix.com': 'La Croix', 'lepoint.fr': 'Le Point', 'lexpress.fr': "L'Express",
  '20minutes.fr': '20 Minutes', 'europe1.fr': 'Europe 1', 'rtl.fr': 'RTL', 'lesechos.fr': 'Les Échos', 'latribune.fr': 'La Tribune', 'tv5monde.com': 'TV5Monde', 'jeuneafrique.com': 'Jeune Afrique',
  'abidjan.net': 'Abidjan.net', 'fratmat.info': 'Fraternité Matin', 'linfodrome.com': "L'Infodrome", 'koaci.com': 'Koaci', 'rts.ch': 'RTS', 'rtbf.be': 'RTBF', 'lesoir.be': 'Le Soir', 'lalibre.be': 'La Libre',
  'ledevoir.com': 'Le Devoir', 'radio-canada.ca': 'Radio-Canada', 'lapresse.ca': 'La Presse', 'letemps.ch': 'Le Temps', 'euronews.com': 'Euronews', 'courrierinternational.com': 'Courrier international',
  'challenges.fr': 'Challenges', 'nouvelobs.com': "L'Obs", 'leparisien.fr': 'Le Parisien', 'sudouest.fr': 'Sud Ouest', 'ladepeche.fr': 'La Dépêche', 'aa.com.tr': 'Anadolu', 'lequipe.fr': "L'Équipe",
  'rmcsport.bfmtv.com': 'RMC Sport', 'eurosport.fr': 'Eurosport', 'sofoot.com': 'So Foot', 'footmercato.net': 'Foot Mercato', 'maxifoot.fr': 'Maxifoot', 'lesportif.ci': 'Le Sportif'
};
const debSrc = d => { d = String(d || '').toLowerCase().replace(/^www\./, ''); const k = Object.keys(DEB_SRC).find(x => d === x || d.endsWith('.' + x)); return k ? DEB_SRC[k] : null; };
const noAcc = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const DEB_TOPICS = [
  { id: 'iran', n: 'Iran', k: /\biran|teheran|khamenei|pezeshkian/ },
  { id: 'us', n: 'États-Unis', k: /etats-unis|etats unis|americain|washington|trump|maison blanche|pentagone|\bvance\b/ },
  { id: 'ukr', n: 'Ukraine et Russie', k: /ukrain|\bkiev\b|kyiv|zelensky|russ|moscou|kremlin|poutine/ },
  { id: 'mo', n: 'Moyen-Orient', k: /israel|gaza|hamas|liban|hezbollah|syrie|yemen|houthi|cisjordanie|irak/ },
  { id: 'fr', n: 'France', k: /\bfrance\b|francais|macron|elysee|matignon|assemblee nationale|\bparis\b/ },
  { id: 'af', n: "Afrique et Côte d'Ivoire", k: /ivoire|ivoirien|abidjan|afrique|africain|senegal|\bmali\b|burkina|\bniger\b|nigeria|congo|\brdc\b|soudan|ethiopie|kenya|cameroun|ghana|guinee|\btogo\b|benin|sahel/ },
  { id: 'as', n: 'Asie', k: /\bchine\b|chinois|pekin|taiwan|xi jinping|japon|coree|\binde\b|pakistan/ }
];
const DEB_STOP = new Set('les des une pour dans avec sur par aux est sont ont qui que quoi ses son leur plus apres avant entre contre selon cette ces deux trois face lors elle ils nous vous mais pas comme tout tous'.split(' '));
const words = t => new Set(noAcc(t).split(/[^a-z0-9]+/).filter(w => w.length > 3 && !DEB_STOP.has(w)));
function cleanTitle(t) { return String(t || '').replace(/^(DIRECT|REPORTAGE|ENQUÊTE|ENQUETE|INFO [A-Z0-9 ]+|VIDÉO|VIDEO|ANALYSE|ENTRETIEN|TÉMOIGNAGE|RÉCIT)\.\s+/i, '').replace(/\s+[|\-–—]\s+[^|\-–—]{2,40}$/, '').replace(/\s+/g, ' ').trim(); }

let deb = null, debBusy = false;
async function gdeltFr(q, span, max) {
  const d = await getJSON(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(q + ' sourcelang:french')}&mode=artlist&format=json&maxrecords=${max}&sort=datedesc&timespan=${span}`, { key: 'gdelt', timeout: 30000, gap: 5500 });
  const seen = new Set(), out = [];
  for (const a of d.articles || []) {
    const src = debSrc(a.domain); if (!src) continue;
    const title = cleanTitle(a.title); if (title.length < 25) continue;
    const k = noAcc(title).slice(0, 60); if (seen.has(k)) continue; seen.add(k);
    out.push({ title, src, url: a.url, t: parseGdeltDate(a.seendate), w: words(title) });
  }
  return out;
}
function pickTop(items, n) {
  for (const a of items) a.score = items.filter(b => b !== a && [...a.w].filter(x => b.w.has(x)).length >= 3).length;
  const out = [];
  for (const a of [...items].sort((x, y) => y.score - x.score || y.t - x.t)) { if (out.some(b => [...a.w].filter(x => b.w.has(x)).length >= 3)) continue; out.push(a); if (out.length >= n) break; }
  return out;
}
const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
const LIG = [['esp.1', 'Liga'], ['eng.1', 'Premier League'], ['fra.1', 'Ligue 1'], ['uefa.champions', 'Ligue des champions']];
const frDay = t => new Date(t).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Abidjan' });
const frHour = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' }).replace(':', ' h ');
async function sportData() {
  const out = { barca: null, games: [], err: [] };
  try {
    const j = await getJSON(ESPN + 'esp.1/teams/83/schedule', { timeout: 15000 });
    const ev = (j.events || []).map(e => { const c = e.competitions?.[0] || {}; const me = (c.competitors || []).find(x => String(x.id) === '83' || /barcelona/i.test(x.team?.displayName || '')); const op = (c.competitors || []).find(x => x !== me); return { t: Date.parse(e.date), done: !!c.status?.type?.completed, me, op, comp: e.league?.name || c.type?.text || '' }; }).filter(e => e.me && e.op);
    const past = ev.filter(e => e.done).sort((a, b) => b.t - a.t)[0], next = ev.filter(e => !e.done && e.t > Date.now() - 3 * 3600e3).sort((a, b) => a.t - b.t)[0];
    const sc = x => Number(x?.score?.value ?? x?.score?.displayValue ?? x?.score);
    out.barca = { past: past && { t: past.t, op: past.op.team?.displayName, a: sc(past.me), b: sc(past.op), home: past.me.homeAway === 'home' }, next: next && { t: next.t, op: next.op.team?.displayName, home: next.me.homeAway === 'home' } };
  } catch { out.err.push('calendrier du Barça'); }
  await Promise.all(LIG.map(async ([id, n]) => {
    try {
      const j = await getJSON(ESPN + id + '/scoreboard', { timeout: 15000 });
      for (const e of (j.events || []).slice(0, 6)) {
        const c = e.competitions?.[0]; if (!c) continue;
        const h = c.competitors.find(x => x.homeAway === 'home'), a = c.competitors.find(x => x.homeAway === 'away'); if (!h || !a) continue;
        const st = c.status?.type || {}; out.games.push({ lg: n, h: h.team.displayName, a: a.team.displayName, hs: h.score, as: a.score, state: st.state, done: st.completed, t: Date.parse(e.date) });
      }
    } catch { out.err.push(n); }
  }));
  return out;
}
async function buildDebrief(progress) {
  const at = Date.now(), fail = [];
  progress('Séismes…');
  if (!quakes.length) { try { await pollQuakes(); } catch {} }
  const q = quakes.filter(x => at - x.t < 86400e3 && x.mag >= 5).sort((a, b) => b.mag - a.mag).slice(0, 3);
  const big = quakes.filter(x => at - x.t < 3 * 86400e3 && at - x.t >= 86400e3 && x.mag >= 6.5).slice(0, 2);
  if (!quakes.length) fail.push('USGS (séismes)');
  progress('Actualité du monde…');
  let arts = [], feed = null;
  try { feed = await getJSON(new URL('./data/news.json?h=' + Math.floor(at / 600000), location.href).href, { timeout: 15000 }); } catch {}
  const fresh = feed && at - feed.at < 3 * 3600e3;
  const mk = a => ({ title: cleanTitle(a.title), src: a.src, url: a.url, t: a.t, kind: a.kind, w: words(a.title) });
  if (feed) arts = (feed.items || []).filter(a => a.kind !== 'sport' && at - a.t < 12 * 3600e3).map(mk);
  if (!fresh) { try { arts = arts.concat(await gdeltFr('(Iran OR Ukraine OR Russie OR Kremlin OR Washington OR Trump OR Macron OR France OR Israel OR Gaza OR Liban OR Chine OR Afrique OR Ivoire OR Abidjan)', '12h', 250)); } catch { if (!arts.length) fail.push('titres des médias'); } }
  const used = new Set(), topics = [];
  const lead = pickTop(arts, 2).filter(a => a.score >= 3); lead.forEach(a => used.add(a));
  if (lead.length) topics.push({ id: 'une', n: 'À la une', items: lead, count: lead.length });
  for (const tp of DEB_TOPICS) {
    const mine = arts.filter(a => !used.has(a) && tp.k.test(noAcc(a.title)));
    const top = pickTop(mine, 2); top.forEach(a => used.add(a));
    topics.push({ ...tp, items: top, count: mine.length });
  }
  const rest = pickTop(arts.filter(a => !used.has(a)), 6).filter(a => a.score >= 2).slice(0, 2);
  if (rest.length) topics.push({ id: 'autre', n: 'Ailleurs dans le monde', items: rest, count: rest.length });
  progress('Sport…');
  let sport = null, sportNews = [];
  try { sport = await sportData(); if (sport.err.length) fail.push('ESPN (' + sport.err.join(', ') + ')'); } catch { fail.push('ESPN (sport)'); }
  const sp = (feed?.items || []).filter(a => a.kind === 'sport' && at - a.t < 24 * 3600e3).map(mk);
  const bar = sp.filter(a => /barca|barcelone|flick|lamine|yamal/.test(noAcc(a.title)));
  sportNews = [...bar.slice(0, 1), ...pickTop(sp.filter(a => !bar.includes(a)), bar.length ? 1 : 2)];
  if (!sportNews.length && !fresh) { try { sportNews = pickTop(await gdeltFr('(Barça OR Liga OR "Premier League" OR "Ligue 1" OR "Ligue des champions" OR NBA OR CAN OR Mondial)', '24h', 120), 2); } catch {} }
  return { at, q, big, topics, sport, sportNews, fail };
}
const PAYS_EN = { Indonesia: 'Indonésie', Japan: 'Japon', Chile: 'Chili', Peru: 'Pérou', Mexico: 'Mexique', 'Papua New Guinea': 'Papouasie-Nouvelle-Guinée', Fiji: 'Fidji', Turkey: 'Turquie', Türkiye: 'Turquie', Greece: 'Grèce', Italy: 'Italie', China: 'Chine', Taiwan: 'Taïwan', Russia: 'Russie', California: 'Californie', Ecuador: 'Équateur', Colombia: 'Colombie', Argentina: 'Argentine', 'New Zealand': 'Nouvelle-Zélande', India: 'Inde', Nepal: 'Népal', 'Solomon Islands': 'Îles Salomon', Philippines: 'Philippines', Iceland: 'Islande', Algeria: 'Algérie', Morocco: 'Maroc', Ethiopia: 'Éthiopie', Bolivia: 'Bolivie', Guatemala: 'Guatemala', 'El Salvador': 'Salvador', Nicaragua: 'Nicaragua', 'Costa Rica': 'Costa Rica', Panama: 'Panama', Vanuatu: 'Vanuatu', Tonga: 'Tonga', Alaska: 'Alaska', Hawaii: 'Hawaï', 'Puerto Rico': 'Porto Rico', Afghanistan: 'Afghanistan', Pakistan: 'Pakistan', Myanmar: 'Birmanie', Iran: 'Iran', Iraq: 'Irak', Egypt: 'Égypte', Spain: 'Espagne', Portugal: 'Portugal', France: 'France' };
const placeFr = p => { let s = String(p || '').replace(/^\d+\s*km\s+[NSEW]+\s+of\s+/i, 'près de ').replace(/^near the coast of /i, 'au large de ').replace(/^off the coast of /i, 'au large de ').replace(/^(southern|northern|central) Mid-Atlantic Ridge/i, (m, a) => 'dorsale médio-atlantique' + (a.toLowerCase() === 'southern' ? ' sud' : a.toLowerCase() === 'northern' ? ' nord' : '')).replace(/Mid-Atlantic Ridge/i, 'dorsale médio-atlantique').replace(/\s+region$/i, '');
  for (const [en, fr] of Object.entries(PAYS_EN)) s = s.replace(new RegExp('\\b' + en + '\\b'), fr);
  return s.replace(/^près de ([AEIOUYÉÈHaeiouyéè])/, "près d'$1"); };
const magFr = m => m.toFixed(1).replace('.', ',');
function teamFr(n) { return ({ Barcelona: 'le Barça', 'Real Madrid': 'le Real Madrid', 'Atletico Madrid': "l'Atlético de Madrid", 'Atlético Madrid': "l'Atlético de Madrid", 'Paris Saint-Germain': 'le PSG', 'Bayern Munich': 'le Bayern' })[n] || n; }
function debriefScript(d) {
  const S2 = []; const h = new Date(d.at).getUTCHours();
  S2.push({ sec: 'intro', say: `${h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir'} Charles. Voici le débriefing ARGOS de ${frHour(d.at)}.` });
  if (d.q.length) S2.push({ sec: 'Séismes', src: 'USGS', say: 'Séismes. ' + d.q.map((x, i) => `${i ? 'Puis magnitude' : 'Le plus fort des dernières vingt-quatre heures : magnitude'} ${magFr(x.mag)}, ${placeFr(x.place)}, ${ago(x.t)}${x.tsunami ? ', avec une alerte tsunami' : ''}.`).join(' ') + (d.big.length ? ' Plus tôt cette semaine : ' + d.big.map(x => `magnitude ${magFr(x.mag)}, ${placeFr(x.place)}`).join(', ') + '.' : '') });
  else if (!d.fail.some(f => f.startsWith('USGS'))) S2.push({ sec: 'Séismes', src: 'USGS', say: 'Séismes : aucun séisme de magnitude 5 ou plus ces dernières vingt-quatre heures.' });
  for (const tp of d.topics) if (tp.items.length) S2.push({ sec: tp.n, items: tp.items, say: `${tp.n}. ` + tp.items.map(a => `Selon ${a.src} : ${a.title.replace(/[«»"]/g, '')}.`).join(' ') });
  const sp = [];
  const b = d.sport?.barca;
  if (b?.past) { const r = b.past.a > b.past.b ? 'victoire' : b.past.a < b.past.b ? 'défaite' : 'match nul'; sp.push(`Le Barça : dernier match, ${r} ${b.past.a} à ${b.past.b} ${b.past.home ? 'contre' : 'chez'} ${teamFr(b.past.op)}, ${frDay(b.past.t)}.`); }
  if (b?.next) sp.push(`Prochain match du Barça : ${b.next.home ? 'contre' : 'chez'} ${teamFr(b.next.op)}, ${frDay(b.next.t)} à ${frHour(b.next.t)}.`);
  const today = (d.sport?.games || []).filter(g => Math.abs(g.t - d.at) < 30 * 3600e3);
  for (const [, n] of LIG) { const gs = today.filter(g => g.lg === n).slice(0, 3); if (!gs.length) continue; sp.push(`${n} : ` + gs.map(g => g.state === 'pre' ? `${teamFr(g.h)} contre ${teamFr(g.a)} à ${frHour(g.t)}` : `${teamFr(g.h)} ${g.hs}, ${teamFr(g.a)} ${g.as}${g.done ? '' : ', en cours'}`).join(' ; ') + '.'); }
  if (!today.length && d.sport && !d.sport.err.length) sp.push("Pas de match aujourd'hui en Liga, en Premier League, en Ligue 1 ni en Ligue des champions.");
  for (const a of d.sportNews) sp.push(`Selon ${a.src} : ${a.title.replace(/[«»"]/g, '')}.`);
  if (sp.length) S2.push({ sec: 'Sport', src: 'ESPN, médias sportifs', items: d.sportNews, say: 'Sport. ' + sp.join(' ') });
  if (d.fail.length) S2.push({ sec: 'note', say: `Ces sources n'ont pas répondu : ${d.fail.join(', ')}.` });
  S2.push({ sec: 'fin', say: 'Fin du débriefing.' });
  return S2;
}

// lecture : voix de TITAN (agent ElevenLabs de CLB Voix), sinon voix française de l'appareil
const rd = { mode: null, conv: null, q: [], i: 0, rate: LS.get('debRate', 1), paused: false };
function bestFrVoice() { const vs = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)); return vs.find(v => /premium|enhanced|amélioré/i.test(v.name)) || vs.find(v => /Thomas|Amélie|Audrey|Aurélie|Daniel|Marie/i.test(v.name)) || vs.find(v => /fr-FR/i.test(v.lang)) || vs[0]; }
function sentences(text) { return text.match(/[^.!?;:]+[.!?;:]*/g)?.map(s => s.trim()).filter(Boolean) || [text]; }
function deviceSpeakFrom(i) {
  speechSynthesis.cancel(); rd.mode = 'device'; rd.i = i; rd.paused = false; debUi();
  const next = () => {
    if (rd.mode !== 'device') return; if (rd.i >= rd.q.length) { rd.mode = null; debUi(); return; }
    const u = new SpeechSynthesisUtterance(rd.q[rd.i]); u.lang = 'fr-FR'; u.rate = rd.rate; const v = bestFrVoice(); if (v) u.voice = v;
    u.onend = () => { if (rd.mode !== 'device' || rd.paused) return; rd.i++; next(); };
    u.onerror = e => { if (e.error === 'interrupted' || e.error === 'canceled') return; rd.i++; next(); };
    speechSynthesis.speak(u);
  };
  next();
}
async function titanSpeak(text) {
  rd.mode = 'titan-load'; debUi('Connexion à la voix de TITAN…');
  let Conversation;
  try { ({ Conversation } = await import('https://cdn.jsdelivr.net/npm/@elevenlabs/client@1.44.0/+esm')); } catch { return titanFail('module ElevenLabs introuvable'); }
  const opts = (withOverride) => ({
    agentId: TITAN_AGENT, connectionType: 'websocket',
    ...(withOverride ? { overrides: { agent: { firstMessage: text } } } : {}),
    onConnect: () => { rd.connAt = Date.now(); },
    onModeChange: m => { if (rd.mode && rd.mode.startsWith('titan')) { rd.mode = m.mode === 'speaking' ? 'titan' : 'titan-wait'; debUi(); } },
    onDisconnect: dd => { const quick = rd.connAt && Date.now() - rd.connAt < 6000; const was = rd.mode; rd.conv = null; if (was && was.startsWith('titan') && (quick || dd?.reason === 'error')) titanFail(dd?.message || dd?.closeReason || 'coupure'); else if (was && was.startsWith('titan')) { rd.mode = null; debUi(); } },
    onError: e => { console.warn('TITAN', e); }
  });
  try {
    try { rd.conv = await Conversation.startSession(opts(true)); }
    catch (e1) { if (!/override/i.test(String(e1?.message || e1))) throw e1; rd.conv = await Conversation.startSession(opts(false)); setTimeout(() => { try { rd.conv?.sendUserMessage('Lis ce texte à voix haute, mot pour mot, sans rien ajouter, sans commentaire et sans question à la fin, puis tais-toi : ' + text); } catch {} }, 1200); }
    try { rd.conv.setMicMuted(true); } catch {}
    // l'agent raccroche de lui-même à la fin ; sinon on coupe quand il a fini de parler
    clearInterval(rd.watch); rd.idle = 0;
    rd.watch = setInterval(() => { if (!rd.conv) return clearInterval(rd.watch); if (rd.mode === 'titan-wait') { if (++rd.idle > 12) stopRead(); } else rd.idle = 0; }, 1000);
  } catch (e) { titanFail(e?.message || String(e)); }
}
function titanFail(why) {
  try { rd.conv?.endSession(); } catch {} rd.conv = null;
  if (!rd.q.length) { rd.mode = null; debUi(); return; }
  const msg = /quota|credit|payment|billing|subscription|limit/i.test(why) ? "La voix de TITAN est bloquée côté ElevenLabs (paiement ou crédits du compte)." : /permission|notallowed|microphone|getusermedia/i.test(why) ? "La voix de TITAN a besoin de l'accès au micro (il reste coupé pendant la lecture)." : "La voix de TITAN ne répond pas pour l'instant.";
  toast('🔊', msg, "Je lis avec la voix française de l'iPhone.", '', 6000);
  rd.note = msg + " Lecture avec la voix française de l'appareil.";
  deviceSpeakFrom(0);
}
function stopRead() { clearInterval(rd.watch); const m = rd.mode; rd.mode = null; rd.paused = false; try { speechSynthesis.cancel(); } catch {} try { rd.conv?.endSession(); } catch {} rd.conv = null; if (m) debUi(); }
function startRead() {
  if (!deb) return; stopRead(); rd.note = '';
  const script = debriefScript(deb); rd.text = script.map(s => s.say).join(' '); rd.q = script.flatMap(s => sentences(s.say));
  if (LS.get('debVoice', 'titan') === 'titan') titanSpeak(rd.text);
  else if ('speechSynthesis' in window) deviceSpeakFrom(0);
  else toast('🔊', 'Lecture vocale indisponible sur cet appareil', '');
}
function debUi(extra) {
  const b = $('#debPlay'); if (!b) return;
  const m = rd.mode;
  b.textContent = m ? '⏹ Arrêter' : '▶️ Écouter';
  const p = $('#debPause'); if (p) { p.hidden = m !== 'device'; p.textContent = rd.paused ? '▶️ Reprendre' : '⏸ Pause'; }
  const st = $('#debSt'); if (st) st.textContent = extra || (m === 'titan' ? 'TITAN lit le débriefing…' : m === 'titan-wait' || m === 'titan-load' ? 'Connexion à la voix de TITAN…' : m === 'device' ? (rd.paused ? 'En pause' : 'Lecture avec la voix de l\'appareil…') : '') + (rd.note ? ' ' + rd.note : '');
  const hb = $('#debBtn'); if (hb) hb.classList.toggle('on', !!m);
}
function debHtml(d) {
  const sc = debriefScript(d);
  const blocks = sc.filter(s => !['intro', 'fin', 'note'].includes(s.sec)).map(s => {
    const it = s.items && s.items.length ? `<div class="list">${s.items.map(a => `<a class="row" href="${esc(a.url)}" target="_blank" rel="noopener"><span class="ic">📰</span><div class="tx"><b>${esc(a.title)}</b><small>${esc(a.src)} · ${ago(a.t)}</small></div></a>`).join('')}</div>` : '';
    const tx = s.sec === 'Sport' || s.sec === 'Séismes' ? `<p class="dtx">${esc(s.say.replace(/^(Séismes|Sport)\.\s*/, ''))}</p>` : '';
    return `<div class="sec">${esc(s.sec)}${s.src ? ` <span class="muted">· ${esc(s.src)}</span>` : ''}</div>${tx}${it}`;
  }).join('');
  const voice = LS.get('debVoice', 'titan');
  return `<div class="debctl"><button class="btn pri" id="debPlay">▶️ Écouter</button><button class="btn" id="debPause" hidden>⏸ Pause</button><button class="btn" id="debRe">↻ Mettre à jour</button></div>
  <div class="seg" style="margin-top:8px"><button data-dv="titan" class="${voice === 'titan' ? 'on' : ''}">🎙️ Voix de TITAN</button><button data-dv="device" class="${voice === 'device' ? 'on' : ''}">📱 Voix de l'iPhone</button></div>
  <label class="debrate">Vitesse <input type="range" id="debRate" min="0.8" max="1.4" step="0.05" value="${rd.rate}"><span id="debRateV">${rd.rate.toFixed(2).replace('.', ',')}×</span></label>
  <p class="note" id="debSt"></p>
  ${blocks || '<p class="note">Aucun point majeur à remonter pour l\'instant.</p>'}
  ${d.fail.length ? `<p class="warn">Sources sans réponse : ${esc(d.fail.join(', '))}. Je n'invente rien à leur place.</p>` : ''}
  <p class="note" style="margin-top:12px">Mis à jour à ${fmtT(d.at, false)}. Séismes : USGS. Actualité : titres des 12 dernières heures de médias reconnus (France 24, RFI, Le Monde, franceinfo, Jeune Afrique, BBC Afrique, Euronews), repris tels quels, sans réécriture. Les titres sont relevés toutes les heures. Sport : ESPN. La vitesse ne s'applique qu'à la voix de l'iPhone.</p>`;
}
function wireDeb() {
  $('#debPlay').onclick = () => rd.mode ? stopRead() : startRead();
  $('#debPause').onclick = () => { if (rd.mode !== 'device') return; if (rd.paused) { rd.paused = false; deviceSpeakFrom(rd.i); } else { rd.paused = true; speechSynthesis.cancel(); debUi(); } };
  $('#debRe').onclick = () => openDebrief(true);
  $$('[data-dv]').forEach(b => b.onclick = () => { LS.set('debVoice', b.dataset.dv); $$('[data-dv]').forEach(x => x.classList.toggle('on', x === b)); if (rd.mode) startRead(); });
  $('#debRate').oninput = e => { rd.rate = +e.target.value; LS.set('debRate', rd.rate); $('#debRateV').textContent = rd.rate.toFixed(2).replace('.', ',') + '×'; };
  $('#debRate').onchange = () => { if (rd.mode === 'device' && !rd.paused) deviceSpeakFrom(rd.i); };
  debUi();
}
async function openDebrief(force, autoplay) {
  if (debBusy) return;
  if (!force && deb && Date.now() - deb.at < 10 * 60000) { openSheet('Débriefing', 'Le point de l\'actualité · ' + fmtT(deb.at, false), debHtml(deb)); wireDeb(); if (autoplay) startRead(); return; }
  debBusy = true; stopRead();
  openSheet('Débriefing', 'Je rassemble les points importants…', `<p class="note" id="debProg">Séismes…</p>`);
  try { deb = await buildDebrief(t => { const e = $('#debProg'); if (e) e.textContent = t; }); }
  catch (e) { debBusy = false; openSheet('Débriefing', '', `<p class="warn">Le débriefing n'a pas pu se préparer : ${esc(e.message || 'erreur réseau')}.</p>`); return; }
  debBusy = false;
  openSheet('Débriefing', 'Le point de l\'actualité · ' + fmtT(deb.at, false), debHtml(deb)); wireDeb();
  debUi('Prêt. Touche Écouter pour l\'entendre.');
}
$('#debBtn').onclick = () => openDebrief(false, true);

// ---------- À LA UNE ----------
function renderNews() {
  const gs = news;
  const tabs = `<div class="hint" style="margin-top:0">${NEWSQ.map(q => `<button data-nf="${q.id}">${q.id === 'crise' ? '📰' : q.id === 'cata' ? '⚠️' : '⚽'} ${q.label}</button>`).join('')}<button data-nf="all">Tout</button></div>`;
  const quakeRows = quakes.filter(q => q.mag >= 5 && Date.now() - q.t < 48 * 3600e3).slice(0, 5).map(q => `<button class="row" data-q="${q.id}"><span class="ic">🌍</span><div class="tx"><b>Séisme M ${q.mag.toFixed(1)}</b><small>${esc(q.place)} · ${ago(q.t)}</small></div></button>`).join('');
  const cataTop = catas.filter(x => x.lvl !== 'Green' || x.cur).slice(0, 4);
  const cataHtml = `<div class="sec">🆘 Catastrophes en cours${catas.length ? ' · ' + catas.length : ''}</div>${cataTop.length ? `<div class="list">${cataTop.map(cataRow).join('')}</div>` : ''}<div class="acts" style="margin-top:8px"><button class="btn pri" id="cataAll">Voir toutes les alertes</button></div>`;
  openSheet('À la une', 'Actualité mondiale localisée sur le globe', cataHtml + tabs + `<div id="nlist"></div>` + (quakeRows ? `<div class="sec">Séismes forts (48 h)</div><div class="list">${quakeRows}</div>` : '') + `<p class="note" style="margin-top:12px">Titres des médias du monde recensés par le projet GDELT (12 dernières heures, en français et en anglais), placés sur le pays ou la ville cités. Mis à jour toutes les 15 minutes. ${news.length ? '' : 'Chargement…'}</p>`);
  const draw = f => { $('#nlist').innerHTML = '<div class="list">' + gs.filter(g => f === 'all' || g.kind === f).map(g => `<button class="row" data-ng="${news.indexOf(g)}"><span class="ic">${g.kind === 'sport' ? '⚽' : g.kind === 'cata' ? '⚠️' : '📰'}</span><div class="tx"><b>${esc(g.place.fr)}</b><small>${esc(g.items[0].title)}</small></div><span class="rt">${g.items.length}<br><span class="muted">${ago(g.t).replace('il y a ', '')}</span></span></button>`).join('') + '</div>'; $$('[data-ng]').forEach(b => b.onclick = () => openNewsPlace(news[+b.dataset.ng])); };
  wireCataRows($('#sheetBody')); const ca = $('#cataAll'); if (ca) ca.onclick = openCata; if (!catas.length) pollCata(true).then(() => { if (S.tab === 'news' && catas.length) renderNews(); });
  draw('all'); $$('[data-nf]').forEach(b => b.onclick = () => draw(b.dataset.nf)); $$('[data-q]').forEach(b => b.onclick = () => select({ kind: 'quake', id: b.dataset.q }, true));
  pollNews();
}
function openNewsPlace(g) {
  if (!g) return; flyTo(g.place.lat, g.place.lon, 2.2e6);
  openSheet((g.kind === 'sport' ? '⚽ ' : g.kind === 'cata' ? '⚠️ ' : '📰 ') + g.place.fr, `${g.label} · ${g.items.length} article${g.items.length > 1 ? 's' : ''}`, `<div class="acts" style="margin-top:0">${camBtn(g.place.lat, g.place.lon, g.place.fr)}${liveSearchBtn(g.place.fr)}</div><div class="list" style="margin-top:10px">${g.items.slice(0, 15).map(a => `<a class="row" href="${esc(a.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="ic">🗞️</span><div class="tx"><b style="white-space:normal">${esc(a.title)}</b><small>${esc(a.domain)} · ${ago(a.t)}</small></div></a>`).join('')}</div><p class="note">Le lieu est déduit du titre de l'article : il peut parfois se tromper. Ouvre l'article pour vérifier.</p>`);
}

// ---------- RÉGLAGES ----------
function renderSettings() {
  const st = Object.entries({ celestrak: 'Satellites · CelesTrak', adsb: 'Avions · ADS-B ouvert', opensky: 'Avions monde · OpenSky', usgs: 'Séismes · USGS', eonet: 'Événements · NASA EONET', gdacs: 'Catastrophes · GDACS (ONU, UE)', ll2: 'Lancements · Launch Library 2', swpc: 'Espace · NOAA SWPC', aurora: 'Aurores · NOAA', radar: 'Radar · RainViewer', ais: 'Navires · Digitraffic', windy: 'Caméras · Windy', firms: 'Feux · NASA FIRMS', gdelt: 'Actualité · GDELT', style: 'Fond de carte', eumetsat: 'Nuages · EUMETSAT' })
    .map(([k, n]) => { const s = status[k]; return `<div class="row"><span class="ic">${!s ? '⚪' : s.v === 'ok' ? '🟢' : s.v === 'err' ? '🔴' : '🟡'}</span><div class="tx"><b>${n}</b><small>${s ? (s.v === 'ok' ? 'répond' : s.v === 'err' ? 'indisponible' : 'chargement') + (s.msg ? ' · ' + esc(s.msg) : '') + ' · ' + ago(s.at) : 'pas encore utilisée'}</small></div></div>`; }).join('');
  openSheet('Réglages', 'ARGOS ' + VERSION, `
  <div class="sec">Ma position</div>
  <div class="row"><span class="ic">📍</span><div class="tx"><b>${esc(S.loc.name || '')}</b><small>${S.loc.lat.toFixed(4)}, ${S.loc.lon.toFixed(4)} · ${esc(S.loc.src || '')}</small></div></div>
  <div class="acts"><button class="btn pri" id="sGps">Utiliser le GPS</button><button class="btn" id="sAbj">Revenir à Abidjan</button></div>
  <p class="note">Le GPS sert au mode « Au-dessus de moi » et aux passages de l'ISS. Ta position reste sur ce téléphone.</p>
  <div class="sec">Apparence</div>
  <label class="sw">Thème sombre<input type="checkbox" id="thDark" ${S.theme === 'dark' ? 'checked' : ''}></label>
  <div class="sec">Satellites affichés</div>
  ${GROUPS.map(g => `<label class="sw">${g.name}${g.heavy ? ' <small class="muted">(lourd)</small>' : ''}<input type="checkbox" data-sg="${g.id}" ${S.sats[g.id] || g.id === 'stations' ? 'checked' : ''} ${g.id === 'stations' ? 'disabled' : ''}></label>`).join('')}
  <div class="sec">Alertes</div>
  <label class="sw">Alertes activées<input type="checkbox" id="aOn" ${S.alerts.on ? 'checked' : ''}></label>
  <label class="sw">Urgences aériennes (7700)<input type="checkbox" id="aSqk" ${S.alerts.sqk ? 'checked' : ''}></label>
  <label class="sw">Lancement dans l'heure<input type="checkbox" id="aL" ${S.alerts.launch ? 'checked' : ''}></label>
  <label class="sw">Gros titres de l'actualité<input type="checkbox" id="aN" ${S.alerts.news ? 'checked' : ''}></label>
  <label class="sw">Séisme à partir de<select id="aQ" style="width:90px">${[5, 5.5, 6, 6.5, 7].map(v => `<option ${S.alerts.quake == v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
  <div class="acts"><button class="btn" id="aNotif">🔔 Autoriser les notifications</button></div>
  <p class="note">Sur iPhone, les notifications marchent quand ARGOS est ajoutée à l'écran d'accueil (Partager › Sur l'écran d'accueil). Pour les passages de l'ISS, le bouton « Ajouter à mon calendrier » est le plus sûr : le rappel sonne même appli fermée.</p>
  <div class="sec">Clés gratuites (facultatives)</div>
  <p class="note">Elles restent sur ce téléphone. ARGOS ne crée aucun compte pour toi.</p>
  <label class="note" style="display:block;margin:8px 0 4px">Windy Webcams (caméras publiques du monde)</label><input type="password" id="kW" value="${esc(S.keys.windy)}" placeholder="Colle ta clé Windy">
  <label class="note" style="display:block;margin:10px 0 4px">NASA FIRMS (foyers de feu détectés par satellite)</label><input type="password" id="kF" value="${esc(S.keys.firms)}" placeholder="Colle ta MAP_KEY FIRMS">
  <div class="acts"><button class="btn pri" id="kSave">Enregistrer les clés</button></div>
  <div class="sec">Affichage</div>
  <label class="sw">Altitudes en pieds<input type="checkbox" id="uFt" ${S.units === 'ft' ? 'checked' : ''}></label>
  <label class="sw">Mode économie (batterie)<input type="checkbox" id="perf" ${S.perf ? 'checked' : ''}></label>
  <div class="sec">État des sources</div><div class="list">${st}</div>
  <div class="sec">À propos</div>
  <p class="note">ARGOS n'utilise que des données publiques et légales, dans le respect des conditions de chaque source : CelesTrak, adsb.lol, airplanes.live, adsb.fi, OpenSky Network, USGS, NASA (GIBS, EONET, FIRMS), NOAA SWPC, The Space Devs, Digitraffic, EUMETSAT, RainViewer, Windy, GDELT, Planespotters, OpenStreetMap et CARTO, EOX. Elle ne suit aucune personne : pas de reconnaissance faciale, pas de pistage d'individus.</p>
  <div class="acts"><button class="btn" id="upd">Vérifier les mises à jour</button></div>
  <p class="note mono">version ${VERSION} · 29 déc. 2026</p>`);
  $('#sGps').onclick = async () => { if (await locate(true)) renderSettings(); };
  $('#sAbj').onclick = () => { S.loc = { ...ABIDJAN }; LS.set('loc', S.loc); drawMe(); renderSettings(); };
  $$('[data-sg]').forEach(c => c.onchange = () => { S.sats[c.dataset.sg] = c.checked; save(); loadSats(); });
  const b = (id, f) => { $(id).onchange = e => { f(e.target); save(); }; };
  b('#aOn', t => S.alerts.on = t.checked); b('#aSqk', t => S.alerts.sqk = t.checked); b('#aL', t => S.alerts.launch = t.checked); b('#aN', t => S.alerts.news = t.checked); b('#aQ', t => S.alerts.quake = +t.value);
  b('#uFt', t => S.units = t.checked ? 'ft' : 'm'); b('#perf', t => { S.perf = t.checked; applyPerf(); });
  $('#aNotif').onclick = async () => { if (!('Notification' in window)) return toast('🔔', 'Notifications indisponibles', 'Ajoute ARGOS à l\'écran d\'accueil, puis réessaie.'); const r = await Notification.requestPermission(); toast('🔔', r === 'granted' ? 'Notifications activées' : 'Notifications refusées', ''); };
  $('#kSave').onclick = () => { S.keys.windy = $('#kW').value.trim(); S.keys.firms = $('#kF').value.trim(); save(); toast('🔑', 'Clés enregistrées', 'Elles restent sur ce téléphone.'); if (S.keys.windy) { S.layers.cams = true; camAt = 0; localStorage.removeItem('argos.windyPop'); loadAllCams(); } if (S.keys.firms) { S.layers.firms = true; pollFirms(true); } save(); renderChips(); };
  $('#thDark').onchange = e => { S.theme = e.target.checked ? 'dark' : 'light'; LS.set('theme', S.theme); applyTheme(); if (S.style === 'plan') setStyle('plan'); };
  $('#upd').onclick = async () => { try { const r = await navigator.serviceWorker?.getRegistration(); await r?.update(); } catch {} location.reload(); };
}

// =====================================================================
// RECHERCHE (texte ou voix)
// =====================================================================
const HINTS = ['Vol AF702', 'ISS', 'Caméras à Paris', 'Que se passe-t-il à Kinshasa ?', 'Séismes', 'Au-dessus de moi', 'Prochain lancement', 'Hubble', 'Starlink'];
$('#searchBtn').onclick = () => { $('#search').classList.add('open'); $('#shint').innerHTML = HINTS.map(h => `<button>${h}</button>`).join(''); $$('#shint button').forEach(b => b.onclick = () => { $('#q').value = b.textContent; runSearch(b.textContent); }); setTimeout(() => $('#q').focus(), 50); };
$('#sClose').onclick = () => $('#search').classList.remove('open');
attachSuggest($('#q'), { after: $('#sbox'), onPick: x => { done(); placeSheet(x.lat, x.lon, x.name, { display_name: x.sub, addresstype: x.country ? 'country' : x.type }); }, onEnter: q => runSearch(q) });
$('#q').addEventListener('input', () => { if ($('#q').value.trim().length >= 2) sres(''); });
const sres = h => $('#sres').innerHTML = h;
const done = () => $('#search').classList.remove('open');
async function runSearch(raw) {
  const q = raw.trim(); if (!q) return; const lq = q.toLowerCase();
  if (/au.dessus|au dessus/.test(lq)) { done(); return setTab('above'); }
  if (/s[ée]isme|tremblement/.test(lq)) { done(); return setTab('news'); }
  if (/lancement|fus[ée]e/.test(lq)) { done(); const l = launches.sort((a, b) => a.net - b.net).find(x => x.net > Date.now()); return l && select({ kind: 'launch', id: l.id }, true); }
  if (/briefing|r[ée]sum[ée]/.test(lq)) { done(); setTab('pulse'); return speak(briefingText()); }
  // « que se passe-t-il à X ? »
  const m1 = /(?:se passe|passe-t-il|nouvelles?|actu\w*)\D*(?:à|a|au|en|aux|sur)\s+(.+?)\s*\??$/i.exec(q);
  if (m1) return placeBrief(m1[1]);
  // « caméras à X »
  const m2 = /(?:cam[ée]ras?|webcams?|direct)\s*(?:à|a|au|en|aux|de|du|sur)?\s+(.+)$/i.exec(q);
  if (m2) return placeCams(m2[1]);
  // vol : AF702, AFR702, vol ET 935
  const m3 = /\b(?:vol\s+)?([a-z]{2}|[a-z]\d|\d[a-z]|[a-z]{3})\s?(\d{1,4}[a-z]?)\b/i.exec(q.replace(/^o[uù] est\s+(le\s+)?/i, ''));
  if (m3 && !/^\d+$/.test(q)) {
    const pre = m3[1].toUpperCase(); const icao = pre.length === 3 ? pre : AIRLINES[pre];
    const cs = (icao || pre) + m3[2].toUpperCase();
    sres('<p class="note">Je cherche le vol ' + esc(cs) + ' dans le ciel…</p>');
    try {
      const list = await adsb('cs', cs);
      if (list.length) { list.forEach(a => upsertPlane(a, 'regional')); done(); const a = list[0]; return select({ kind: 'air', hex: a.hex.toLowerCase() }, true).then(() => flyTo(a.lat, a.lon, 300000, { kind: 'air', hex: a.hex.toLowerCase() })); }
    } catch {}
    if (/^[a-z]{1,3}\d{1,4}[a-z]?$/i.test(q.replace(/\s|vol/gi, ''))) return sres(`<p class="note">Le vol ${esc(cs)} n'est pas en l'air en ce moment, ou il n'est capté par aucun récepteur ouvert. ${!icao && pre.length === 2 ? 'Je ne connais pas encore le code de cette compagnie : essaie avec son code à 3 lettres (ex. AFR702).' : ''}</p>`);
  }
  // code OACI hexadécimal ou immatriculation
  if (/^[0-9a-f]{6}$/i.test(q)) { try { const l = await adsb('hex', q.toLowerCase()); if (l[0]) { upsertPlane(l[0], 'regional'); done(); return flyTo(l[0].lat, l[0].lon, 300000, { kind: 'air', hex: q.toLowerCase() }); } } catch {} return sres('<p class="note">Aucun avion avec ce code en vol.</p>'); }
  if (/^[a-z0-9]{1,2}-[a-z0-9]{3,5}$/i.test(q)) { try { const l = await adsb('reg', q.toUpperCase()); if (l[0]) { upsertPlane(l[0], 'regional'); done(); return flyTo(l[0].lat, l[0].lon, 300000, { kind: 'air', hex: l[0].hex.toLowerCase() }); } } catch {} return sres('<p class="note">Cet avion n\'est pas en vol en ce moment.</p>'); }
  // satellites chargés
  const sats = []; for (let i = 0; i < sat.rows.length && sats.length < 12; i++) if (sat.rows[i].OBJECT_NAME.toLowerCase().includes(lq.replace(/^l['’]/, ''))) sats.push(i);
  if (lq === 'iss' || lq === 'station spatiale') { const i = sat.byNorad.get(ISS); if (i != null) { done(); return select({ kind: 'sat', i }, true); } }
  // lieux
  sres('<p class="note">Recherche…</p>');
  let geo = [];
  try { geo = (await photon(q)).map(x => ({ lat: x.lat, lon: x.lon, name: x.name, display_name: [x.name, x.sub].filter(Boolean).join(' · '), addresstype: x.country ? 'country' : x.type })); } catch {}
  if (!geo.length) try { geo = (await openMeteoGeo(q)).map(x => ({ lat: x.lat, lon: x.lon, name: x.name, display_name: [x.name, x.sub].filter(Boolean).join(' · '), addresstype: x.country ? 'country' : '' })); } catch {}
  if (!geo.length) try { geo = await getJSON(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=fr&q=${encodeURIComponent(q)}`, { timeout: 12000, gap: 1100 }); } catch {}
  let h = '';
  if (sats.length) h += '<div class="sec">Satellites</div><div class="list">' + sats.map(i => `<button class="row" data-si="${i}"><span class="ic">🛰️</span><div class="tx"><b>${esc(satName(i))}</b><small>NORAD ${sat.rows[i].NORAD_CAT_ID}</small></div></button>`).join('') + '</div>';
  if (geo.length) h += '<div class="sec">Lieux</div><div class="list">' + geo.map((g, k) => `<button class="row" data-g="${k}"><span class="ic">📍</span><div class="tx"><b>${esc(g.name || g.display_name.split(',')[0])}</b><small>${esc(g.display_name)}</small></div></button>`).join('') + '</div><p class="note">Lieux : © OpenStreetMap (Photon, Nominatim).</p>';
  if (!h) h = `<p class="note">Rien trouvé pour « ${esc(q)} ». Essaie un numéro de vol (AF702), un satellite (Hubble), une ville ou un pays.</p>`;
  sres(h);
  $$('[data-si]').forEach(b => b.onclick = () => { done(); select({ kind: 'sat', i: +b.dataset.si }, true); });
  $$('[data-g]').forEach(b => b.onclick = () => { const g = geo[+b.dataset.g]; done(); placeSheet(+g.lat, +g.lon, g.name || g.display_name.split(',')[0], g); });
}
// Photon (komoot, données OpenStreetMap) accepte la recherche pendant la frappe ; Nominatim ne sert qu'en secours.
const PH_TYPE = { country: 'Pays', state: 'Région', city: 'Ville', town: 'Ville', village: 'Village', district: 'Quartier', locality: 'Quartier', suburb: 'Quartier', neighbourhood: 'Quartier', county: 'Département', street: 'Rue', house: 'Adresse' };
async function photon(q, limit = 6) {
  const b = S.loc ? `&lat=${S.loc.lat.toFixed(2)}&lon=${S.loc.lon.toFixed(2)}` : '';
  const d = await getJSON(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=${limit}&lang=fr${b}`, { timeout: 8000 });
  return (d.features || []).map(f => {
    const pr = f.properties || {}, [lon, lat] = f.geometry.coordinates;
    const kind = pr.type || pr.osm_value || '';
    const sub = [PH_TYPE[kind] || PH_TYPE[pr.osm_value] || '', pr.city && pr.city !== pr.name ? pr.city : '', pr.state && pr.state !== pr.name ? pr.state : '', pr.country && pr.country !== pr.name ? pr.country : ''].filter(Boolean).join(' · ');
    return { name: pr.name || q, sub, lat, lon, country: kind === 'country', type: kind, osm: true };
  }).filter(x => Number.isFinite(x.lat));
}
// second fournisseur, fait pour la recherche pendant la frappe : Open-Meteo (données GeoNames, CC BY 4.0)
async function openMeteoGeo(q, limit = 6) {
  const d = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=${limit}&language=fr&format=json`, { timeout: 8000 });
  return (d.results || []).map(r => ({ name: r.name, sub: [r.feature_code === 'PPLX' ? 'Quartier' : /^PPLA|PPLC/.test(r.feature_code || '') ? 'Ville' : r.feature_code === 'PCLI' ? 'Pays' : '', r.admin1 && r.admin1 !== r.name ? r.admin1 : '', r.country && r.country !== r.name ? r.country : ''].filter(Boolean).join(' · '), lat: r.latitude, lon: r.longitude, country: r.feature_code === 'PCLI', type: r.feature_code, osm: false, gn: true }));
}
function localPlaces(q) { return countrySuggest(q).map(p => ({ name: p.fr, sub: 'Pays', lat: p.lat, lon: p.lon, country: true, type: 'country' })); }
async function suggestPlaces(q) {
  const loc = localPlaces(q);
  const [a, b] = await Promise.all([photon(q).catch(() => []), openMeteoGeo(q).catch(() => [])]);
  const r = a.length ? [...a, ...b.slice(0, 2)] : b;
  const seen = new Set(), out = [];
  for (const x of [...loc, ...r]) { const k = x.name.toLowerCase() + '|' + (x.country ? 'pays' : x.sub.toLowerCase()); if (!seen.has(k)) { seen.add(k); out.push(x); } }
  return out.slice(0, 7);
}
async function geocode(name) {
  const p = placeByName(name); if (p) return { lat: p.lat, lon: p.lon, name: p.fr, country: true };
  try { const r = await photon(name, 1); if (r[0]) return r[0]; } catch {}
  try { const r = await openMeteoGeo(name, 1); if (r[0]) return r[0]; } catch {}
  const g = await getJSON(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=fr&q=${encodeURIComponent(name)}`, { timeout: 12000, gap: 1100 });
  if (!g[0]) return null; return { lat: +g[0].lat, lon: +g[0].lon, name: g[0].name || name, type: g[0].addresstype, country: g[0].addresstype === 'country' };
}
// photo réelle d'un lieu : résumé Wikipédia, gardé seulement si ses coordonnées tombent près du lieu cherché
const heroCache = new Map();
async function placePhoto(name, lat, lon, country) {
  const k = name.toLowerCase(); if (heroCache.has(k)) return heroCache.get(k);
  let out = null;
  try {
    const d = await getJSON(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name.replace(/ /g, '_'))}?redirect=true`, { timeout: 8000 });
    const img = d.originalimage?.source || d.thumbnail?.source;
    const okType = d.type === 'standard' && img && !/\.svg/i.test(img);
    const c = d.coordinates; const near = c ? dist(lat, lon, c.lat, c.lon) < (country ? 2500 : 60) : !!country;
    if (okType && near) out = { img: d.thumbnail?.source && d.thumbnail.width >= 600 ? d.thumbnail.source : img, text: d.description || '', url: d.content_urls?.mobile?.page || '' };
  } catch {}
  heroCache.set(k, out); return out;
}
function heroHtml(name, ph, sub) {
  return `<div class="hero"><img src="${esc(ph.img)}" alt="" loading="lazy" onerror="this.closest('.hero').remove()"><span class="hc">Photo : Wikipédia</span><div class="ht"><b>${esc(name)}</b><small>${esc(sub || ph.text)}</small></div></div>`;
}
// liste de suggestions sous un champ : touche une ligne, ou Entrée/OK du clavier
function attachSuggest(inp, { onPick, onEnter, after }) {
  const box = document.createElement('div'); box.className = 'sugg'; box.hidden = true; (after || inp).after(box);
  let items = [], timer = 0, seq = 0;
  const show = () => {
    box.hidden = !items.length;
    box.innerHTML = items.map((x, i) => `<button type="button" class="srow" data-k="${i}"><span class="sic">${x.country ? '🌍' : '📍'}</span><span class="stx"><b>${esc(x.name)}</b><small>${esc(x.sub || '')}</small></span></button>`).join('') + (items.some(x => x.osm || x.gn) ? `<div class="sattr">Lieux : ${[items.some(x => x.osm) ? '© OpenStreetMap · Photon' : '', items.some(x => x.gn) ? 'GeoNames · Open-Meteo' : ''].filter(Boolean).join(' · ')}</div>` : '');
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => pick(items[+b.dataset.k]));
  };
  const clear = () => { items = []; seq++; clearTimeout(timer); show(); };
  const pick = x => { inp.value = x.name; clear(); inp.blur(); onPick(x); };
  inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('autocapitalize', 'words'); inp.setAttribute('spellcheck', 'false');
  inp.addEventListener('input', () => {
    const q = inp.value.trim(); clearTimeout(timer);
    if (q.length < 2) return clear();
    items = localPlaces(q); show();
    const my = ++seq;
    timer = setTimeout(async () => { const r = await suggestPlaces(q); if (my !== seq || inp.value.trim() !== q) return; items = r; show(); }, 260);
  });
  const enter = e => { e.preventDefault(); const q = inp.value.trim(); if (!q) return; const first = items[0]; clear(); inp.blur(); onEnter(q, first); };
  // iPhone : la touche « Rechercher » envoie le formulaire ; ailleurs, Entrée
  const form = inp.closest('form'); if (form) form.addEventListener('submit', enter);
  else inp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.keyCode === 13) enter(e); });
  return { clear };
}
async function placeCams(name) { const g = await geocode(name).catch(() => null); if (!g) return sres('<p class="note">Lieu introuvable.</p>'); done(); camsNear(g.lat, g.lon, g.name); }
async function placeBrief(name) {
  const g = await geocode(name).catch(() => null); if (!g) return sres('<p class="note">Lieu introuvable.</p>'); done();
  flyTo(g.lat, g.lon, g.country ? 2.5e6 : 400000);
  openSheet('🗺️ ' + g.name, 'Ce qui se passe en ce moment', '<p class="note">Je rassemble les informations…</p>');
  const out = [];
  const nq = quakes.filter(q => dist(g.lat, g.lon, q.lat, q.lon) < 500 && Date.now() - q.t < 7 * 86400e3);
  const ne = events.filter(e => dist(g.lat, g.lon, e.lat, e.lon) < 600);
  let arts = [];
  try { const d = await getJSON(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent('"' + g.name + '" sourcelang:(english OR french)')}&mode=artlist&format=json&maxrecords=15&sort=datedesc&timespan=24h`, { key: 'gdelt', timeout: 25000, gap: 5500 }); arts = d.articles || []; } catch {}
  let planes = 0; try { if (!g.country) planes = (await adsb('point', g.lat.toFixed(3), g.lon.toFixed(3), 60)).length; } catch {}
  const say = [`${g.name}.`];
  if (arts.length) say.push(`${arts.length} articles en parlent depuis 24 heures. Le plus récent titre : ${arts[0].title}.`); else say.push('Pas d\'article marquant depuis 24 heures dans les médias suivis.');
  if (nq.length) say.push(`${nq.length} séisme${nq.length > 1 ? 's' : ''} dans un rayon de 500 kilomètres cette semaine.`);
  if (ne.length) say.push(`${ne.length} événement${ne.length > 1 ? 's' : ''} naturel${ne.length > 1 ? 's' : ''} suivi${ne.length > 1 ? 's' : ''} par la NASA à proximité.`);
  if (planes) say.push(`${planes} avions volent dans le secteur.`);
  out.push(`<div class="card"><p style="margin:0">${esc(say.join(' '))}</p><div class="acts"><button class="btn" id="pbSay">🔊 Écouter</button>${camBtn(g.lat, g.lon, g.name)}${liveSearchBtn(g.name)}</div></div>`);
  if (arts.length) out.push('<div class="sec">Articles (24 h)</div><div class="list">' + arts.map(a => `<a class="row" href="${esc(a.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="ic">🗞️</span><div class="tx"><b style="white-space:normal">${esc(a.title)}</b><small>${esc(a.domain)} · ${ago(parseGdeltDate(a.seendate))}</small></div></a>`).join('') + '</div>');
  if (nq.length) out.push('<div class="sec">Séismes proches</div><div class="list">' + nq.slice(0, 6).map(q => `<button class="row" data-q="${q.id}"><span class="ic">🌍</span><div class="tx"><b>M ${q.mag.toFixed(1)}</b><small>${esc(q.place)} · ${ago(q.t)}</small></div></button>`).join('') + '</div>');
  if (ne.length) out.push('<div class="sec">Événements naturels proches</div><div class="list">' + ne.slice(0, 6).map(e => `<button class="row" data-e="${e.id}"><span class="ic">${(CAT[e.cat] || ['⚠️'])[0]}</span><div class="tx"><b>${esc(e.title)}</b><small>${ago(e.t)}</small></div></button>`).join('') + '</div>');
  out.push('<p class="note">Sources : GDELT (médias du monde), USGS, NASA EONET, ADS-B ouvert. Résumé fait par ARGOS à partir des titres : ouvre les articles pour vérifier.</p>');
  openSheet('🗺️ ' + g.name, 'Ce qui se passe en ce moment', out.join(''));
  $('#pbSay').onclick = () => speak(say.join(' '));
  $$('[data-q]').forEach(b => b.onclick = () => select({ kind: 'quake', id: b.dataset.q }, true));
  $$('[data-e]').forEach(b => b.onclick = () => select({ kind: 'event', id: b.dataset.e }, true));
}
function placeSheet(lat, lon, name, g) {
  flyTo(lat, lon, g && /country/.test(g.addresstype || g.type || '') ? 2.5e6 : 60000, null, g && /country|state/.test(g.addresstype || '') ? -90 : -60);
  openSheet('📍 ' + name, g ? g.display_name : '', `<div class="acts" style="margin-top:0"><button class="btn pri" id="plB">🗞️ Ce qui se passe ici</button>${camBtn(lat, lon, name)}${liveSearchBtn(name)}<button class="btn" id="plS">🎯 Avions et satellites au-dessus</button></div>`);
  $('#plB').onclick = () => placeBrief(name);
  placePhoto(name, lat, lon, g && /country/.test(g.addresstype || '')).then(ph => { const b = $('#sheetBody'); if (ph && b && $('#plB')) b.insertAdjacentHTML('afterbegin', heroHtml(name, ph)); });
  $('#plS').onclick = () => { S.loc = { lat, lon, h: 20, name, src: 'lieu choisi' }; LS.set('loc', S.loc); drawMe(); setTab('above'); };
}
// dictée vocale
$('#mic').onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('🎙️', 'Dictée indisponible ici', 'Utilise la dictée du clavier de l\'iPhone (le micro en bas du clavier).');
  const r = new SR(); r.lang = 'fr-FR'; r.interimResults = true; $('#mic').classList.add('on');
  r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(' '); $('#q').value = t.replace(/^argos[, ]*/i, ''); if (e.results[e.results.length - 1].isFinal) runSearch($('#q').value); };
  r.onend = () => $('#mic').classList.remove('on'); r.onerror = () => $('#mic').classList.remove('on'); r.start();
};

// ---------- alertes : liste ----------
$('#alertBtn').onclick = () => { updateAlertBadge(true); openSheet('Alertes', alertsLog.length + ' dernières', alertsLog.length ? '<div class="list">' + alertsLog.map(a => `<div class="row"><span class="ic">${a.e}</span><div class="tx"><b style="white-space:normal">${esc(a.title)}</b><small>${esc(a.sub || '')} · ${ago(a.t)}</small></div></div>`).join('') + '</div>' : '<p class="note">Aucune alerte pour l\'instant. ARGOS te prévient pour les séismes forts, les urgences en vol, les lancements imminents, les tempêtes solaires et les gros titres.</p>'); };

// =====================================================================
// COUCHES : interface
// =====================================================================
const LAYERS = [
  { id: 'air', e: '✈️', n: 'Avions', st: 'adsb', on: () => { airBB.show = true; for (const p of air.values()) if (p.bb) p.bb.show = true; pollAir(); }, off: () => { airBB.show = false; } },
  { id: 'sat', e: '🛰️', n: 'Satellites', st: 'celestrak', on: () => { satPts.show = true; tickSats(true); }, off: () => { satPts.show = false; } },
  { id: 'iss', e: '👨‍🚀', n: 'ISS et Tiangong', st: 'celestrak', on: () => tickSats(true), off: () => { ['iss', 'css', 'lblIss', 'lblCss'].forEach(k => issBB[k] && (issBB[k].show = false)); } },
  { id: 'quake', e: '🌍', n: 'Séismes', st: 'usgs', on: () => { pollQuakes(); }, off: () => quakePts.removeAll() },
  { id: 'events', e: '🔥', n: 'Feux, volcans, tempêtes', st: 'eonet', on: () => { events.length ? drawEvents() : pollEvents(); }, off: () => drawEvents() },
  { id: 'cata', e: '🆘', n: 'Catastrophes en cours', st: 'gdacs', on: () => { catas.length ? drawCata() : pollCata(true); }, off: () => drawCata() },
  { id: 'news', e: '📰', n: 'Actualité', st: 'gdelt', on: () => { news.length ? drawNews() : pollNews(true); }, off: () => drawNews() },
  { id: 'launches', e: '🚀', n: 'Lancements', st: 'll2', on: () => pollLaunches(), off: () => drawLaunches() },
  { id: 'ships', e: '🚢', n: 'Navires (Baltique)', st: 'ais', on: () => { pollShips(); flyTo(60.0, 22.5, 9e5); }, off: () => clearShips() },
  { id: 'cams', e: '📷', n: 'Caméras', st: 'cam:tfl', on: () => { camAt = 0; drawCams(); pollCams(); }, off: () => drawCams() },
  { id: 'aurora', e: '🌌', n: 'Aurores', st: 'aurora', on: () => drawAurora(), off: () => drawAurora() },
  { id: 'radar', e: '🌧️', n: 'Radar de pluie', st: 'radar', on: () => drawRadar(), off: () => drawRadar() },
  { id: 'firms', e: '🔥', n: 'Foyers de feu', st: 'firms', on: () => { if (!S.keys.firms) toast('🔑', 'Clé NASA FIRMS nécessaire', 'Ajoute ta MAP_KEY gratuite dans Réglages.'); pollFirms(true); }, off: () => firePts.removeAll() },
  { id: 'me', e: '📍', n: 'Ma position', st: '', on: () => drawMe(), off: () => drawMe() }
];
function renderChips() {
  const el = $('#lchips'); if (!el) return;
  el.innerHTML = LAYERS.map(l => { const s = status[l.st]; const sub = l.id === 'air' ? air.size.toLocaleString('fr-FR') : l.id === 'sat' ? sat.rows.length.toLocaleString('fr-FR') : l.id === 'quake' ? quakes.length : l.id === 'events' ? events.length : l.id === 'cata' ? catas.length : l.id === 'ships' ? ships.size : l.id === 'cams' ? cams.size : l.id === 'news' ? news.length : l.id === 'launches' ? launches.length : ''; return `<button class="lchip ${S.layers[l.id] ? 'on' : ''}" data-l="${l.id}"><span class="e">${l.e}</span><span>${l.n}<small>${sub}</small></span><i class="dot ${s ? s.v : ''}"></i></button>`; }).join('');
  $$('[data-l]').forEach(b => b.onclick = () => { const l = LAYERS.find(x => x.id === b.dataset.l); S.layers[l.id] = !S.layers[l.id]; save(); (S.layers[l.id] ? l.on : l.off)(); renderChips(); updateHud(); });
}
function renderStyles() { $('#styles').innerHTML = Object.entries(STYLES).map(([k, s]) => `<button class="${S.style === k ? 'on' : ''}" data-st="${k}">${s.name}</button>`).join(''); $$('[data-st]').forEach(b => b.onclick = () => setStyle(b.dataset.st)); }
$('#layersBtn').onclick = () => { $('#layers').classList.toggle('open'); $('#layersBtn').classList.toggle('on'); renderChips(); };

function updateHud() {
  const h = []; const st = STYLES[S.style];
  if (S.layers.cams) h.push(`📷 <b>${CM.all.size.toLocaleString('fr-FR')}</b> caméras`);
  if (S.layers.air) h.push(`✈️ <b>${air.size.toLocaleString('fr-FR')}</b> avions`);
  if (S.layers.sat) h.push(`🛰️ <b>${sat.rows.length.toLocaleString('fr-FR')}</b> satellites`);
  if (S.layers.ships && ships.size) h.push(`🚢 <b>${ships.size.toLocaleString('fr-FR')}</b> navires`);
  if (S.layers.quake) h.push(`🌍 <b>${quakes.filter(q => Date.now() - q.t < 86400e3).length}</b> séismes 24 h`);
  if (S.layers.cata && catas.length) { const r = catas.filter(x => x.lvl === 'Red').length; h.push(`🆘 <b>${catas.length}</b> alertes${r ? ` dont <b>${r}</b> rouge${r > 1 ? 's' : ''}` : ''}`); }
  if (kp) h.push(`🌌 Kp <b>${kp.v.toFixed(1)}</b>`);
  h.push(`🖼️ ${st.name} · ${st.date}`);
  $('#hud').innerHTML = h.map(x => `<div>${x}</div>`).join('');
}

// =====================================================================
// MACHINE À REMONTER LE TEMPS
// =====================================================================
const SPEEDS = [1, 10, 60, 300, 1800, 3600];
function setClockLive() { clock.currentTime = C.JulianDate.now(); clock.multiplier = 1; clock.shouldAnimate = true; $('#tslider').value = 0; refreshTimeUi(); drawQuakes(); }
function refreshTimeUi() {
  const live = isLive(); const p = $('#livePill');
  p.className = 'pill ' + (live ? 'live' : 'past'); p.textContent = live ? 'EN DIRECT' : (T() < Date.now() ? 'PASSÉ' : 'FUTUR');
  $('#tlabel').textContent = clock.shouldAnimate ? 'x' + (clock.multiplier >= 0 ? '' : '−') + Math.abs(clock.multiplier) : 'pause';
  $('#tPlay').textContent = clock.shouldAnimate ? '⏸' : '▶️';
  $('#tLive').classList.toggle('on', !live);
}
$('#tPlay').onclick = () => { clock.shouldAnimate = !clock.shouldAnimate; refreshTimeUi(); };
$('#tFwd').onclick = () => { const m = clock.multiplier; const i = SPEEDS.indexOf(Math.abs(m)); clock.multiplier = m < 0 ? (i > 0 ? -SPEEDS[i - 1] : 1) : SPEEDS[Math.min(SPEEDS.length - 1, i + 1)]; clock.shouldAnimate = true; refreshTimeUi(); };
$('#tBack').onclick = () => { const m = clock.multiplier; const i = SPEEDS.indexOf(Math.abs(m)); clock.multiplier = m > 1 ? SPEEDS[i - 1] : m === 1 ? -60 : -SPEEDS[Math.min(SPEEDS.length - 1, i + 1)]; clock.shouldAnimate = true; refreshTimeUi(); };
$('#tLive').onclick = setClockLive;
$('#tslider').oninput = e => { const min = +e.target.value; clock.currentTime = C.JulianDate.fromDate(new Date(Date.now() + min * 60000)); clock.multiplier = 1; refreshTimeUi(); tickSats(true); drawQuakes(); replayAir(); };
let lastClockMin = 0;

// =====================================================================
// BOUCLES
// =====================================================================
let lastDR = 0, lastSat = 0;
scene.preRender.addEventListener(() => {
  const now = performance.now();
  if (now - lastDR > 120) { lastDR = now; if (isLive()) deadReckon(); else replayAir(); }
  const satGap = isLive() ? 1000 : 250;
  if (now - lastSat > satGap) { lastSat = now; tickSats(); }
});
setInterval(() => {
  $('#clock').textContent = fmtT(T()) + (isLive() ? '' : ' · ' + fmtD(T()));
  const min = Math.round((T() - Date.now()) / 60000);
  if (!isLive() && Math.abs(min) <= 1440) $('#tslider').value = min;
  if (min !== lastClockMin) { lastClockMin = min; if (!isLive()) drawQuakes(); }
  refreshTimeUi();
  checkIssSoon();
}, 1000);
function checkIssSoon() {
  if (!S.alerts.iss) return; const p = (LS.get('issPasses', []) || []).find(x => x.t > Date.now() && x.t - Date.now() < 10 * 60000);
  if (p) alertOnce('iss:' + p.t, '🛰️', `L'ISS passe au-dessus de toi ${until(p.t)}`, `Regarde vers le ${card8(p.az)}, elle montera à ${Math.round(p.el)}°.`, () => setTab('above'));
}
// fréquences de rafraîchissement respectueuses des sources
setInterval(pollAir, 6000);
setInterval(pollSquawk, 120000);
setInterval(pollQuakes, 300000);
setInterval(pollEvents, 1800000);
setInterval(() => pollCata(true), 20 * 60e3);
setInterval(pollLaunches, 600000);
setInterval(pollSpace, 600000);
setInterval(pollShips, 60000);
setInterval(pollCams, 15000);
setInterval(() => pollNews(), 300000);
setInterval(() => { if (S.layers.radar) drawRadar(); }, 600000);
setInterval(() => { if (S.layers.firms) pollFirms(); }, 900000);
setInterval(() => { if (Date.now() - (LS.get('satAt', 0)) > 2 * 3600e3) { LS.set('satAt', Date.now()); loadSats(); } }, 600000);
camera.moveEnd.addEventListener(() => { pollAir(); pollCams(); if (S.layers.firms) pollFirms(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { pollAir(); pollQuakes(); } });

// API pour les boutons dans les fiches
window.ARGOS = { camsNear, tab: setTab, select, flyTo, openCamView, openWall };

// =====================================================================
// DÉMARRAGE
// =====================================================================
// ---------- ouverture : le logo se forme pièce par pièce ----------
let forgeDone = false, forgeSkip = false;
function forge() {
  const f = $('#forge'); if (!f) return;
  // découpe du logo (coordonnées sur 1024 px) : pointe et jambes du A, globe, objectif, engins, lettres
  const P = (pts) => 'polygon(' + pts.map(([x, y]) => (x / 10.24).toFixed(2) + '% ' + (y / 10.24).toFixed(2) + '%').join(',') + ')';
  const R = (x1, y1, x2, y2) => P([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]);
  const pieces = [
    { c: P([[452, 135], [575, 135], [655, 345], [560, 340], [512, 250], [462, 340], [368, 345]]), x: '0', y: '-70vh', r: '-40deg', s: 1.4, w: 0 },
    { c: P([[205, 740], [296, 495], [350, 495], [398, 625], [336, 740]]), x: '-80vw', y: '30vh', r: '-70deg', s: 1.3, w: .12 },
    { c: P([[628, 495], [705, 495], [820, 740], [690, 740], [628, 625]]), x: '80vw', y: '30vh', r: '70deg', s: 1.3, w: .2 },
    { c: 'circle(17.2% at 50% 49.3%)', x: '0', y: '0', r: '180deg', s: .05, w: .45, d: '1.05s' },
    { c: 'circle(6.3% at 49.8% 46.9%)', x: '0', y: '0', r: '-540deg', s: 3.5, w: .95 },
    { c: R(262, 295, 362, 412), x: '-60vw', y: '-50vh', r: '-120deg', s: .6, w: .75 },
    { c: R(645, 262, 750, 335), x: '70vw', y: '-40vh', r: '35deg', s: .6, w: .82 },
    { c: R(505, 568, 595, 628), x: '40vw', y: '50vh', r: '-25deg', s: .6, w: .9 }
  ];
  const L = [[188, 330], [330, 452], [452, 578], [578, 703], [703, 836]];
  L.forEach(([a, b], i) => pieces.push({ c: R(a, 775, b, 900), x: '0', y: (i % 2 ? '' : '-') + '45vh', r: (i % 2 ? 90 : -90) + 'deg', s: .4, w: 1.2 + i * .09, d: '.7s' }));
  f.innerHTML = '<div class="base"></div>' + pieces.map(p => `<div class="pc" style="clip-path:${p.c};-webkit-clip-path:${p.c};--x:${p.x};--y:${p.y};--r:${p.r};--s:${p.s};--w:${p.w}s;${p.d ? '--d:' + p.d : ''}"></div>`).join('') + '<div class="sweep"></div><div class="flash"></div>';
  const img = new Image(); img.onload = () => { requestAnimationFrame(() => f.classList.add('go')); clank(); setTimeout(() => { f.classList.add('done'); forgeDone = true; $('#ld').textContent = 'L\'œil du monde, en direct'; if (forgeSkip) setTimeout(() => $('#splash').classList.add('hide'), 1300); }, 2350); }; img.src = 'logo.jpg';
}
// petits bruits mécaniques synthétisés (originaux), seulement si le navigateur autorise le son
function clank() {
  try {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const ac = new A(); if (ac.state !== 'running') { ac.close(); return; }
    const hit = (t, f0, dur, g0) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, ac.currentTime + t); o.frequency.exponentialRampToValueAtTime(f0 / 3, ac.currentTime + t + dur); g.gain.setValueAtTime(g0, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + dur); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + dur); };
    [[.55, 220, .18, .12], [.75, 180, .2, .12], [.85, 260, .15, .1], [1.3, 90, .5, .18], [1.9, 140, .25, .1], [2.35, 60, .9, .22]].forEach(a => hit(...a));
  } catch {}
}
forge();

async function boot() {
  if (!globeOk) setTimeout(() => toast('🌐', 'Globe 3D indisponible sur cet appareil', (HAVE_CESIUM ? 'Le navigateur ne donne pas accès à la 3D (WebGL).' : 'Le module 3D n\'a pas pu se charger (réseau). Rouvre l\'appli plus tard pour le retrouver.') + ' Caméras, télé et actualité marchent normalement.', '', 9000), 3000);
  setStyle(S.style); renderChips(); drawMe(); updateHud(); refreshTimeUi(); updateAlertBadge(true);
  if (alertsLog.length) unread = 0;
  const steps = [
    ['Caméras publiques…', () => CM.loadOpen().then(() => { drawCams(); setTab('cams'); splashOff(); })],
    ['Satellites…', () => loadSats().then(() => LS.set('satAt', Date.now()))],
    ['Séismes…', pollQuakes], ['Événements naturels…', pollEvents], ['Catastrophes en cours…', () => pollCata(true)], ['Lancements…', pollLaunches], ['Météo de l\'espace…', pollSpace]
  ];
  const splashOff = () => { if (forgeDone) $('#splash').classList.add('hide'); else forgeSkip = true; };
  $('#skip').onclick = () => { forgeSkip = true; forgeDone = true; $('#splash').classList.add('hide'); };
  setTimeout(() => { forgeDone = true; $('#splash').classList.add('hide'); }, 9000);
  for (const [t, f] of steps) { $('#ld').textContent = t; try { await Promise.race([f(), sleep(6000)]); } catch {} if (steps[1][0] === t) setTimeout(splashOff, 600); }
  splashOff();
  camera.flyTo({ destination: C.Cartesian3.fromDegrees(S.loc.lon, S.loc.lat - 12, 14_000_000), duration: 3.5 });
  loadAllCams(); if (S.tab !== 'cams' && !$('#sheet').classList.contains('open')) setTab('cams');
  pollAir(); pollSquawk(); pollShips(); pollNews(true); if (S.layers.aurora) drawAurora(); if (S.layers.radar) drawRadar(); if (S.layers.firms) pollFirms(true);
  // flash des nouveautés (une seule fois par version)
  if (LS.get('seenVersion', '') !== VERSION) { const first = !/^1\.[234567]/.test(String(LS.get('seenVersion', ''))); LS.set('seenVersion', VERSION); if (first && S.theme === 'light' && S.style === 'night') setStyle('hd'); setTimeout(() => toast('🆘', 'ARGOS ' + VERSION, 'Nouveau : Catastrophes en cours. Séismes forts, cyclones, inondations et éruptions du moment sur le globe et dans À la une, d\'après les alertes de l\'ONU et de l\'UE (GDACS).', '', 12000), 2500); }
}
boot();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
