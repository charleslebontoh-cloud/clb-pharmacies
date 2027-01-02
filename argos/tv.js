// ARGOS · télévision gratuite et officielle du monde entier.
// Liste : projet Free-TV/IPTV, qui n'accepte que les chaînes diffusées gratuitement et officiellement
// par leurs éditeurs (TNT, satellite en clair, sites et chaînes YouTube officiels).
// Ⓖ = la chaîne limite son direct à son pays (géoblocage) : ARGOS ne contourne jamais cette limite.
export const TV_URL = 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlist.m3u8';

const SPORT = /sport|foot|soccer|gol|deporte|esport|olymp|racing|moto|fight|tennis|golf|nba|nfl|fifa|uefa|ligue|liga|calcio|bein|eurosport|sky ?sport|tyc|espn|dazn|motorsport|rugby|cricket|arena/i;
const NEWS = /news|info|actu|noticias|nachrichten|notizie|journal|24|cnn|bbc|france ?24|euronews|al ?jazeera|trt world|dw|cgtn|nhk world|rt |bfm|lci|cnews|tagesschau|welt|rai news|sky news|abc news|cbs news|nbc news|bloomberg|cnbc|africanews|tv5|parliament|parlement|assembl/i;

// Corrections d'ARGOS sur la liste Free-TV, pour les chaînes dont l'adresse ne marche plus.
// BFM TV : le flux de la liste (serveur SFR) refuse les lecteurs extérieurs, et la chaîne réserve son
// direct 24 h/24 à la France. On passe donc sur sa chaîne YouTube officielle, gratuite, qui diffuse
// BFM2 et les grands événements en direct, avec le lien vers le direct officiel pour qui est en France.
// Le robot tools/argos_ytlive.py repère la vidéo en direct de chaque chaîne (data/ytlive.json).
const FIX = {
  'BFMTV.fr': { url: 'https://www.youtube.com/@BFMTV/live', yt: true, geo: false, https: true,
    alt: 'https://www.bfmtv.com/en-direct/', altName: 'Direct 24 h/24 sur bfmtv.com (France)',
    note: "BFM TV réserve son direct 24 h/24 à la France. ARGOS passe ici les directs gratuits de sa chaîne YouTube officielle (BFM2, grands événements) quand il y en a un en cours." },
  // LCI : la liste ne donne qu'un relais non officiel (adresse IP, http), qu'ARGOS ne lit pas. Le direct
  // officiel gratuit est sur tf1info.fr (groupe TF1, disponibilité variable hors de France) ; sa chaîne
  // YouTube officielle diffuse les grands événements et émissions spéciales en direct.
  'LCI.fr': { url: 'https://www.youtube.com/@LCI/live', yt: true, geo: false, https: true,
    logo: 'https://upload.wikimedia.org/wikipedia/fr/8/85/LCI.png',
    alt: 'https://www.tf1info.fr/direct/', altName: 'Direct 24 h/24 sur tf1info.fr',
    note: "Le direct 24 h/24 de LCI est sur tf1info.fr, surtout accessible depuis la France. ARGOS passe ici les directs gratuits de sa chaîne YouTube officielle (émissions spéciales, grands événements) quand il y en a un en cours." }
};
export function fixList(list) {
  for (const c of list) { const f = FIX[c.id]; if (f && c.url !== f.url) Object.assign(c, f); }
  return list;
}

export function parseM3U(txt) {
  const out = []; const lines = txt.split(/\r?\n/); let cur = null;
  for (const l of lines) {
    if (l.startsWith('#EXTINF')) {
      const attrs = {}; l.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { attrs[k] = v; return ''; });
      const name = l.slice(l.lastIndexOf(',') + 1).trim();
      cur = { name, logo: attrs['tvg-logo'] || '', group: attrs['group-title'] || 'Autres', id: attrs['tvg-id'] || '' };
    } else if (cur && l && !l.startsWith('#')) {
      const url = l.trim(); const n = cur.name;
      const geo = /Ⓖ/.test(n), yt = /Ⓨ/.test(n) || /youtube\.com|youtu\.be/.test(url), sd = /Ⓢ/.test(n);
      const clean = n.replace(/[ⓈⒼⓎⒷⓉⓇⓂⓍⓌⓁⓃⓄⓅⓀⒽⒿⓊⓋⓏⒶⒸⒹⒺⒻⒾ]/g, '').trim();
      out.push({ ...cur, name: clean, url, geo, yt, sd, https: url.startsWith('https://'), sport: SPORT.test(clean), news: NEWS.test(clean), embed: !yt || !!youtubeEmbed(url) });
      cur = null;
    }
  }
  return fixList(out);
}

// pays (en anglais, tel qu'écrit dans la liste) <-> nom français affiché
export const COUNTRY_FR = { 'Ivory Coast': "Côte d'Ivoire", "Cote d'Ivoire": "Côte d'Ivoire", France: 'France', Belgium: 'Belgique', Switzerland: 'Suisse', Canada: 'Canada', USA: 'États-Unis', 'United States': 'États-Unis', UK: 'Royaume-Uni', 'United Kingdom': 'Royaume-Uni', Germany: 'Allemagne', Spain: 'Espagne', Italy: 'Italie', Portugal: 'Portugal', Netherlands: 'Pays-Bas', Luxembourg: 'Luxembourg', Morocco: 'Maroc', Algeria: 'Algérie', Tunisia: 'Tunisie', Egypt: 'Égypte', Senegal: 'Sénégal', Nigeria: 'Nigeria', Ghana: 'Ghana', Cameroon: 'Cameroun', 'South Africa': 'Afrique du Sud', Kenya: 'Kenya', Brazil: 'Brésil', Argentina: 'Argentine', Mexico: 'Mexique', Japan: 'Japon', China: 'Chine', India: 'Inde', Russia: 'Russie', Turkey: 'Turquie', Greece: 'Grèce', Poland: 'Pologne', Sweden: 'Suède', Norway: 'Norvège', Denmark: 'Danemark', Finland: 'Finlande', Ireland: 'Irlande', Austria: 'Autriche', Australia: 'Australie', 'South Korea': 'Corée du Sud', Korea: 'Corée du Sud', Israel: 'Israël', Iran: 'Iran', Iraq: 'Irak', 'Saudi Arabia': 'Arabie saoudite', 'United Arab Emirates': 'Émirats arabes unis', UAE: 'Émirats arabes unis', Qatar: 'Qatar', Lebanon: 'Liban', Ukraine: 'Ukraine', Romania: 'Roumanie', Hungary: 'Hongrie', Czechia: 'Tchéquie', 'Czech Republic': 'Tchéquie', Croatia: 'Croatie', Serbia: 'Serbie', Chile: 'Chili', Colombia: 'Colombie', Peru: 'Pérou', Venezuela: 'Venezuela', Cuba: 'Cuba', Haiti: 'Haïti', Iceland: 'Islande', International: 'International', Africa: 'Afrique', Andorra: 'Andorre', Albania: 'Albanie', Armenia: 'Arménie', Azerbaijan: 'Azerbaïdjan', Bulgaria: 'Bulgarie', Bosnia: 'Bosnie', Cyprus: 'Chypre', Estonia: 'Estonie', Latvia: 'Lettonie', Lithuania: 'Lituanie', Malta: 'Malte', Moldova: 'Moldavie', Montenegro: 'Monténégro', Slovakia: 'Slovaquie', Slovenia: 'Slovénie', Taiwan: 'Taïwan', Thailand: 'Thaïlande', Vietnam: 'Viêt Nam', Indonesia: 'Indonésie', Philippines: 'Philippines', Malaysia: 'Malaisie', Pakistan: 'Pakistan', Bangladesh: 'Bangladesh', 'New Zealand': 'Nouvelle-Zélande', Uruguay: 'Uruguay', Paraguay: 'Paraguay', Bolivia: 'Bolivie', Ecuador: 'Équateur', 'Costa Rica': 'Costa Rica', 'Dominican Republic': 'République dominicaine', Jamaica: 'Jamaïque', Kosovo: 'Kosovo', Georgia: 'Géorgie', Belarus: 'Biélorussie', Mongolia: 'Mongolie', Kazakhstan: 'Kazakhstan', Uzbekistan: 'Ouzbékistan', Syria: 'Syrie', Jordan: 'Jordanie', Kuwait: 'Koweït', Bahrain: 'Bahreïn', Oman: 'Oman', Yemen: 'Yémen', Libya: 'Libye', Sudan: 'Soudan', Ethiopia: 'Éthiopie', Somalia: 'Somalie', Rwanda: 'Rwanda', Uganda: 'Ouganda', Tanzania: 'Tanzanie', Congo: 'Congo', 'DR Congo': 'RD Congo', Angola: 'Angola', Mozambique: 'Mozambique', Madagascar: 'Madagascar', Mali: 'Mali', 'Burkina Faso': 'Burkina Faso', Niger: 'Niger', Benin: 'Bénin', Togo: 'Togo', Guinea: 'Guinée', Mauritania: 'Mauritanie', Gabon: 'Gabon', Chad: 'Tchad' };
export const frCountry = g => COUNTRY_FR[g] || g;

let hlsLoad = null;
// lecture HLS : native sur iPhone/Safari, sinon hls.js (chargé à la demande)
export async function playHls(video, url) {
  if (video._hls) { video._hls.destroy(); video._hls = null; }
  if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = url; await video.play().catch(() => {}); return; }
  if (!hlsLoad) hlsLoad = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js'; s.onload = () => res(window.Hls); s.onerror = rej; document.head.appendChild(s); });
  const Hls = await hlsLoad;
  if (Hls && Hls.isSupported()) { const h = new Hls({ maxBufferLength: 20 }); h.loadSource(url); h.attachMedia(video); video._hls = h; h.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {})); h.on(Hls.Events.ERROR, (_, d) => { if (d.fatal) video.dispatchEvent(new Event('error')); }); }
  else { video.src = url; video.play().catch(() => {}); }
}
// Vidéo YouTube lisible dans ARGOS : lien direct vers une vidéo, ou direct en cours d'une chaîne
// repéré par le robot (live = data/ytlive.json). L'ancien lecteur « live_stream?channel » de YouTube
// ne marche plus (« vidéo indisponible ») : on ne s'en sert plus.
export function youtubeEmbed(url, live) {
  const id = (live && live[url]) || (/[?&]v=([\w-]{11})/.exec(url) || /youtu\.be\/([\w-]{11})/.exec(url) || /\/live\/([\w-]{11})/.exec(url) || /\/embed\/([\w-]{11})/.exec(url) || [])[1];
  return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1` : null;
}
