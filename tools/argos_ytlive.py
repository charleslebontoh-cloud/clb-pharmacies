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
V = 5  # version du format : un changement relance la lecture tout de suite
LIVE_RE = re.compile(r'^https://(www\.)?youtube\.com/(c/[\w.-]+|user/[\w.-]+|channel/UC[\w-]{22}|@[\w.-]+|[\w.-]+)/live/?$')
ID_RE = re.compile(r'<link rel="canonical" href="https://www\.youtube\.com/watch\?v=([\w-]{11})"')


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'fr,en;q=0.8',
                                               'Cookie': 'SOCS=CAI; CONSENT=YES+'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode('utf-8', 'replace')


CUR_RE = re.compile(r'"currentVideoEndpoint":\{.{0,600}?"watchEndpoint":\{"videoId":"([\w-]{11})"', re.S)


def live_id(url):
    """Identifiant de la vidéo en direct de la chaîne, ou None. La page « /live » d'une chaîne en direct
    est la page de lecture de ce direct (« visionnages en cours », isLive) ; sans direct, c'est la page
    d'accueil de la chaîne, sans vidéo courante."""
    html = fetch(url)
    if 'FRANCE24/live' in url:
        for k in ('currentVideoEndpoint', '"videoId":"', 'videoPrimaryInfoRenderer', '"isLive":true', 'watch?v='):
            js = [j for j in range(len(html)) if html.startswith(k, j)][:3]
            print('diag', k, len(js), [html[max(0, j - 60):j + 90].replace('\n', ' ') for j in js])
    if '"isUpcoming":true' in html:
        return None
    m = CUR_RE.search(html) or ID_RE.search(html)
    if not m:
        return None
    i = html.find('"videoPrimaryInfoRenderer"')
    if i < 0 or '"isLive":true' not in html[i:i + 3000]:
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
