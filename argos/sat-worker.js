// ARGOS · calcul des orbites (SGP4) hors du fil principal pour garder le globe fluide.
import * as S from './vendor/satellite.mjs';

const AU_KM = 149597870.7;
const RAD = Math.PI / 180;
let recs = [];      // satrec par satellite
let meta = [];      // {name, id, norad}

function num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

function toOmm(r) {
  return {
    OBJECT_NAME: r.OBJECT_NAME, OBJECT_ID: r.OBJECT_ID, EPOCH: r.EPOCH,
    MEAN_MOTION: num(r.MEAN_MOTION), ECCENTRICITY: num(r.ECCENTRICITY), INCLINATION: num(r.INCLINATION),
    RA_OF_ASC_NODE: num(r.RA_OF_ASC_NODE), ARG_OF_PERICENTER: num(r.ARG_OF_PERICENTER), MEAN_ANOMALY: num(r.MEAN_ANOMALY),
    EPHEMERIS_TYPE: num(r.EPHEMERIS_TYPE), CLASSIFICATION_TYPE: r.CLASSIFICATION_TYPE || 'U', NORAD_CAT_ID: num(r.NORAD_CAT_ID),
    ELEMENT_SET_NO: num(r.ELEMENT_SET_NO), REV_AT_EPOCH: num(r.REV_AT_EPOCH), BSTAR: num(r.BSTAR),
    MEAN_MOTION_DOT: num(r.MEAN_MOTION_DOT), MEAN_MOTION_DDOT: num(r.MEAN_MOTION_DDOT)
  };
}

function eciAt(i, date) {
  const p = S.propagate(recs[i], date);
  if (!p || !p.position || !Number.isFinite(p.position.x)) return null;
  return p;
}

function observer(o) { return { latitude: o.lat * RAD, longitude: o.lon * RAD, height: (o.h || 0) / 1000 }; }

function sunElevation(obs, date, gmst) {
  const sun = S.sunPos(S.jday(date)).rsun;
  const ecf = S.eciToEcf({ x: sun.x * AU_KM, y: sun.y * AU_KM, z: sun.z * AU_KM }, gmst);
  return S.ecfToLookAngles(obs, ecf).elevation / RAD;
}

function sunlit(eci, date) {
  const sun = S.sunPos(S.jday(date)).rsun;
  return S.shadowFraction(sun, eci) < 0.5;
}

self.onmessage = (e) => {
  const m = e.data;
  try {
    if (m.type === 'load') {
      recs = []; meta = [];
      for (const r of m.rows) {
        try {
          const rec = S.json2satrec(toOmm(r));
          if (rec && !rec.error) { recs.push(rec); meta.push(r.NORAD_CAT_ID); }
          else { recs.push(null); meta.push(r.NORAD_CAT_ID); }
        } catch (_) { recs.push(null); meta.push(r.NORAD_CAT_ID); }
      }
      self.postMessage({ type: 'loaded', n: recs.length });
    }
    else if (m.type === 'tick') {
      const date = new Date(m.t);
      const gmst = S.gstime(date);
      const n = recs.length;
      const buf = new Float64Array(n * 3);
      for (let i = 0; i < n; i++) {
        const k = i * 3;
        if (!recs[i]) { buf[k] = NaN; continue; }
        const p = eciAt(i, date);
        if (!p) { buf[k] = NaN; continue; }
        const f = S.eciToEcf(p.position, gmst);
        buf[k] = f.x * 1000; buf[k + 1] = f.y * 1000; buf[k + 2] = f.z * 1000;
      }
      self.postMessage({ type: 'pos', t: m.t, buf }, [buf.buffer]);
    }
    else if (m.type === 'detail') {
      // position géodésique, vitesse, période, ensoleillement
      const date = new Date(m.t);
      const p = eciAt(m.i, date);
      if (!p) { self.postMessage({ type: 'detail', id: m.id, ok: false }); return; }
      const gmst = S.gstime(date);
      const g = S.eciToGeodetic(p.position, gmst);
      const v = p.velocity; const speed = Math.hypot(v.x, v.y, v.z) * 3600;
      const period = 2 * Math.PI / recs[m.i].no; // minutes
      let look = null;
      if (m.obs) { const o = observer(m.obs); const la = S.ecfToLookAngles(o, S.eciToEcf(p.position, gmst)); look = { az: la.azimuth / RAD, el: la.elevation / RAD, range: la.rangeSat }; }
      self.postMessage({ type: 'detail', id: m.id, ok: true, lat: S.degreesLat(g.latitude), lon: S.degreesLong(g.longitude), alt: g.height, speed, period, lit: sunlit(p.position, date), look });
    }
    else if (m.type === 'orbit') {
      // orbite sur une période, figée dans le repère terrestre à l'instant t (forme d'ellipse) + trace au sol
      const rec = recs[m.i]; if (!rec) return;
      const period = 2 * Math.PI / rec.no * 60000; // ms
      const t0 = m.t; const gmst0 = S.gstime(new Date(t0));
      const steps = 180; const orbit = []; const track = [];
      for (let s = 0; s <= steps; s++) {
        const t = t0 - period / 2 + period * s / steps;
        const d = new Date(t); const p = eciAt(m.i, d); if (!p) continue;
        const f = S.eciToEcf(p.position, gmst0); orbit.push(f.x * 1000, f.y * 1000, f.z * 1000);
        const g = S.eciToGeodetic(p.position, S.gstime(d)); track.push(S.degreesLong(g.longitude), S.degreesLat(g.latitude));
      }
      self.postMessage({ type: 'orbit', id: m.id, orbit, track });
    }
    else if (m.type === 'above') {
      const date = new Date(m.t); const gmst = S.gstime(date); const o = observer(m.obs);
      const out = [];
      for (let i = 0; i < recs.length; i++) {
        if (!recs[i]) continue;
        const p = eciAt(i, date); if (!p) continue;
        const la = S.ecfToLookAngles(o, S.eciToEcf(p.position, gmst));
        const el = la.elevation / RAD;
        if (el >= (m.minEl ?? 0)) out.push({ i, az: la.azimuth / RAD, el, range: la.rangeSat, lit: sunlit(p.position, date) });
      }
      out.sort((a, b) => b.el - a.el);
      self.postMessage({ type: 'above', id: m.id, list: out.slice(0, m.max || 300), sunEl: sunElevation(o, date, gmst) });
    }
    else if (m.type === 'passes') {
      // passages visibles : satellite au-dessus de 10°, éclairé par le Soleil, ciel sombre chez l'observateur
      const o = observer(m.obs); const i = m.i; const res = [];
      const end = m.start + (m.days || 10) * 86400000; let cur = null;
      for (let t = m.start; t < end; t += 20000) {
        const d = new Date(t); const p = eciAt(i, d); if (!p) break;
        const gmst = S.gstime(d);
        const la = S.ecfToLookAngles(o, S.eciToEcf(p.position, gmst));
        const el = la.elevation / RAD;
        if (el > 10) {
          const vis = sunlit(p.position, d) && sunElevation(o, d, gmst) < -6;
          if (!cur) cur = { start: t, maxEl: el, maxT: t, azStart: la.azimuth / RAD, visible: vis, visT: vis ? t : null, visEnd: vis ? t : null };
          if (el > cur.maxEl) { cur.maxEl = el; cur.maxT = t; cur.azMax = la.azimuth / RAD; }
          if (vis) { cur.visible = true; if (!cur.visT) cur.visT = t; cur.visEnd = t; }
          cur.end = t; cur.azEnd = la.azimuth / RAD;
        } else if (cur) {
          if (cur.visible) res.push(cur);
          cur = null;
          if (res.length >= (m.max || 12)) break;
          t += 40 * 60000; // un passage est fini : on saute au prochain tour
        }
      }
      self.postMessage({ type: 'passes', id: m.id, list: res });
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: m.id, msg: String(err && err.message || err) });
  }
};
