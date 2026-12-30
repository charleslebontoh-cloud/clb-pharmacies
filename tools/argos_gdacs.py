#!/usr/bin/env python3
"""ARGOS · catastrophes en cours d'après GDACS (système mondial d'alerte et de coordination
en cas de catastrophe, Nations unies et Commission européenne).

Garde les séismes, cyclones, inondations, éruptions, feux de forêt et sécheresses des derniers
jours avec leur niveau d'alerte (vert, orange, rouge), le lieu, les dates et la gravité.
Aucune donnée personnelle. Écrit argos/data/gdacs.json. Si GDACS ne répond pas, garde le fichier
précédent. Bibliothèque standard uniquement.
"""
import json, os, sys, time, urllib.request
from datetime import datetime, timedelta, timezone

UA = 'ARGOS-open-data/1.0 (python-urllib)'
OUT = os.path.join(os.path.dirname(__file__), '..', 'argos', 'data', 'gdacs.json')
API = 'https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH'
KEEP_DAYS = 10


def get(url, timeout=60):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode('utf-8'))


def ts(s):
    if not s:
        return None
    try:
        return int(datetime.fromisoformat(s.split('.')[0]).replace(tzinfo=timezone.utc).timestamp() * 1000)
    except ValueError:
        return None


def main():
    now = datetime.now(timezone.utc)
    to = (now + timedelta(days=1)).strftime('%Y-%m-%d')
    # Deux requêtes : les alertes orange et rouges sur 45 jours (sécheresses et inondations durent),
    # les vertes sur 10 jours seulement, sinon elles remplissent la page de résultats.
    feats, ok = {}, False
    for lv, days in (('Orange;Red', 45), ('Green', KEEP_DAYS)):
        frm = (now - timedelta(days=days)).strftime('%Y-%m-%d')
        url = f'{API}?eventlist=EQ;TC;FL;VO;WF;DR&alertlevel={lv}&fromdate={frm}&todate={to}&pagesize=100'
        try:
            for f in get(url).get('features') or []:
                p = f.get('properties') or {}
                feats.setdefault(f"{p.get('eventtype')}{p.get('eventid')}", f)
            ok = True
        except Exception as e:
            print('GDACS indisponible pour', lv, ':', e, file=sys.stderr)
    if not ok:  # GDACS indisponible : on garde le fichier précédent
        return 0
    d = {'features': list(feats.values())}
    limit = (now - timedelta(days=KEEP_DAYS)).timestamp() * 1000
    items = []
    for f in d.get('features') or []:
        p = f.get('properties') or {}
        g = (f.get('geometry') or {}).get('coordinates') or [None, None]
        if g[0] is None:
            continue
        typ = p.get('eventtype')
        lvl = p.get('alertlevel') or 'Green'
        cur = str(p.get('iscurrent')).lower() == 'true'
        t_to = ts(p.get('todate')) or ts(p.get('fromdate'))
        if not cur and (t_to or 0) < limit:
            continue
        sev = (p.get('severitydata') or {})
        # Les alertes vertes sont nombreuses : on ne garde que celles qui comptent vraiment.
        if lvl == 'Green':
            mag = sev.get('severity') or 0
            if typ == 'EQ' and mag < 5.5:
                continue
            if typ == 'DR':
                continue
            if typ in ('FL', 'TC') and not cur:
                continue
            if typ == 'WF' and (not cur or mag < 10000):
                continue
        items.append({
            'id': f"{typ}{p.get('eventid')}",
            'type': typ,
            'name': p.get('eventname') or '',
            'lvl': lvl,
            'cc': [c.get('iso2') for c in (p.get('affectedcountries') or []) if c.get('iso2')][:12],
            'country': (p.get('country') or '')[:200],
            'lat': round(float(g[1]), 4), 'lon': round(float(g[0]), 4),
            'from': ts(p.get('fromdate')), 'to': t_to,
            'sev': (sev.get('severitytext') or '').strip()[:160],
            'mag': sev.get('severity'), 'unit': sev.get('severityunit') or '',
            'cur': cur,
            'url': ((p.get('url') or {}).get('report') or '')[:300],
        })
    rank = {'Red': 0, 'Orange': 1, 'Green': 2}
    items.sort(key=lambda x: (rank.get(x['lvl'], 3), -(x['to'] or 0)))
    greens = [x for x in items if x['lvl'] == 'Green']
    wf = [x for x in greens if x['type'] == 'WF'][:8]
    greens = [x for x in greens if x['type'] != 'WF'] + wf
    items = [x for x in items if x['lvl'] != 'Green'] + greens[:40]
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as fh:
        json.dump({'at': int(time.time() * 1000), 'src': 'GDACS (ONU et Commission européenne)', 'items': items}, fh, ensure_ascii=False, separators=(',', ':'))
    print(len(items), 'alertes GDACS')
    return 0


if __name__ == '__main__':
    sys.exit(main())
