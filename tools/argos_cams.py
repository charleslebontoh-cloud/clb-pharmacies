#!/usr/bin/env python3
"""ARGOS : rassemble des caméras publiques officielles du monde
dans argos/data/cams-eu.json (lieu, nom, adresse de l'image), une fois par jour.

Les images restent servies par leurs éditeurs : ARGOS ne copie que la liste.
Sources (données ouvertes) :
- DGT, Espagne : caméras de trafic, DATEX II v3.7, licence CC BY (nap.dgt.es)
- Ayuntamiento de Madrid : caméras de trafic, KML (datos.madrid.es)
- Métropole de Lyon : caméras web Criter, Licence Ouverte 2.0 (data.gouv.fr)
- autres jeux « webcam » de data.gouv.fr sous Licence Ouverte, quand ils donnent une image et un lieu
"""
import json, re, sys, time, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'argos' / 'data'
UA = {'User-Agent': 'ARGOS-open-data/1.0 (python-urllib)'}
IMG = re.compile(r'https?://[^\s"\'<>]+?\.(?:jpe?g|png|gif)(?:\?[^\s"\'<>]*)?', re.I)
report = {'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'sources': {}}


def get(url, timeout=60):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
        return r.read()


def local(tag):
    return tag.rsplit('}', 1)[-1].lower()


def note(src, **kw):
    report['sources'].setdefault(src, {}).update(kw)


def ok_coord(lat, lon, box):
    return lat is not None and lon is not None and box[0] <= lat <= box[1] and box[2] <= lon <= box[3]


ES = (27.0, 44.5, -19.0, 5.0)
FR = (41.0, 51.5, -5.5, 10.0)


def dgt():
    raw = get('https://nap.dgt.es/datex2/v3/dgt/DevicePublication/camaras_datex2_v37.xml', 120)
    root = ET.fromstring(raw)
    parent = {c: p for p in root.iter() for c in p}
    out, seen = [], set()
    leaves = [e for e in root.iter() if e.text and IMG.search(e.text.strip())]
    note('dgt', urls=len(leaves))
    for leaf in leaves:
        url = IMG.search(leaf.text.strip()).group(0)
        rec = leaf
        while rec in parent:
            rec = parent[rec]
            lats = [e for e in rec.iter() if local(e.tag) == 'latitude']
            if lats: break
        else:
            continue
        lons = [e for e in rec.iter() if local(e.tag) == 'longitude']
        try: lat, lon = float(lats[0].text), float(lons[0].text)
        except Exception: continue
        if not ok_coord(lat, lon, ES) or url in seen: continue
        seen.add(url)
        texts = {}
        for e in rec.iter():
            t = (e.text or '').strip()
            if t and not t.startswith('http') and len(t) < 120: texts.setdefault(local(e.tag), t)
        road = texts.get('roadnumber') or texts.get('roadname') or ''
        km = texts.get('kilometerpoint') or texts.get('kilometrepoint') or texts.get('distancealong') or texts.get('pk') or ''
        town = texts.get('municipality') or texts.get('town') or texts.get('province') or ''
        name = texts.get('value') or texts.get('description') or texts.get('name') or ''
        title = ' · '.join(x for x in [road and (road + (f' km {km}' if km else '')), town or name] if x) or 'Caméra DGT'
        cid = rec.attrib.get('id') or url.rsplit('/', 1)[-1].split('.')[0]
        out.append({'id': 'dgt:' + cid, 'src': 'dgt', 'title': title, 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': town, 'country': 'Espagne', 'cats': ['traffic'], 'img': url, 'every': 300, 'bust': True})
    if out: note('dgt', sample=out[:2], fields=sorted({local(e.tag) for e in root.iter()})[:80])
    return out


def madrid():
    raw = get('http://datos.madrid.es/egob/catalogo/202088-0-trafico-camaras.kml', 90)
    root = ET.fromstring(raw)
    out = []
    for pm in (e for e in root.iter() if local(e.tag) == 'placemark'):
        name = desc = coords = ''
        for e in pm.iter():
            t = local(e.tag)
            if t == 'name' and not name: name = (e.text or '').strip()
            elif t == 'description': desc += e.text or ''
            elif t == 'coordinates': coords = (e.text or '').strip()
            elif t in ('value', 'simpledata', 'data'): desc += ' ' + (e.text or '')
        m = IMG.search(desc)
        if not m or not coords: continue
        if not report['sources'].get('mad', {}).get('raw'): note('mad', raw=desc[:400], name=name)
        if not name or name.lower().startswith('camara'):
            parts = [x.strip() for x in re.split(r'<[^>]+>|\n', desc) if x.strip() and not IMG.search(x) and not x.strip().isdigit()]
            name = (parts[0].title() if parts else name)[:70]
        try: lon, lat = [float(x) for x in coords.split(',')[:2]]
        except Exception: continue
        if not ok_coord(lat, lon, ES): continue
        url = m.group(0).replace('http://', 'https://', 1) if 'madrid.es' in m.group(0) else m.group(0)
        out.append({'id': 'mad:' + url.rsplit('/', 1)[-1].split('.')[0], 'src': 'mad', 'title': name or 'Caméra Madrid', 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': 'Madrid', 'country': 'Espagne', 'cats': ['traffic', 'city'], 'img': url, 'every': 600, 'bust': True})
    if out: note('mad', sample=out[:2])
    return out


NAME_KEYS = ('nom', 'name', 'libelle', 'titre', 'title', 'designation', 'label', 'lieu', 'emplacement')


def geo_features(url):
    d = json.loads(get(url, 90))
    return d.get('features', []) if isinstance(d, dict) else []


def from_geojson(src, url, city, cats):
    out = []
    for f in geo_features(url):
        g, p = f.get('geometry') or {}, f.get('properties') or {}
        if g.get('type') != 'Point': continue
        lon, lat = g['coordinates'][:2]
        if not ok_coord(lat, lon, FR): continue
        img = ''
        for v in p.values():
            if isinstance(v, str):
                m = IMG.search(v)
                if m: img = m.group(0); break
        if not img: continue
        name = next((str(p[k]) for k in p if k.lower() in NAME_KEYS and p[k]), '') or ('Caméra ' + city)
        out.append({'id': f'{src}:' + re.sub(r'\W+', '', img.rsplit('/', 1)[-1])[:40], 'src': src, 'title': name, 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': city, 'country': 'France', 'cats': cats, 'img': img, 'every': 60, 'bust': True})
    return out


def datagouv(slug):
    return json.loads(get(f'https://www.data.gouv.fr/api/1/datasets/{slug}/', 60))


def lyon():
    d = datagouv('cameras-web-criter-de-la-metropole-de-lyon')
    note('lyon', license=d.get('license'), resources=[(r.get('format'), r.get('url')) for r in d.get('resources', [])])
    for r in d.get('resources', []):
        u = r.get('url') or ''
        if (r.get('format') or '').lower() in ('geojson', 'json') or 'json' in u.lower():
            try:
                out = from_geojson('lyon', u, 'Lyon', ['traffic', 'city'])
                if out: note('lyon', used=u, sample=out[:2]); return out
            except Exception as e:
                note('lyon', err=str(e)[:200])
        if 'wfs' in u.lower() or 'geoserver' in u.lower() or 'ows' in u.lower():
            q = urllib.parse.urlsplit(u)
            params = dict(urllib.parse.parse_qsl(q.query))
            tn = params.get('typename') or params.get('typeName') or params.get('TYPENAME') or params.get('layers')
            if tn:
                base = urllib.parse.urlunsplit((q.scheme, q.netloc, q.path, '', ''))
                wfs = base + '?' + urllib.parse.urlencode({'SERVICE': 'WFS', 'VERSION': '2.0.0', 'request': 'GetFeature', 'typename': tn, 'outputFormat': 'application/json', 'SRSNAME': 'EPSG:4326'})
                try:
                    out = from_geojson('lyon', wfs, 'Lyon', ['traffic', 'city'])
                    if out: note('lyon', used=wfs, sample=out[:2]); return out
                except Exception as e:
                    note('lyon', err_wfs=str(e)[:200])
    return []


WORLD = (-90, 90, -180, 180)


def caltrans():
    out = []
    for d in range(1, 13):
        try:
            j = json.loads(get(f'https://cwwp2.dot.ca.gov/data/d{d}/cctv/cctvStatusD{d:02d}.json', 60))
        except Exception as e:
            note('caltrans', **{f'err_d{d}': str(e)[:120]}); continue
        for it in j.get('data', []):
            c = it.get('cctv') or {}
            if str(c.get('inService', 'true')).lower() == 'false': continue
            loc = c.get('location') or {}
            img = ((c.get('imageData') or {}).get('static') or {}).get('currentImageURL') or ''
            try: lat, lon = float(loc.get('latitude')), float(loc.get('longitude'))
            except Exception: continue
            if not img.startswith('http'): continue
            img = img.replace('http://', 'https://', 1)
            hls = str((c.get('imageData') or {}).get('streamingVideoURL') or '').strip().replace('http://', 'https://', 1)
            rec = {'id': 'ca:' + str(c.get('index') or img.rsplit('/', 2)[-2]), 'src': 'caltrans', 'title': (loc.get('locationName') or 'Caltrans')[:80], 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': loc.get('nearbyPlace') or '', 'country': 'États-Unis', 'cats': ['traffic'], 'img': img, 'every': 300, 'bust': True}
            if hls.startswith('https://') and '.m3u8' in hls: rec['hls'] = hls; rec['cats'] = ['traffic', 'live']
            out.append(rec)
    if out: note('caltrans', sample=out[:1])
    return out


OTCM_FR = {'CAN': 'Canada', 'AUS': 'Australie', 'GBR': 'Royaume-Uni', 'NZL': 'Nouvelle-Zélande', 'MEX': 'Mexique', 'BRA': 'Brésil', 'ZAF': 'Afrique du Sud',
           'JPN': 'Japon', 'KOR': 'Corée du Sud', 'IND': 'Inde', 'IRL': 'Irlande', 'NOR': 'Norvège', 'SWE': 'Suède', 'DNK': 'Danemark', 'DEU': 'Allemagne',
           'NLD': 'Pays-Bas', 'BEL': 'Belgique', 'CHE': 'Suisse', 'AUT': 'Autriche', 'ITA': 'Italie', 'PRT': 'Portugal', 'POL': 'Pologne', 'CZE': 'Tchéquie',
           'ISL': 'Islande', 'EST': 'Estonie', 'LVA': 'Lettonie', 'LTU': 'Lituanie', 'HRV': 'Croatie', 'SVN': 'Slovénie', 'GRC': 'Grèce', 'TUR': 'Turquie',
           'ISR': 'Israël', 'ARE': 'Émirats arabes unis', 'SAU': 'Arabie saoudite', 'QAT': 'Qatar', 'EGY': 'Égypte', 'MAR': 'Maroc', 'KEN': 'Kenya', 'NGA': 'Nigeria',
           'GHA': 'Ghana', 'CIV': "Côte d'Ivoire", 'SEN': 'Sénégal', 'TWN': 'Taïwan', 'HKG': 'Hong Kong', 'SGP': 'Singapour', 'MYS': 'Malaisie', 'THA': 'Thaïlande',
           'IDN': 'Indonésie', 'PHL': 'Philippines', 'VNM': 'Viêt Nam', 'CHL': 'Chili', 'ARG': 'Argentine', 'COL': 'Colombie', 'PER': 'Pérou', 'URY': 'Uruguay',
           'PRI': 'Porto Rico', 'FIN': 'Finlande', 'ESP': 'Espagne', 'FRA': 'France', 'RUS': 'Russie', 'UKR': 'Ukraine', 'ROU': 'Roumanie', 'HUN': 'Hongrie', 'SRB': 'Serbie'}


def otcm_world():
    # autres pays de la même liste ouverte, quand ils y figurent
    out, found = [], {}
    for code, fr in OTCM_FR.items():
        try:
            j = json.loads(get(f'https://raw.githubusercontent.com/AidanWelch/OpenTrafficCamMap/master/cameras/{code}.json', 60))
        except Exception:
            continue
        n0 = len(out)
        for region, sub in (j or {}).items():
            for _, cams in (sub or {}).items():
                for c in cams or []:
                    fmt = (c.get('format') or '').upper(); url = c.get('url') or ''
                    if fmt != 'IMAGE_STREAM' or not url.startswith('https://'): continue
                    try: lat, lon = float(c['latitude']), float(c['longitude'])
                    except Exception: continue
                    out.append({'id': 'w' + code.lower() + ':' + re.sub(r'\W+', '', url)[-40:], 'src': 'otcm', 'title': (c.get('description') or 'Caméra')[:80], 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': region, 'country': fr, 'cats': ['traffic'], 'img': url, 'every': max(30, int((c.get('updateRate') or 60000) / 1000)), 'bust': True})
        found[code] = len(out) - n0
    note('otcm', countries=found)
    return out


def otcm_usa():
    # OpenTrafficCamMap (licence MIT) : caméras publiques des départements des transports des États-Unis
    j = json.loads(get('https://raw.githubusercontent.com/AidanWelch/OpenTrafficCamMap/master/cameras/USA.json', 120))
    out = []
    for state, regions in j.items():
        if state.lower() == 'california': continue  # Caltrans directement
        for region, cams in (regions or {}).items():
            for c in cams or []:
                fmt = (c.get('format') or '').upper(); url = c.get('url') or ''
                if fmt not in ('IMAGE_STREAM', 'M3U8') or not url.startswith('https://'): continue
                try: lat, lon = float(c['latitude']), float(c['longitude'])
                except Exception: continue
                if fmt == 'M3U8' and state.lower() == 'hawaii': continue  # flux de la liste qui ne répondent plus
                if fmt == 'M3U8':
                    out.append({'id': 'usv:' + re.sub(r'\W+', '', url)[-40:], 'src': 'usdot', 'title': (c.get('description') or 'Caméra')[:80], 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': state, 'country': 'États-Unis', 'cats': ['traffic', 'live'], 'img': '', 'hls': url, 'every': 0, 'bust': False}); continue
                out.append({'id': 'us:' + re.sub(r'\W+', '', url)[-40:], 'src': 'usdot', 'title': (c.get('description') or 'Caméra')[:80], 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': state, 'country': 'États-Unis', 'cats': ['traffic'], 'img': url, 'every': max(30, int((c.get('updateRate') or 60000) / 1000)), 'bust': True})
    if out: note('usdot', sample=out[:1])
    return out


def generic_records(obj, src, country, box, cats, every, city=''):
    # parcourt un JSON quelconque : chaque objet qui a une image et des coordonnées devient une caméra
    out = []
    def walk(o):
        if isinstance(o, dict):
            low = {k.lower(): v for k, v in o.items()}
            lat = next((low[k] for k in ('lat', 'latitude', 'y') if k in low), None)
            lon = next((low[k] for k in ('lon', 'lng', 'long', 'longitude', 'x') if k in low), None)
            img = next((v for k, v in low.items() if isinstance(v, str) and IMG.search(v) and ('image' in k or 'url' in k or 'thumb' in k or 'src' in k)), None)
            if lat is not None and lon is not None and img:
                try:
                    la, lo = float(lat), float(lon)
                    if ok_coord(la, lo, box):
                        name = next((str(low[k]) for k in ('name', 'description', 'title', 'location', 'nom', 'locationname') if low.get(k)), 'Caméra')
                        out.append({'id': src + ':' + re.sub(r'\W+', '', IMG.search(img).group(0))[-40:], 'src': src, 'title': name[:80], 'lat': round(la, 5), 'lon': round(lo, 5), 'city': city or str(low.get('region') or low.get('district') or ''), 'country': country, 'cats': cats, 'img': IMG.search(img).group(0), 'every': every, 'bust': True})
                        return
                except Exception:
                    pass
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(obj)
    return out


def xml_to_obj(raw):
    root = ET.fromstring(raw)
    def conv(e):
        kids = list(e)
        if not kids: return (e.text or '').strip()
        d = {}
        for k in kids:
            d.setdefault(local(k.tag), []).append(conv(k))
        return {k: (v[0] if len(v) == 1 else v) for k, v in d.items()}
    return conv(root)


def nz():
    raw = get('https://trafficnz.info/service/traffic/rest/4/cameras/all', 60)
    raw = re.sub(rb'<(imageUrl|thumbUrl)>/', rb'<\1>https://www.trafficnz.info/', raw)
    obj = json.loads(raw) if raw.strip()[:1] in (b'{', b'[') else xml_to_obj(raw)
    out = generic_records(obj, 'nz', 'Nouvelle-Zélande', (-48, -33, 165, 179.9), ['traffic'], 60)
    if out: note('nz', sample=out[:1])
    return out


def hongkong():
    import csv, io
    last = None
    for u in ('https://static.data.gov.hk/td/traffic-snapshot-images/code/Traffic_Camera_Locations_En.csv',
              'https://static.data.gov.hk/td/traffic-snapshot-images/code/Traffic_Camera_Locations_En.xml'):
        try:
            raw = get(u, 60)
        except Exception as e:
            last = e; continue
        rows = []
        if u.endswith('.csv'):
            rows = list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig', 'replace'), newline='')))
        else:
            o = xml_to_obj(raw)
            def walk(x):
                if isinstance(x, dict):
                    if 'key' in {k.lower() for k in x}: rows.append(x)
                    for v in x.values(): walk(v)
                elif isinstance(x, list):
                    for v in x: walk(v)
            walk(o)
        out = []
        for r in rows:
            r = {k.lower().strip(): v for k, v in r.items() if k}
            key = (r.get('key') or '').strip()
            try: lat, lon = float(r.get('latitude')), float(r.get('longitude'))
            except Exception: continue
            if not key: continue
            out.append({'id': 'hk:' + key, 'src': 'hk', 'title': (r.get('description') or key)[:80], 'lat': round(lat, 5), 'lon': round(lon, 5), 'city': r.get('district') or r.get('region') or 'Hong Kong', 'country': 'Hong Kong', 'cats': ['traffic', 'city'], 'img': f'https://tdcctv.data.one.gov.hk/{key}.JPG', 'every': 120, 'bust': True})
        note('hk', used=u, columns=list(rows[0].keys())[:12] if rows else [])
        if out: note('hk', sample=out[:1]); return out
    if last: raise last
    return []


LICENCES_OK = {'lov2', 'fr-lo', 'odc-odbl', 'cc-by', 'cc-by-sa', 'odc-by', 'cc-zero', 'odc-pddl'}


def france_open():
    # autres jeux « webcam » de data.gouv.fr sous licence ouverte, avec une image et un lieu
    out, used = [], []
    for q in ('webcam', 'webcams', 'caméras trafic'):
        d = json.loads(get('https://www.data.gouv.fr/api/1/datasets/?' + urllib.parse.urlencode({'q': q, 'page_size': 40}), 60))
        for ds in d.get('data', []):
            slug = ds.get('slug') or ''
            if slug in used or 'criter' in slug or (ds.get('license') or '') not in LICENCES_OK: continue
            for r in ds.get('resources', []):
                u = r.get('url') or ''
                if (r.get('format') or '').lower() in ('geojson', 'json') or 'outputformat=application/json' in u.lower() or u.lower().endswith('.geojson'):
                    try:
                        city = (ds.get('organization') or {}).get('name') or ''
                        got = from_geojson('frod', u, city, ['city'])
                        if got:
                            for c in got: c['id'] = 'frod:' + slug[:24] + ':' + c['id'].split(':', 1)[1]; c['srcName'] = city
                            out += got; used.append(slug); break
                    except Exception:
                        pass
    note('frod', datasets=used)
    return out


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    cams = []
    for name, fn in (('dgt', dgt), ('mad', madrid), ('lyon', lyon), ('frod', france_open), ('caltrans', caltrans), ('usdot', otcm_usa), ('nz', nz), ('hk', hongkong), ('otcm', otcm_world)):
        try:
            got = fn(); cams += got; note(name, count=len(got))
        except Exception as e:
            note(name, count=0, error=f'{type(e).__name__}: {e}'[:300])
        print(name, report['sources'].get(name, {}).get('count'), report['sources'].get(name, {}).get('error', ''))
    prev = OUT / 'cams-eu.json'
    # une source qui ne répond pas aujourd'hui garde ses caméras d'hier, pour ne pas faire disparaître un pays
    try: old = json.loads(prev.read_text()).get('cams', []) if prev.exists() else []
    except Exception: old = []
    have = {c['src'] for c in cams}
    for name in report['sources']:
        if not report['sources'][name].get('count') and name not in have:
            kept = [c for c in old if c.get('src') == name]
            if kept: cams += kept; report['sources'][name]['kept_from_previous'] = len(kept)
    if not cams and prev.exists():
        print('aucune caméra, fichier précédent conservé'); (OUT / 'cams-eu-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1)); return
    prev.write_text(json.dumps({'at': report['at'], 'cams': cams}, ensure_ascii=False, separators=(',', ':')))
    (OUT / 'cams-eu-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
    print('total', len(cams))


if __name__ == '__main__':
    main()
