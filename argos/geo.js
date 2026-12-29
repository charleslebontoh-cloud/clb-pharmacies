// ARGOS · repères géographiques intégrés (centres approximatifs) et codes compagnies.
// Format : nom FR | nom EN | autres noms | lat | lon
const RAW = `Côte d'Ivoire|Ivory Coast|Abidjan,Yamoussoukro,Cote d'Ivoire|7.54|-5.55
Ghana|Ghana|Accra|7.95|-1.02
Burkina Faso|Burkina Faso|Ouagadougou|12.24|-1.56
Mali|Mali|Bamako|17.57|-3.99
Niger|Niger|Niamey|17.61|8.08
Nigeria|Nigeria|Lagos,Abuja|9.08|8.68
Sénégal|Senegal|Dakar|14.5|-14.45
Guinée|Guinea|Conakry|9.95|-9.7
Liberia|Liberia|Monrovia|6.43|-9.43
Sierra Leone|Sierra Leone|Freetown|8.46|-11.78
Togo|Togo|Lomé,Lome|8.62|0.82
Bénin|Benin|Cotonou,Porto-Novo|9.31|2.32
Cameroun|Cameroon|Yaoundé,Douala|7.37|12.35
Tchad|Chad|N'Djamena|15.45|18.73
Soudan|Sudan|Khartoum|12.86|30.22
Soudan du Sud|South Sudan|Juba|6.88|31.31
Éthiopie|Ethiopia|Addis-Abeba,Addis Ababa|9.15|40.49
Somalie|Somalia|Mogadiscio,Mogadishu|5.15|46.2
Kenya|Kenya|Nairobi|-0.02|37.91
Ouganda|Uganda|Kampala|1.37|32.29
Rwanda|Rwanda|Kigali|-1.94|29.87
Burundi|Burundi|Bujumbura|-3.37|29.92
Tanzanie|Tanzania|Dar es Salaam,Dodoma|-6.37|34.89
RD Congo|DR Congo|Kinshasa,Goma,République démocratique du Congo,Democratic Republic of the Congo|-4.04|21.76
Congo|Republic of the Congo|Brazzaville|-0.23|15.83
Gabon|Gabon|Libreville|-0.8|11.61
Centrafrique|Central African Republic|Bangui|6.61|20.94
Angola|Angola|Luanda|-11.2|17.87
Zambie|Zambia|Lusaka|-13.13|27.85
Zimbabwe|Zimbabwe|Harare|-19.02|29.15
Mozambique|Mozambique|Maputo|-18.67|35.53
Madagascar|Madagascar|Antananarivo|-18.77|46.87
Afrique du Sud|South Africa|Johannesburg,Le Cap,Cape Town,Pretoria|-30.56|22.94
Namibie|Namibia|Windhoek|-22.96|18.49
Botswana|Botswana|Gaborone|-22.33|24.68
Malawi|Malawi|Lilongwe|-13.25|34.3
Maroc|Morocco|Rabat,Casablanca|31.79|-7.09
Algérie|Algeria|Alger,Algiers|28.03|1.66
Tunisie|Tunisia|Tunis|33.89|9.54
Libye|Libya|Tripoli,Benghazi|26.34|17.23
Égypte|Egypt|Le Caire,Cairo|26.82|30.8
Mauritanie|Mauritania|Nouakchott|21.01|-10.94
Cap-Vert|Cape Verde|Praia|16.0|-24.01
Gambie|Gambia|Banjul|13.44|-15.31
Guinée-Bissau|Guinea-Bissau|Bissau|11.8|-15.18
Érythrée|Eritrea|Asmara|15.18|39.78
Djibouti|Djibouti||11.83|42.59
France|France|Paris,Marseille,Lyon|46.6|2.4
Belgique|Belgium|Bruxelles,Brussels|50.5|4.47
Luxembourg|Luxembourg||49.82|6.13
Suisse|Switzerland|Genève,Geneva,Zurich,Berne|46.82|8.23
Espagne|Spain|Madrid,Barcelone,Barcelona|40.46|-3.75
Portugal|Portugal|Lisbonne,Lisbon|39.4|-8.22
Italie|Italy|Rome,Milan|41.87|12.57
Allemagne|Germany|Berlin,Munich|51.17|10.45
Royaume-Uni|United Kingdom|Londres,London,Angleterre,England,UK|55.38|-3.44
Irlande|Ireland|Dublin|53.41|-8.24
Pays-Bas|Netherlands|Amsterdam,Hollande|52.13|5.29
Danemark|Denmark|Copenhague,Copenhagen|56.26|9.5
Norvège|Norway|Oslo|60.47|8.47
Suède|Sweden|Stockholm|60.13|18.64
Finlande|Finland|Helsinki|61.92|25.75
Pologne|Poland|Varsovie,Warsaw|51.92|19.15
Autriche|Austria|Vienne,Vienna|47.52|14.55
Tchéquie|Czechia|Prague|49.82|15.47
Hongrie|Hungary|Budapest|47.16|19.5
Roumanie|Romania|Bucarest,Bucharest|45.94|24.97
Bulgarie|Bulgaria|Sofia|42.73|25.49
Grèce|Greece|Athènes,Athens|39.07|21.82
Turquie|Turkey|Ankara,Istanbul,Türkiye|38.96|35.24
Ukraine|Ukraine|Kiev,Kyiv,Kharkiv,Odessa|48.38|31.17
Russie|Russia|Moscou,Moscow,Saint-Pétersbourg|61.52|105.32
Biélorussie|Belarus|Minsk|53.71|27.95
Moldavie|Moldova|Chisinau|47.41|28.37
Serbie|Serbia|Belgrade|44.02|21.01
Croatie|Croatia|Zagreb|45.1|15.2
Bosnie|Bosnia|Sarajevo|43.92|17.68
Albanie|Albania|Tirana|41.15|20.17
Kosovo|Kosovo|Pristina|42.6|20.9
Géorgie|Georgia|Tbilissi,Tbilisi|42.32|43.36
Arménie|Armenia|Erevan,Yerevan|40.07|45.04
Azerbaïdjan|Azerbaijan|Bakou,Baku|40.14|47.58
Israël|Israel|Tel Aviv,Jérusalem,Jerusalem|31.05|34.85
Palestine|Palestine|Gaza,Cisjordanie,West Bank,Ramallah|31.9|35.2
Liban|Lebanon|Beyrouth,Beirut|33.85|35.86
Syrie|Syria|Damas,Damascus,Alep,Aleppo|34.8|39.0
Jordanie|Jordan|Amman|30.59|36.24
Irak|Iraq|Bagdad,Baghdad|33.22|43.68
Iran|Iran|Téhéran,Tehran|32.43|53.69
Arabie saoudite|Saudi Arabia|Riyad,Riyadh,La Mecque,Mecca|23.89|45.08
Yémen|Yemen|Sanaa|15.55|48.52
Oman|Oman|Mascate,Muscat|21.51|55.92
Émirats arabes unis|United Arab Emirates|Dubaï,Dubai,Abou Dabi,Abu Dhabi,UAE|23.42|53.85
Qatar|Qatar|Doha|25.35|51.18
Koweït|Kuwait||29.31|47.48
Afghanistan|Afghanistan|Kaboul,Kabul|33.94|67.71
Pakistan|Pakistan|Islamabad,Karachi,Lahore|30.38|69.35
Inde|India|New Delhi,Delhi,Mumbai,Bombay|20.59|78.96
Bangladesh|Bangladesh|Dacca,Dhaka|23.68|90.36
Népal|Nepal|Katmandou,Kathmandu|28.39|84.12
Sri Lanka|Sri Lanka|Colombo|7.87|80.77
Birmanie|Myanmar|Rangoun,Yangon,Naypyidaw,Burma|21.91|95.96
Thaïlande|Thailand|Bangkok|15.87|100.99
Cambodge|Cambodia|Phnom Penh|12.57|104.99
Laos|Laos|Vientiane|19.86|102.5
Viêt Nam|Vietnam|Hanoï,Hanoi,Hô Chi Minh,Ho Chi Minh,Viet Nam|14.06|108.28
Malaisie|Malaysia|Kuala Lumpur|4.21|101.98
Singapour|Singapore||1.35|103.82
Indonésie|Indonesia|Jakarta,Bali|-0.79|113.92
Philippines|Philippines|Manille,Manila|12.88|121.77
Chine|China|Pékin,Beijing,Shanghai,Hong Kong|35.86|104.2
Taïwan|Taiwan|Taipei|23.7|120.96
Corée du Nord|North Korea|Pyongyang|40.34|127.51
Corée du Sud|South Korea|Séoul,Seoul,Corée|35.91|127.77
Japon|Japan|Tokyo,Osaka|36.2|138.25
Mongolie|Mongolia|Oulan-Bator,Ulaanbaatar|46.86|103.85
Kazakhstan|Kazakhstan|Astana,Almaty|48.02|66.92
Ouzbékistan|Uzbekistan|Tachkent,Tashkent|41.38|64.59
Australie|Australia|Sydney,Melbourne,Canberra|-25.27|133.78
Nouvelle-Zélande|New Zealand|Wellington,Auckland|-40.9|174.89
Papouasie-Nouvelle-Guinée|Papua New Guinea|Port Moresby|-6.31|143.96
États-Unis|United States|USA,Washington,New York,Los Angeles,Miami,Chicago,Floride,Florida,Californie,California,Texas,Hawaï,Hawaii,Alaska,Amérique|39.5|-98.35
Canada|Canada|Ottawa,Montréal,Montreal,Toronto,Québec,Quebec,Vancouver|56.13|-106.35
Mexique|Mexico|Mexico City|23.63|-102.55
Guatemala|Guatemala||15.78|-90.23
Honduras|Honduras|Tegucigalpa|15.2|-86.24
Salvador|El Salvador|San Salvador|13.79|-88.9
Nicaragua|Nicaragua|Managua|12.87|-85.21
Costa Rica|Costa Rica|San José|9.75|-83.75
Panama|Panama||8.54|-80.78
Cuba|Cuba|La Havane,Havana,Santiago de Cuba|21.52|-77.78
Haïti|Haiti|Port-au-Prince|18.97|-72.29
République dominicaine|Dominican Republic|Saint-Domingue,Santo Domingo|18.74|-70.16
Jamaïque|Jamaica|Kingston|18.11|-77.3
Porto Rico|Puerto Rico|San Juan|18.22|-66.59
Martinique|Martinique|Fort-de-France|14.64|-61.02
Guadeloupe|Guadeloupe|Pointe-à-Pitre|16.27|-61.55
Colombie|Colombia|Bogota,Bogotá,Medellín|4.57|-74.3
Venezuela|Venezuela|Caracas|6.42|-66.59
Équateur|Ecuador|Quito|-1.83|-78.18
Pérou|Peru|Lima|-9.19|-75.02
Bolivie|Bolivia|La Paz|-16.29|-63.59
Brésil|Brazil|Brasilia,Rio de Janeiro,São Paulo,Sao Paulo|-14.24|-51.93
Paraguay|Paraguay|Asuncion|-23.44|-58.44
Uruguay|Uruguay|Montevideo|-32.52|-55.77
Argentine|Argentina|Buenos Aires|-38.42|-63.62
Chili|Chile|Santiago|-35.68|-71.54
Guyane|French Guiana|Cayenne,Kourou|3.93|-53.13
Islande|Iceland|Reykjavik|64.96|-19.02
Groenland|Greenland|Nuuk|71.71|-42.6
Antarctique|Antarctica||-75.25|0.07
Réunion|Réunion|Saint-Denis de la Réunion|-21.12|55.54
Maurice|Mauritius|Port-Louis|-20.35|57.55
Comores|Comoros|Moroni|-11.65|43.33
Seychelles|Seychelles|Victoria|-4.68|55.49`;

export const PLACES = RAW.split('\n').map(l => {
  const [fr, en, alt, lat, lon] = l.split('|');
  const names = [fr, en, ...(alt ? alt.split(',') : [])].map(s => s.trim()).filter(Boolean);
  return { fr, en, names, lat: +lat, lon: +lon };
});

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const INDEX = [];
for (const p of PLACES) for (const n of p.names) if (n.length >= 3) INDEX.push({ k: norm(n), p, n });
INDEX.sort((a, b) => b.k.length - a.k.length);

// Trouve les pays ou villes cités dans un titre d'article (mot entier).
export function findPlaces(text) {
  const t = ' ' + norm(text).replace(/[^a-z0-9' -]/g, ' ') + ' ';
  const out = [];
  for (const it of INDEX) {
    const i = t.indexOf(' ' + it.k + ' ');
    if (i >= 0 && !out.some(o => o.p === it.p)) out.push({ p: it.p, n: it.n });
    if (out.length >= 3) break;
  }
  return out;
}

export function countrySuggest(q, max = 3) {
  const k = norm(q.trim()); if (k.length < 2) return [];
  return PLACES.filter(p => [p.fr, p.en].some(n => norm(n).startsWith(k))).slice(0, max);
}

export function placeByName(q) {
  const k = norm(q.trim());
  const hit = INDEX.find(it => it.k === k && (it.n === it.p.fr || it.n === it.p.en));
  return hit ? hit.p : null;
}

// Code IATA de la compagnie -> préfixe OACI de l'indicatif radio (ADS-B)
export const AIRLINES = {
  AF:'AFR', HF:'VRE', ET:'ETH', KQ:'KQA', AT:'RAM', TU:'TAR', AH:'DAH', MS:'MSR', SA:'SAA', WB:'RWD', KP:'SKK', 'P4':'APK', '2J':'VBW',
  SN:'BEL', TK:'THY', EK:'UAE', QR:'QTR', EY:'ETD', LH:'DLH', BA:'BAW', KL:'KLM', IB:'IBE', UX:'AEA', VY:'VLG', TP:'TAP', LX:'SWR', OS:'AUA',
  AZ:'ITY', U2:'EZY', FR:'RYR', TO:'TVF', SS:'CRL', BF:'FBU', TX:'FWI', DL:'DAL', UA:'UAL', AA:'AAL', AC:'ACA', B6:'JBU', WN:'SWA',
  LA:'LAN', AV:'AVA', CM:'CMP', AM:'AMX', G3:'GLO', AD:'AZU', SQ:'SIA', CX:'CPA', NH:'ANA', JL:'JAL', KE:'KAL', CA:'CCA', MU:'CES',
  CZ:'CSN', QF:'QFA', NZ:'ANZ', AI:'AIC', SV:'SVA', WY:'OMA', GF:'GFA', RJ:'RJA', ME:'MEA', PC:'PGT', W6:'WZZ', SK:'SAS', AY:'FIN',
  LO:'LOT', A3:'AEE', SU:'AFL', KM:'AMC', '5Y':'GTI', FX:'FDX', '5X':'UPS', QY:'BCS', ZB:'MON', '4Z':'LNK', MK:'MAU', UU:'REU',
  TC:'ATC', JJ:'TAM', HV:'TRA', EW:'EWG', DE:'CFG', X3:'TUI', BY:'TOM', LS:'EXS', EI:'EIN', OB:'BOV', H2:'SKU', JQ:'JST', '3K':'JSA'
};
