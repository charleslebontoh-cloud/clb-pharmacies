#!/usr/bin/env python3
"""ARGOS · titres d'actualité pour le Débriefing.

Lit les flux RSS publics de médias reconnus et garde, pour chaque article des 24 dernières heures,
seulement le titre, le lien, le média et l'heure (pas de texte d'article). Écrit argos/data/news.json.
Bibliothèque standard uniquement.
"""
import json, os, re, sys, time, urllib.request, xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone

UA = 'ARGOS-open-data/1.0 (python-urllib)'
FEEDS = [
    ('France 24', 'https://www.france24.com/fr/rss', 'monde'),
    ('RFI', 'https://www.rfi.fr/fr/rss', 'monde'),
    ('RFI', 'https://www.rfi.fr/fr/afrique/rss', 'afrique'),
    ('franceinfo', 'https://www.francetvinfo.fr/titres.rss', 'monde'),
    ('franceinfo', 'https://www.francetvinfo.fr/monde.rss', 'monde'),
    ('Le Monde', 'https://www.lemonde.fr/international/rss_full.xml', 'monde'),
    ('Le Monde', 'https://www.lemonde.fr/rss/une.xml', 'monde'),
    ('Jeune Afrique', 'https://www.jeuneafrique.com/feed/', 'afrique'),
    ('BBC Afrique', 'https://www.bbc.com/afrique/index.xml', 'afrique'),
    ('Euronews', 'https://fr.euronews.com/rss', 'monde'),
    ("L'Équipe", 'https://dwh.lequipe.fr/api/edito/rss?path=/Football/', 'sport'),
    ("L'Équipe", 'https://dwh.lequipe.fr/api/edito/rss?path=/', 'sport'),
    ('RMC Sport', 'https://rmcsport.bfmtv.com/rss/football/', 'sport'),
]
OUT = os.path.join(os.path.dirname(__file__), '..', 'argos', 'data', 'news.json')


def get(url, timeout=40):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/rss+xml, application/xml, text/xml, */*'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def text(el, *names):
    for n in names:
        x = el.find(n)
        if x is not None and (x.text or x.get('href')):
            return (x.text or x.get('href') or '').strip()
    return ''


def when(s):
    s = (s or '').strip()
    if not s: return None
    try: return parsedate_to_datetime(s).timestamp()
    except Exception: pass
    try: return datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
    except Exception: return None


def parse(raw):
    raw = re.sub(rb'<\?xml[^>]*\?>', b'', raw, count=1).strip()
    root = ET.fromstring(raw)
    for el in root.iter():  # retire les espaces de noms
        if isinstance(el.tag, str) and '}' in el.tag: el.tag = el.tag.split('}', 1)[1]
    items = root.findall('.//item') or root.findall('.//entry')
    for it in items:
        title = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', text(it, 'title'))).strip()
        link = text(it, 'link', 'guid')
        if not link:
            l = it.find('link'); link = l.get('href') if l is not None else ''
        t = when(text(it, 'pubDate', 'published', 'updated', 'date'))
        yield title, link, t


def main():
    now = time.time(); out, report, seen = [], {}, set()
    for src, url, kind in FEEDS:
        n = 0
        try:
            for title, link, t in parse(get(url)):
                if not title or not link.startswith('https://') or len(title) < 20: continue
                if t is None or now - t > 86400 or t - now > 3600: continue
                k = re.sub(r'\W+', '', title.lower())[:70]
                if k in seen: continue
                seen.add(k); out.append({'title': title[:220], 'url': link, 'src': src, 'kind': kind, 't': int(t * 1000)}); n += 1
                if n >= 60: break
            report[url] = n
        except Exception as e:
            report[url] = 'erreur : ' + str(e)[:120]
    print(json.dumps(report, ensure_ascii=False, indent=1))
    if not out:
        print('aucun titre : fichier précédent conservé'); return
    out.sort(key=lambda x: -x['t'])
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump({'at': int(now * 1000), 'items': out, 'sources': report}, f, ensure_ascii=False, separators=(',', ':'))
    print(len(out), 'titres')


if __name__ == '__main__':
    sys.exit(main())
