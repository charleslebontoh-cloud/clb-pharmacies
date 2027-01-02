#!/usr/bin/env python3
"""ARGOS · directs YouTube officiels des chaînes de la liste Free-TV.

Beaucoup de chaînes gratuites (France 24, franceinfo, Euronews, Africanews, BFMTV…) diffusent leur
direct sur leur propre chaîne YouTube. La liste Free-TV donne l'adresse « …/live » de la chaîne,
que YouTube ne laisse pas intégrer telle quelle. Ce script lit une fois par heure la page publique
« /live » de chaque chaîne et note l'identifiant de la vidéo en direct, pour qu'ARGOS la lise avec
le lecteur intégrable officiel de YouTube. Rien n'est copié ni relayé : la vidéo reste chez YouTube.

Écrit argos/data/ytlive.json : {"at": ms, "live": {adresse_de_la_liste: id_video}}.
Une chaîne sans direct en cours n'a pas d'entrée. Si tout échoue, garde le fichier précédent.
Bibliothèque standard uniquement.
"""
import json, os, re, sys, time, urllib.request

UA = 'ARGOS-open-data/1.0 (python-urllib)'
HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, '..', 'argos', 'data', 'ytlive.json')
LIST = 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlist.m3u8'
# chaînes ajoutées par ARGOS (voir FIX dans argos/tv.js)
EXTRA = ['https://www.youtube.com/@BFMTV/live']
EVERY = 55 * 60  # une lecture par heure au plus
V = 3  # version du format : un changement relance la lecture tout de suite
LIVE_RE = re.compile(r'^https://(www\.)?youtube\.com/(c/[\w.-]+|user/[\w.-]+|channel/UC[\w-]{22}|@[\w.-]+|[\w.-]+)/live/?$')
ID_RE = re.compile(r'<link rel="canonical" href="https://www\.youtube\.com/watch\?v=([\w-]{11})"')


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'fr,en;q=0.8',
                                               'Cookie': 'SOCS=CAI; CONSENT=YES+'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode('utf-8', 'replace')


MARKS = ('"isLiveNow":true', '"isLive":true', '"isLiveContent":true', 'hlsManifestUrl', '"isUpcoming":true', 'consent.youtube.com')
DEBUG = ('FRANCE24', 'BFMTV', 'euronewsfr', 'africanews')


def live_id(url):
    html = fetch(url)
    m = ID_RE.search(html)
    if any(k in url for k in DEBUG):
        i = html.find('"isLive":true')
        vd = re.search(r'"videoDetails":\{"videoId":"([\w-]{11})"', html)
        og = re.search(r'<meta property="og:url" content="([^"]+)"', html)
        cn = re.search(r'<link rel="canonical" href="([^"]+)"', html)
        print('diag', url, 'canonical' if m else 'pas de canonical', [k for k in MARKS if k in html], len(html),
              'vd=', vd and vd.group(1), 'og=', og and og.group(1), 'cn=', cn and cn.group(1), 'ctx=', html[max(0, i - 300):i + 60].replace('\n', ' '))
    if not m or '"isUpcoming":true' in html:
        return None
    # la page « /live » d'une chaîne sans direct renvoie sa page d'accueil, pas une vidéo :
    # une vidéo en canonical avec un marqueur de direct suffit
    if not any(k in html for k in MARKS[:4]):
        return None
    return m.group(1)


def main():
    old = {}
    if os.path.exists(OUT):
        try:
            old = json.load(open(OUT, encoding='utf-8'))
        except ValueError:
            old = {}
    if old.get('v') == V and old.get('at') and time.time() - old['at'] / 1000 < EVERY and '--force' not in sys.argv:
        print('ytlive : lu il y a moins d\'une heure, rien à faire')
        return 0
    urls = []
    try:
        for line in fetch(LIST, 60).splitlines():
            u = line.strip()
            if LIVE_RE.match(u):
                urls.append(u)
    except Exception as e:  # liste indisponible : on garde au moins nos ajouts
        print('liste Free-TV indisponible :', e, file=sys.stderr)
    urls = list(dict.fromkeys(EXTRA + urls))
    live, ok = {}, 0
    for u in urls:
        try:
            vid = live_id(u)
            ok += 1
            if vid:
                live[u] = vid
        except Exception as e:
            print('échec', u, e, file=sys.stderr)
        time.sleep(1)
    if not ok:
        print('YouTube ne répond pas : fichier précédent gardé', file=sys.stderr)
        return 1
    out = {'v': V, 'at': int(time.time() * 1000), 'src': 'YouTube (chaînes officielles de la liste Free-TV)', 'live': live}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(f'ytlive : {len(live)} directs en cours sur {ok} chaînes lues ({len(urls)} dans la liste)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
