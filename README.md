# CLB Health

Pharmacies de garde autour de toi (GPS), suivi d’'eau avec rappels, parking, numéros d’'urgence. Liste officielle UNPPCI mise à jour chaque samedi.

https://charleslebontoh-cloud.github.io/clb-pharmacies/

- Pharmacies de garde : `pharmacies.json` mis à jour par `tools/pharmacies_garde.py` via `.github/workflows/pharmacies-garde.yml` (samedi 5 h, 11 h et 17 h, dimanche 6 h, heure d'Abidjan ; source pharmacies-de-garde.ci, planning UNPPCI). Le script refuse d'écrire une liste vide, incomplète ou plus ancienne.

## Vérification des données avant publication
Avant chaque commit automatique, les workflows de données (Sentinel, VERITAS, médicaments, pharmacies, pharmacies de garde, foot) lancent `tools/valider_donnees.py`. Le script compare chaque JSON à la version déjà publiée et bloque le commit si un fichier est illisible, vide, a perdu plus de la moitié de ses éléments ou a disparu. Le workflow échoue alors, et l'alerte ci-dessous prévient.

## Alertes en cas d'échec
`.github/workflows/alerte-echecs.yml` envoie une notification ntfy quand un workflow de données ou la publication du site échoue sur `main` (une seule alerte par panne). Pour la recevoir : appli ntfy › « + » › canal **clb-alertes-5dd90ec93ea1**.

## CLB Voix · TITAN (dossier `voix/`) — version 2.7.0

Djo, compagnon vocal (ElevenLabs), et « TITAN t'appelle » : notification gratuite envoyée par le serveur `titan-appel/` (Cloudflare Workers). Appel immédiat ou programmé ; en touchant la notification, Djo dit pourquoi il appelle.

## ARGOS · L'œil du monde (dossier `argos/`) — version 1.6.3

Caméras publiques en direct au premier plan, télé gratuite officielle et globe 3D en direct, uniquement à partir de données publiques et légales.
- Caméras : NYC DOT, Transport for London (JamCams), LTA Singapour, Digitraffic Finlande, DGT (routes d'Espagne, CC BY), ville de Madrid, Métropole de Lyon (Criter, Licence Ouverte) et webcams ouvertes de villes françaises sans clé, liste rassemblée chaque jour par `tools/argos_cams.py` (workflow `argos-cams`) ; Windy Webcams (monde entier) avec la clé gratuite de l'utilisateur, gardée sur son téléphone. Caméras mortes écartées automatiquement (nouvel essai après 6 h), favoris, visionneuse plein écran, mur d'écrans.
- Télé : liste Free-TV/IPTV (chaînes gratuites et officielles uniquement), lecteur intégré avec plein écran et logo ARGOS superposé par l'interface (jamais incrusté dans le flux) ; les directs YouTube qui ne s'intègrent pas sont marqués « s'ouvre ailleurs » ; géoblocage signalé, jamais contourné.
- Globe (CesiumJS 1.148.1, sans compte ion) : avions ADS-B (adsb.lol, airplanes.live, adsb.fi, OpenSky), satellites et ISS (CelesTrak, calcul SGP4 local avec satellite.js 7.2.0 dans `vendor/`), séismes USGS, événements NASA EONET, lancements Launch Library 2, météo de l'espace NOAA, aurores, radar RainViewer, navires AIS Digitraffic, actualité localisée GDELT.
- Respect des sources : CelesTrak au plus une fois toutes les 2 h par groupe et arrêt en cas d'erreur, Launch Library mis en cache 1 h, OpenSky au plus toutes les 4 min, ADS-B 1 requête par seconde au plus, GDELT 1 requête toutes les 5 s.
- Aucun pistage de personnes : pas de reconnaissance faciale, pas de caméra privée, position de l'utilisateur gardée sur son appareil.

## Numérotation des versions (demande de Charles)

Toutes les applis suivent le format **MAJEURE.MINEURE.CORRECTIF** (ex. 7.1.2), affiché sur l'écran d'ouverture :
- **CORRECTIF** (7.0.1 → 7.0.2) : correction de bug, petit ajustement.
- **MINEURE** (7.0.2 → 7.1.0) : nouvelle fonction ou nouvelle section.
- **MAJEURE** (7.1.0 → 8.0.0) : refonte complète.
Le nom du cache du service worker (sw.js) change à chaque version publiée.

## Bouchon de Liège · Suivi des arrivages (dossier `bouchon/`) — version 1.4.0

Suivi des vins et spiritueux importés pour Bouchon de Liège : stock par produit et par lot, envois et transport, coût de revient par bouteille (achat, plus la part du transitaire répartie au litre ou à la bouteille ; ni douane ni autres frais), prix d'achat relevés en France quand le ticket manque, saisie des cartons mise en avant, prix de vente proposés à Abidjan (bouteille et carton, détail et gros, repères relevés chez Carrefour Côte d'Ivoire et sur Jiji), ventes au carton ou à la bouteille, carte des vins avec photos réelles des bouteilles et graphiques.
- Les fiches produits sont dans la page ; les chiffres d'achat ne sont pas publiés dans le dépôt : ils arrivent par un lien de transfert (`#d=`) et restent sur le téléphone (localStorage). Export JSON et CSV dans Réglages.

## Aurum · Private Fragrance Collection (ex CLB Parfums, `parfums/`)
Gestion de la collection de parfums de Charles : reconnaissance par photo (lecture du texte et code-barres), fiche, quantité et rachat, « Je me parfume » selon la météo (Open-Meteo), cocktails et découvertes.
- Base olfactive : jeu de données Parfumo publié par TidyTuesday (2024-12-10), reconstruite par `tools/parfums_db.py` via le workflow `parfums-data` ; quelques parfums manquants ajoutés à partir de leurs pyramides publiées.
- Images officielles : Open Beauty Facts quand le produit y figure, sinon la photo de l'utilisateur.
- Données personnelles : uniquement sur le téléphone (localStorage + IndexedDB).
- Version 1.5.0 (prix en ligne Notino convertis en FCFA, valeur de la collection).

## Sentinel · BRVM Intelligence (dossier `bourse/`) — version 1.7.0

Appli de veille boursière BRVM : résumé de séance, cours en direct (différé 15 min), graphiques sur 10 ans, score Sentinel par valeur (modèle multifactoriel validé sur l'historique depuis 2017, fondamentaux, technique, actualités), prévisions 1, 3 et 12 mois avec fourchette, signaux d'achat/vente, alertes et portefeuille personnel (stocké uniquement sur le téléphone).

- Données : `bourse/data/` mises à jour par `.github/workflows/bourse.yml` (toutes les 30 min pendant la séance, analyse complète chaque soir).
- Moteur : `tools/bourse.py` (sources : brvm.org, sikafinance.com).
- Alertes sur iPhone : appli ntfy, canal affiché dans l'onglet Signaux.

## ARCHÉA · Architecte de poche (dossier `archi/`) — version 1.7.0

Nouveautés 1.7.0 : vue « Plan 3D » façon plan d'agence meublé vu de dessus — murs coupés en noir, mobilier, ombres douces, numéro, nom et dimensions intérieures (mm) de chaque pièce, cotes extérieures, arcs d'ouverture des portes ; export 4K avec les annotations.

Nouveautés 1.4.0 : vrai fichier PDF A3 généré sur le téléphone (sans impression) ; chaque demande repart d'un programme vierge (seul ce qui est demandé est dessiné, « villa » = plain-pied sauf mention d'étage) ; surface habitable calée à ±3 % sur la demande ; questions niveaux et couverture (dalle, tuiles ou bac alu) répercutées sur les plans, la 3D, la coupe et le métré.

Nouveautés 1.3.0 : mobilier disposé selon les portes, fenêtres et circulations ; visite des pièces depuis des points de vue fixes (la caméra ne sort plus) ; onglet « Dossier » avec plans d'exécution indicatifs (plans cotés et repérés, fondations & structure, coupe A-A, 4 façades, électricité & plomberie, tableau des menuiseries, avant-métré, hypothèses) imprimables en PDF A3 ; rendu 3D plus chaud (rebond lumineux, plinthes, chambranles, rideaux, tableaux, plantes).

Nouveautés 1.2.0 : idées à toucher pour composer la description, proposition écrite de l'architecte (notice descriptive) et questions sur la déco, l'éclairage, le staff, les baies vitrées, les sols et les menuiseries ; staff (corniche, faux plafond à gorge LED, staff décoratif avec rosace et lustre) et luminaires visibles en 3D ; images 3D plus claires avec réglage de luminosité ; caméra qui ne traverse plus les murs et reste dans la pièce visitée.

Esquisses de maisons à partir de la surface, du terrain et des demandes (assistant en langage naturel) : plans cotés au 1/100 (plain-pied ou duplex), galerie de 12 variantes + choix automatique (couloir parallèle ou plan en longueur, proportions, miroir), options salon VIP, WC visiteurs, cellier, salle de jeux, chambre au RDC, chambres autonomes ; tableau des surfaces, CES, export SVG/PNG. Maquette 3D « rendu d'expert » (Three.js : PBR, ciel physique et éclairage d'environnement dynamique, ombres douces, occlusion ambiante GTAO, MSAA, végétation tropicale, piscine animée, panneaux solaires, mode nuit éclairé) ; vues rue, jardin, drone, 3/4, dessus et pièces ; 6 décors + « Décor IA » ; rendu 4K (3840 × 2160). Textures brique, parquet, gazon et eau issues des exemples three.js (licence MIT). Projets stockés sur le téléphone. Esquisses indicatives : un permis exige des plans signés par un architecte inscrit à l'OACI.

https://charleslebontoh-cloud.github.io/clb-pharmacies/archi/

## CREDERE · Académie du chargé d'affaires (dossier `credere/`) — version 1.7.3

Appli de formation au métier de chargé d'affaires entreprise, à donner aux stagiaires : 12 modules (bases de la banque : compte, chèque, remise, virement, effets, carte ; métier, états financiers SYSCOHADA, dépouillement, analyse financière, types de crédit, adaptation du crédit, dossier, garanties AUS, réglementation BCEAO, suivi, recouvrement AUPSRVE 2023 et AUPCAP), 45 leçons, 128 questions sur 4 niveaux, une section « Monter un dossier » (11 étapes, check-list des pièces, modèle de note de crédit), test de niveau, examen chronométré, rattrapage ciblé sur les lacunes, leçon du jour, 5 cas pratiques fictifs corrigés, 2 dépouillements guidés, analyse de liasse et 6 calculateurs (amortissement, capacité d'emprunt, TEG et usure, BFR normatif, couverture des garanties, classement des créances).

- **Version 1.7.3** : un stagiaire inscrit sur deux appareils n'apparaît qu'une fois (l'inscription la plus récente) ; un stagiaire retiré qui utilise encore l'appli est signalé avec un bouton Réintégrer ; un cours dont toutes les leçons sont lues compte comme terminé chez le formateur.
- **Version 1.7.2** : stagiaire retiré masqué de la liste ; écrans du formateur mis à jour tout seuls à chaque nouvelle (accueil, liste, promotion), actualisation automatique toutes les minutes et bouton « Actualiser » ; le stagiaire renvoie son avancement toutes les 2 minutes et au retour dans l'appli ; « cours terminé, test à lancer » et « vu il y a… » dans la liste.
- **Version 1.7.0** : notes et niveaux des tests passés avant les mises à jour, retrouvés dans l'historique du téléphone ; fiche de chaque stagiaire avec toutes ses notes ; planning des leçons fixé par le formateur (date de début, rythme, week-ends), date limite sur chaque leçon, retards, rappel envoyé aux retardataires (dans l'appli et par message), rappels quotidiens et fichier agenda (.ics) avec alarmes à 8 h et 18 h ; emojis animés.
- **Version 1.6.4** : suivi des stagiaires branché sur trois serveurs MQTT publics à la fois (HiveMQ, EMQX, Eclipse sur le port 443), doublons ignorés ; indicateur « Suivi en ligne ».
- **Version 1.6.3** : mise à jour automatique dès qu'une nouvelle version est en ligne ; niveau des stagiaires sur l'accueil du formateur ; stagiaire à l'appli pas à jour signalé ; le stagiaire voit que son niveau est parti.
- **Version 1.6.3** : le formateur reçoit le résultat du test de niveau de chaque stagiaire (niveau, note /20, taux par niveau), avec une alerte et une section « Tests de niveau » dans la promotion.
- **Version 1.6.1** : défilement vertical réparé sur Android (overflow-x clip au lieu de hidden, blocage du pincement réservé à l'iPhone), fenêtres du bas qui défilent.
- **Version 1.6.0** : les 67 leçons des 17 modules ont leur partie « Pour bien comprendre ». Bloc 4 : prospection, diagnostic, notation, pilotage, conformité (`tools/credere_deep4.py`).
- **Version 1.5.0** : cours approfondis, bloc 1 (bases de la banque, métier, états financiers) : chaque leçon a une partie « Pour bien comprendre » détaillée pas à pas, et des fiches complètes pour les sigles (RCCM, DFE, identifiant unique, CEPICI, CNPS, attestation de régularité fiscale, CIP, BIC). Contenu dans `tools/credere_deep.py`. Bloc 2 en 1.5.1 (types de crédit, analyse, dépouillement), bloc 3 en 1.5.2 (adapter, garanties, dossier, suivi, prudentiel, recouvrement).
- **Version 1.4.0** : parcours du plus simple au plus difficile (bases de la banque, métier, états financiers, prospection, types de crédit, diagnostic, analyse, dépouillement, adaptation du crédit, garanties, dossier, notation, suivi, pilotage, conformité, réglementation BCEAO, recouvrement) ; leçons réordonnées dans trois modules, avec reprise des leçons lues et des modules validés ; mots d'un module plus avancé définis en tête de leçon ; deux boutons d'installation (Android, iPhone) ; Partager et Code QR sur l'accueil.
- **Version 1.3.2** : bouton « Installer l'application » (invite d'installation de Chrome sur Android, aide pas à pas pour Chrome, Samsung Internet et iPhone), manifeste complété avec une icône adaptative ; liste de tous les stagiaires inscrits dans l'espace formateur (promotion, date d'inscription, avancement).
- **Version 1.3.1** : partage de l'appli et de la promotion par WhatsApp, SMS, mail, partage du téléphone et code QR ; écran figé sur iPhone (pas de zoom ni de glissement latéral) ; boutons Retour et Avancer qui respectent le blocage des modules ; accueil et onglet « Stagiaires » propres au formateur (sans cours à commencer ni test de niveau) ; copies des tests : le stagiaire ne voit ni la correction ni sa note, le formateur voit chaque réponse et envoie les copies corrigées, ce qui ouvre le module suivant ; en cas d'échec, formation de rattrapage illustrée sur les erreurs et test de rattrapage passé seul, corrigé et envoyé par le formateur. Code QR : `lib/qrcode.js` (Kazuhiko Arase, licence MIT).
- **Version 1.3.0** : parcours encadré. Les modules s'ouvrent dans l'ordre et chacun se valide par un test de fin de module (14/20) que seul le formateur lance, depuis son espace, une fois que tous les stagiaires de sa promotion ont terminé le cours (suivi de chaque stagiaire, alertes, relance des non-validés, partage des résultats, codes de secours). Cinq nouveaux modules inspirés des cours sur le métier de chargé d'affaires PME, réécrits pour le cadre UMOA/OHADA : conquérir et convaincre, diagnostic de terrain, notation et comité, déblocage et pilotage du portefeuille, conformité et déontologie (17 modules, 67 leçons, 171 questions, 7 cas). Logique dans `credere/gate.js`, contenu dans `tools/credere_pme.py`.
- **Version 1.2.0** : chaque leçon a un exemple chiffré, des points à retenir et une question de contrôle ; 6 simulateurs intégrés aux leçons (FR/BFR/TN, mentions du chèque, échéance, couverture des échéances, provision d'une créance douteuse, valeur d'une hypothèque) ; dictionnaire de 116 définitions avec recherche sans accents dans toutes les leçons, index alphabétique, mot du jour et cartes de révision ; mots du glossaire soulignés dans les leçons (définition au toucher) ; points d'expérience. Approfondissements dans `tools/credere_plus.py`.
- **Arène** : compétition chronométrée en temps réel. Le formateur crée une salle (code à 5 caractères), donne le GO, voit les réponses arriver, puis récupère le classement (partage, fichier CSV) et envoie à chaque stagiaire son bilan avec ses cours de rattrapage. Transport : MQTT sur WebSocket via le serveur public HiveMQ (secours : EMQX), sans compte ni clé ; seuls les prénoms et les réponses transitent. Bibliothèque `credere/lib/mqtt.min.js` (MQTT.js 5.18.0, licence MIT).
- Contenu : `tools/credere_content.py` → `credere/data/content.json` (textes vérifiés le 20 déc. 2026). Cas pratiques et exercices entièrement fictifs.
- Progression stockée uniquement sur le téléphone.

https://charleslebontoh-cloud.github.io/clb-pharmacies/credere/

## VERITAS · Compliance Academy (dossier `compliance/`) — version 1.3.2

Appli de formation au métier de compliance officer (Côte d'Ivoire, UEMOA, international) : 13 modules avec tests notés sur 20, jeux (quiz éclair, détecteur de soupçons, cartes mémoire, vrai/faux, révision ciblée, examen blanc), entretien d'embauche chronométré (écrit ou voix), veille quotidienne automatique, suivi des notes et badges. Progression stockée uniquement sur le téléphone.

- Contenu : `tools/compliance_content.py` → `compliance/data/content.json` (vérifié le 10 nov. 2026).
- Veille : `tools/compliance_news.py` + `.github/workflows/veritas-news.yml` (chaque matin).
- Emplois : `tools/compliance_jobs.py` → `compliance/data/jobs.json` (LinkedIn, Africarrières, Educarriere, Go Africa Online), dans le même workflow quotidien.

## Sourdine Micro (dossier `sourdine-micro/`) — version 1.1.0

Nouveautés 1.1.0 : bouton Écouter disponible sans empreinte (tout est alors marqué « ? »), sauvegarde continue pendant l'écoute et reprise d'une écoute interrompue, repérage sur l'appareil des problèmes, rappels et questions, envoi vers Sourdine en un geste, transcription Précise (Whisper small) par défaut, passages de parole plus longs et moins coupés.

Nouveautés 1.0.1 : jauge du niveau du micro, et message clair avec un bouton Relancer quand le micro ne transmet rien, ne capte que du silence, est refusé ou coupé par un appel, ou quand la transcription échoue.

Module d'écoute de Sourdine qui reconnaît la voix de Charles. Il crée une empreinte vocale une fois (lecture d'un court texte), puis pendant une écoute il transcrit chaque phrase en français et la compare à l'empreinte pour l'étiqueter Toi, Autre ou incertain. Le texte étiqueté se copie dans Sourdine (Réglages, Coller un texte), qui en tire le récap avec qui a dit quoi.

- Modèles libres qui tournent sur l'appareil via transformers.js 4.3.2 : `Xenova/wavlm-base-plus-sv` (empreinte), `onnx-community/whisper-base` ou `whisper-small` (transcription). Téléchargés une fois (environ 180 Mo, 350 Mo en qualité précise), puis gardés dans le cache du navigateur.
- Aucun compte, aucune clé. Le son n'est jamais gardé ni envoyé : seuls l'empreinte (une suite de nombres), les réglages et la dernière écoute en texte restent dans le localStorage.
- Sur iPhone, l'écran doit rester allumé et la page ouverte pendant l'écoute.
