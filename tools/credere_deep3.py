# -*- coding: utf-8 -*-
"""CREDERE 1.5.2 : approfondissements, bloc 3 (adapter, garanties, dossier, suivi, prudentiel, recouvrement).
Les règles citées sont celles déjà vérifiées dans les leçons (AUS 2010, Instruction BCEAO 026-11-2016,
dispositif prudentiel UMOA, AUPSRVE 2023, AUPCAP 2015). Exemples fictifs."""

DEEP3 = {
# ------------------------------------------------------------------ ADAPTER
("adapter", "Du besoin exprimé au besoin réel"): """
<h4>1. Les quatre questions à poser à chaque demande</h4>
<ol><li><b>Pourquoi ?</b> Que va-t-on financer exactement : stock, machine, chantier, dette ancienne ?</li>
<li><b>Combien ?</b> Sur quelle base : devis, facture pro forma, plan de trésorerie ?</li>
<li><b>Pour combien de temps ?</b> Le temps que le bien produise ou que le cycle se dénoue.</li>
<li><b>Avec quoi rembourse-t-on ?</b> Les ventes du stock, la CAF, le paiement d'un marché, une vente d'actif ?</li></ol>
<h4>2. Classer le besoin</h4>
<ul><li><b>Exploitation</b> : financer le cycle (stocks, clients). Réponse : crédit court terme calé sur le BFR.</li>
<li><b>Investissement</b> : acheter un bien durable. Réponse : moyen ou long terme, crédit-bail.</li>
<li><b>Marché ou contrat</b> : exécuter une commande précise. Réponse : avance sur marché, cautions, préfinancement.</li>
<li><b>Restructuration</b> : regrouper ou étaler des dettes. Réponse : à étudier avec prudence, souvent signe de difficulté.</li></ul>
<h4>3. Exemple</h4>
<p>Un transporteur demande « 80 millions de découvert ». En creusant : il veut acheter deux camions d'occasion (60 M) et payer son carburant en attendant que ses clients paient à 45 jours (20 M). Le bon montage : un crédit-bail ou un crédit moyen terme de 48 M pour les camions (80 % du prix), et une avance sur factures de 15 à 20 M pour le carburant. Deux crédits adaptés valent mieux qu'un découvert qui mélangerait tout.</p>
<h4>4. Le piège</h4>
<p>Financer le besoin exprimé sans le comprendre : le découvert serait vite saturé par les camions, et le client n'aurait plus de quoi payer son carburant.</p>
""",
("adapter", "Calibrer montant, durée et échéancier"): """
<h4>1. Le montant, à partir du besoin chiffré</h4>
<p>Montant = coût du projet − apport du client − autres financements (subvention, crédit fournisseur). Ni plus, sinon l'argent sert à autre chose ; ni moins, sinon le projet reste inachevé.</p>
<h4>2. La durée</h4>
<p>Elle suit la durée de vie du bien et la capacité de remboursement. Un véhicule de livraison : 3 à 4 ans. Une machine industrielle : 5 à 7 ans. Un bâtiment : plus de 7 ans. Allonger la durée baisse l'échéance mais augmente le coût total et le risque.</p>
<h4>3. L'échéancier</h4>
<ul><li><b>Mensuel</b> pour un commerce aux recettes régulières.</li>
<li><b>Trimestriel ou semestriel</b> pour une activité aux encaissements espacés.</li>
<li><b>Saisonnier</b> pour l'agriculture : échéances placées après les récoltes.</li>
<li><b>Différé</b> de quelques mois quand l'investissement met du temps à produire.</li></ul>
<h4>4. Exemple de calibrage</h4>
<p>Une boulangerie veut un four de 36 M. Apport 8 M : crédit de 28 M. Sa CAF est de 14 M par an et elle rembourse déjà 4 M par an. Sur 4 ans à 9 %, l'échéance annuelle tourne autour de 8,7 M : total 12,7 M pour 14 M de CAF, marge trop faible. Sur 5 ans, environ 7,2 M : total 11,2 M, la couverture remonte à 1,25. On retient 5 ans avec un différé de 3 mois le temps d'installer le four.</p>
<h4>5. Le contrôle final</h4>
<p>Vérifie le DSCR avec le calculateur, puis refais-le avec des ventes en baisse de 15 %.</p>
""",
("adapter", "Fixer le prix"): """
<h4>1. Ce que le taux doit payer</h4>
<ul><li><b>Le coût de la ressource</b> : ce que la banque paie pour obtenir l'argent (dépôts, emprunts sur le marché).</li>
<li><b>Le coût du risque</b> : la perte moyenne attendue sur ce type de client.</li>
<li><b>Le coût des fonds propres</b> : la banque doit garder des fonds propres en face de chaque crédit (au moins 11,5 % des risques pondérés, coussin compris), et ses actionnaires attendent une rémunération.</li>
<li><b>Les frais de gestion</b> du dossier.</li></ul>
<h4>2. Le plafond : le taux d'usure</h4>
<p>Le coût total pour le client, exprimé par le TEG (intérêts, frais de dossier, commissions, assurances obligatoires), ne peut pas dépasser le taux d'usure : 14 % pour les banques de l'UMOA depuis le 1er juin 2026. Un crédit au TEG supérieur est usuraire.</p>
<h4>3. La négociation</h4>
<p>Un bon client (flux importants, garanties solides, faible risque) obtient un meilleur prix. Toute concession se fait contre une contrepartie : domiciliation des recettes, salaires payés chez toi, garantie supplémentaire. On ne baisse jamais le prix pour faire passer un dossier risqué.</p>
<h4>4. Exemple</h4>
<p>Ressource à 4,5 %, coût du risque estimé à 1,5 %, coût des fonds propres et gestion à 2 % : le taux plancher est de 8 %. Le client demande 7,5 %. Tu peux accepter 8 % s'il transfère ses encaissements, mais pas descendre sous ton plancher sans accord de ta hiérarchie.</p>
""",
("adapter", "Savoir dire non, et proposer autre chose"): """
<h4>1. Quand dire non</h4>
<ul><li>La capacité de remboursement ne couvre pas les échéances, même en allongeant la durée.</li>
<li>Le dirigeant n'est pas fiable : incidents de paiement répétés, informations fausses, refus de montrer ses comptes.</li>
<li>L'objet n'est pas finançable : spéculation, activité illégale ou contraire à la politique de la banque.</li>
<li>Les documents ne permettent pas de comprendre l'entreprise.</li></ul>
<h4>2. Les alternatives à proposer</h4>
<ul><li>Réduire le montant et augmenter l'apport.</li>
<li>Remplacer un découvert par une avance sur factures, qui se rembourse avec les paiements des clients.</li>
<li>Passer par un crédit-bail plutôt qu'un crédit avec hypothèque.</li>
<li>Faire intervenir un fonds de garantie ou une caution solide.</li>
<li>Commencer par une première opération plus petite et revenir après six mois de relation.</li></ul>
<h4>3. Comment le dire</h4>
<p>Vite, de vive voix, avec la vraie raison et ce qui pourrait changer la décision. Puis une confirmation écrite sobre. Exemple : « Avec le crédit en cours, l'entreprise n'aurait plus de marge en cas de mauvaise saison. Si l'apport passe à 15 M, je peux représenter le dossier. »</p>
<h4>4. Pourquoi c'est un service</h4>
<p>Un crédit trop lourd peut couler une entreprise viable. En refusant bien, tu protèges la banque et souvent le client lui-même.</p>
""",
# ------------------------------------------------------------------ GARANTIES
("garanties", "Panorama des sûretés"): """
<h4>1. À quoi sert une garantie</h4>
<p>Elle ne rembourse pas un crédit : c'est l'activité qui rembourse. La garantie sert à <b>réduire la perte</b> si tout va mal et à <b>engager le dirigeant</b>. Un dossier mauvais ne devient pas bon parce qu'il est bien garanti.</p>
<h4>2. Les familles, expliquées simplement</h4>
<ul><li><b>Sûretés personnelles</b> : une personne s'engage à payer à la place du débiteur. Le cautionnement (si le débiteur ne paie pas) et la garantie autonome (à première demande, sans discussion).</li>
<li><b>Sûretés mobilières</b> : un bien meuble répond de la dette. Gage (véhicules, matériel, stocks), nantissement (créances, compte, parts sociales, fonds de commerce), droit de rétention, privilèges.</li>
<li><b>Sûretés immobilières</b> : l'hypothèque sur un immeuble immatriculé (avec titre foncier).</li></ul>
<h4>3. Le principe de publicité</h4>
<p>La plupart des sûretés doivent être <b>inscrites</b> pour être opposables aux autres créanciers : au RCCM pour les sûretés mobilières, au livre foncier (conservation foncière) pour l'hypothèque. Une sûreté non inscrite ne vaut presque rien face aux autres créanciers.</p>
<h4>4. Choisir la bonne garantie</h4>
<p>On cherche une garantie liée au crédit (le camion financé, le marché préfinancé), facile à évaluer et à vendre. Exemple : pour un crédit de stock de riz, un gage sur stock avec tiers détenteur (un magasin contrôlé) est plus utile qu'une hypothèque sur une villa difficile à vendre.</p>
""",
("garanties", "Le cautionnement et la garantie autonome"): """
<h4>1. Le cautionnement, étape par étape</h4>
<ol><li>Vérifier la <b>capacité</b> de la caution : patrimoine, revenus, autres cautions déjà données.</li>
<li>Faire signer l'acte par la caution et par la banque, avec la <b>mention manuscrite</b> de la somme maximale garantie, en lettres et en chiffres.</li>
<li>Pour une caution mariée, vérifier les règles de son régime matrimonial avant d'engager des biens communs.</li>
<li>Informer la caution chaque semestre de l'état de la dette garantie, comme l'exige l'AUS : un oubli peut faire perdre des intérêts à la banque.</li></ol>
<h4>2. Caution simple ou solidaire</h4>
<p>Dans l'AUS, le cautionnement est réputé <b>solidaire</b> : la banque peut appeler la caution sans devoir d'abord poursuivre le débiteur, sauf si l'acte prévoit autre chose.</p>
<h4>3. La garantie autonome</h4>
<p>Le garant s'engage à payer sur simple demande, sans pouvoir discuter le contrat de base. C'est la forme des garanties bancaires internationales et de beaucoup de cautions de marché. Elle est plus forte qu'un cautionnement, mais doit être rédigée avec précision (montant, durée, documents à présenter).</p>
<h4>4. Exemple et piège</h4>
<p>Le gérant d'une SARL se porte caution personnelle pour 50 M. Son patrimoine est une maison familiale et un salaire de dirigeant. En cas de difficulté de la SARL, ses revenus disparaissent aussi : sa caution vaut surtout comme engagement moral. Ne la compte pas comme une garantie financière forte.</p>
""",
("garanties", "Gages, nantissements et inscription"): """
<h4>1. Le gage, pour les biens meubles corporels</h4>
<p>Véhicules, engins, machines, stocks. Il peut se faire <b>avec dépossession</b> (le bien est remis à la banque ou à un tiers) ou <b>sans dépossession</b> (le client garde le bien, l'inscription au RCCM informe les tiers). Pour un stock, la formule sûre est le magasin tenu par un tiers détenteur qui ne laisse sortir la marchandise qu'avec l'accord de la banque.</p>
<h4>2. Le nantissement, pour les biens incorporels</h4>
<ul><li>Créances : un marché public, des factures. On notifie le débiteur pour qu'il paie la banque.</li>
<li>Compte bancaire ou dépôt à terme : garantie très liquide.</li>
<li>Parts sociales et actions.</li>
<li>Fonds de commerce : clientèle, enseigne, droit au bail, matériel.</li></ul>
<h4>3. L'inscription au RCCM, pas à pas</h4>
<ol><li>Rédiger l'acte de gage ou de nantissement (désignation précise du bien, montant garanti).</li>
<li>Déposer la demande d'inscription au greffe du tribunal de commerce compétent.</li>
<li>Obtenir le bordereau d'inscription et le classer au dossier.</li>
<li>Noter la date de fin de validité de l'inscription et la renouveler avant.</li></ol>
<h4>4. Exemple</h4>
<p>Pour un camion financé 45 M, la banque prend un gage sans dépossession inscrit au RCCM, et exige une assurance tous risques avec délégation à son profit.</p>
""",
("garanties", "L'hypothèque et l'évaluation des garanties"): """
<h4>1. L'hypothèque, étape par étape</h4>
<ol><li>Vérifier que l'immeuble a un <b>titre foncier</b> : sans immatriculation, pas d'hypothèque.</li>
<li>Demander un <b>état foncier</b> récent à la conservation foncière : propriétaire exact, hypothèques déjà inscrites, saisies.</li>
<li>Faire évaluer le bien par un expert indépendant.</li>
<li>Passer l'acte (en général chez le notaire) et l'inscrire au livre foncier.</li>
<li>Exiger une assurance incendie avec la banque comme bénéficiaire.</li></ol>
<h4>2. Valeur d'expertise et valeur retenue</h4>
<p>La banque ne retient pas la valeur d'expertise entière. Elle applique une <b>décote</b> qui tient compte du temps et des frais de vente forcée, de la baisse possible des prix et des créanciers mieux placés. Par exemple, 60 % pour une villa bien située, moins pour un bien difficile à vendre.</p>
<h4>3. Le taux de couverture</h4>
<p>Couverture = valeur retenue des garanties ÷ encours du crédit. Exemple : villa expertisée 150 M, décote 40 %, valeur retenue 90 M ; dépôt à terme nanti 20 M retenu à 100 % ; crédit 120 M : couverture = 110 ÷ 120 ≈ 92 %.</p>
<h4>4. Les pièges</h4>
<p>Titre foncier au nom d'un autre membre de la famille, terrain en litige, bien déjà hypothéqué en premier rang ailleurs, expertise de complaisance.</p>
""",
# ------------------------------------------------------------------ DOSSIER
("dossier", "Les pièces du dossier"): """
<h4>1. Pourquoi chaque pièce compte</h4>
<p>Le dossier doit permettre à quelqu'un qui n'a jamais vu le client (analyste, comité, auditeur, successeur) de comprendre et de décider. Chaque pièce répond à une question.</p>
<h4>2. Les blocs</h4>
<ul><li><b>Qui est le client ?</b> Statuts, extrait RCCM récent, DFE, pièces d'identité des dirigeants et bénéficiaires effectifs, PV de nomination et pouvoirs.</li>
<li><b>Est-il en règle ?</b> Attestation de régularité fiscale, attestation CNPS, consultation de la CIP et du BIC.</li>
<li><b>Que vaut-il ?</b> États financiers des trois derniers exercices avec preuve de dépôt, relevés bancaires de 6 à 12 mois dans toutes les banques, situation intermédiaire si l'exercice est avancé.</li>
<li><b>Que demande-t-il ?</b> Lettre de demande, devis ou factures pro forma, contrats ou marchés, plan de trésorerie ou prévisionnel.</li>
<li><b>Que donne-t-il en garantie ?</b> Titres fonciers, cartes grises, état foncier, expertises.</li>
<li><b>Ce que tu as vu</b> : compte rendu de visite.</li></ul>
<h4>3. Vérifier, pas seulement collecter</h4>
<p>Rapproche les pièces entre elles : même dénomination et adresse sur le RCCM, la DFE et les factures ; signataire de la demande présent sur l'extrait RCCM ; chiffre d'affaires cohérent avec les relevés. Une pièce dont tu doutes se fait confirmer à la source.</p>
<h4>4. Le piège</h4>
<p>Accepter de « régulariser plus tard » une pièce essentielle. Si elle manque, elle devient une condition écrite dans la décision, à lever avant le déblocage.</p>
""",
("dossier", "La note de crédit"): """
<h4>1. Le plan qui fonctionne</h4>
<ol><li><b>Synthèse</b> (une demi-page) : client, demande, avis, conditions.</li>
<li><b>La demande</b> : objet, montant, durée, échéancier, garanties proposées.</li>
<li><b>L'entreprise et le dirigeant</b> : historique, activité, organisation, moralité.</li>
<li><b>Le marché</b> : clients, concurrents, saisonnalité, risques du secteur.</li>
<li><b>L'analyse financière</b> : trois ans de chiffres, retraitements, lecture.</li>
<li><b>La capacité de remboursement</b> : DSCR de base et en scénario dégradé.</li>
<li><b>Les risques et leurs parades</b>.</li>
<li><b>Les garanties</b> et le taux de couverture.</li>
<li><b>La relation</b> : flux, rentabilité, équipement.</li>
<li><b>La recommandation</b> et les conditions.</li></ol>
<h4>2. Les règles d'écriture</h4>
<ul><li>Des phrases courtes, des chiffres précis avec leur source.</li>
<li>Les faiblesses dites clairement, avec la réponse prévue.</li>
<li>Une recommandation nette : favorable, favorable sous conditions, défavorable.</li></ul>
<h4>3. Exemple de synthèse</h4>
<p>« SARL Bon Pain, boulangerie, 9 ans, CA 310 M. Demande : 28 M sur 5 ans pour un four. Apport 8 M. DSCR 1,25, 1,05 en scénario de baisse de 15 % des ventes. Garanties : gage du four, caution du gérant. Avis favorable sous conditions : déblocage direct au fournisseur, domiciliation de 60 % des ventes. »</p>
""",
("dossier", "Comité, délégations et limites"): """
<h4>1. Qui décide quoi</h4>
<p>Chaque banque fixe des <b>délégations</b> : un chef d'agence peut accorder jusqu'à un certain montant, une direction régionale au-delà, puis le comité de crédit, et le conseil d'administration pour les plus gros risques ou les personnes apparentées.</p>
<h4>2. Le circuit d'un dossier</h4>
<ol><li>Le chargé d'affaires monte le dossier et rédige la note.</li>
<li>La filière risques donne un avis indépendant.</li>
<li>Le niveau compétent décide : accord, accord sous conditions, ajournement, refus.</li>
<li>Le back-office enregistre la décision et contrôle la levée des conditions.</li></ol>
<h4>3. Les limites à respecter</h4>
<ul><li><b>Division des risques</b> : une banque ne peut pas avoir plus de 25 % de ses fonds propres de base sur un même client ou groupe lié.</li>
<li><b>Personnes apparentées</b> (dirigeants, gros actionnaires) : plafond global de 20 % des fonds propres effectifs.</li>
<li>Les plafonds internes par secteur et par client.</li></ul>
<h4>4. Ce qui est interdit</h4>
<p>Découper un crédit pour rester sous sa délégation, faire décider un dossier par quelqu'un qui a un intérêt personnel, ou débloquer avant la décision écrite.</p>
""",
("dossier", "Mise en place et décaissement"): """
<h4>1. Entre l'accord et l'argent : la liste de contrôle</h4>
<ol><li>Notification écrite au client des conditions accordées.</li>
<li>Signature du contrat de prêt par les personnes habilitées (vérifier sur l'extrait RCCM et les statuts).</li>
<li>Constitution effective des garanties : actes signés et inscriptions faites.</li>
<li>Assurances souscrites avec la banque bénéficiaire.</li>
<li>Apport du client versé et vérifié.</li>
<li>Levée des conditions particulières (domiciliation, pièces).</li>
<li>Contrôle par le back-office, puis décaissement.</li></ol>
<h4>2. Décaisser intelligemment</h4>
<p>Pour un équipement : virement direct au fournisseur contre facture. Pour des travaux : décaissements par tranches sur constat d'avancement. Pour un crédit de campagne : tirages au fur et à mesure des achats justifiés.</p>
<h4>3. Après le décaissement</h4>
<p>Une visite dans le mois vérifie que le bien est acheté et installé. On remet au client l'échéancier et on lui rappelle de prévenir avant une échéance difficile.</p>
<h4>4. Exemple d'erreur</h4>
<p>Crédit de 30 M versé sur le compte du client « pour aller vite » : il rembourse d'abord d'autres dettes et achète une machine d'occasion à 12 M. La garantie vaut moins que prévu et le projet ne produit pas. Avec un paiement direct au fournisseur, cela n'arrive pas.</p>
""",
# ------------------------------------------------------------------ SUIVI
("suivi", "Les signaux d'alerte"): """
<h4>1. Pourquoi détecter tôt</h4>
<p>Un client qui entre en difficulté est encore sauvable quand les premiers signes apparaissent. Trois mois plus tard, après plusieurs impayés, il ne reste souvent que le contentieux.</p>
<h4>2. Les signaux, classés</h4>
<ul><li><b>Sur le compte</b> : baisse durable des encaissements, découvert bloqué au plafond, dépassements répétés, chèques ou prélèvements rejetés.</li>
<li><b>Sur les échéances</b> : retards de quelques jours qui se répètent, paiements partiels.</li>
<li><b>Sur le comportement</b> : dirigeant difficile à joindre, rendez-vous annulés, documents qui n'arrivent pas, explications qui changent.</li>
<li><b>Sur l'environnement</b> : perte d'un gros client, conflit entre associés, départ d'un cadre clé, saisies d'autres créanciers, rumeurs dans le secteur.</li></ul>
<h4>3. Une méthode simple : compter</h4>
<p>Donne des points à chaque signal (par exemple 3 pour un retard de plus de 5 jours ou un rejet de chèque, 2 pour un dirigeant injoignable, 1 pour un document en retard). À 4 points, tu appelles et tu visites dans la semaine ; à 8, tu alertes ta hiérarchie et tu prépares un plan.</p>
<h4>4. Exemple</h4>
<p>Une entreprise de confection rembourse normalement. En deux mois, ses encaissements baissent de 30 %, un chèque fournisseur est rejeté et la gérante reporte deux rendez-vous : 8 points. La visite révèle la perte d'un contrat. Un report d'échéances et un démarchage de nouveaux clients évitent l'impayé.</p>
""",
("suivi", "La revue annuelle et la réaction rapide"): """
<h4>1. La revue annuelle, rubrique par rubrique</h4>
<ul><li><b>Les nouveaux états financiers</b> : évolution du CA, de l'EBE, de la CAF, de l'endettement.</li>
<li><b>Le fonctionnement du compte</b> : flux confiés, utilisation des lignes, incidents.</li>
<li><b>Les garanties</b> : inscriptions à renouveler, assurances à jour, valeur des biens.</li>
<li><b>Les engagements du client</b> : ratios promis, informations à transmettre.</li>
<li><b>La rentabilité de la relation</b>.</li>
<li><b>La décision</b> : renouveler, réduire, augmenter ou supprimer les lignes.</li></ul>
<h4>2. Dès le premier impayé</h4>
<ol><li>Appel le jour même ou le lendemain, sur un ton courtois.</li>
<li>Rendez-vous rapide pour comprendre la cause : passagère, liée au cycle ou durable.</li>
<li>Solution adaptée : report court, nouvel échéancier, réduction des lignes, garanties supplémentaires.</li>
<li>Traçage écrit de chaque contact et de chaque promesse.</li></ol>
<h4>3. Pourquoi aller vite</h4>
<p>Au-delà de 90 jours d'impayé (180 jours pour une PME), la créance devient douteuse au sens de la BCEAO et la banque doit la provisionner. Chaque jour gagné au début compte.</p>
<h4>4. Exemple</h4>
<p>Un commerçant rate son échéance du 5. Appelé le 6, il explique qu'un gros client l'a payé en retard. Il règle le 12 avec les pénalités prévues. Sans appel, l'impayé se serait installé.</p>
""",
# ------------------------------------------------------------------ PRUDENTIEL
("prudentiel", "Le classement des créances"): """
<h4>1. Les catégories, simplement</h4>
<ul><li><b>Créances saines</b> : remboursées normalement.</li>
<li><b>Créances restructurées</b> : leurs conditions ont été modifiées (durée, taux, échéances) parce que le client avait des difficultés.</li>
<li><b>Créances douteuses ou litigieuses</b> : un risque de non-remboursement total ou partiel est probable.</li></ul>
<h4>2. Quand une créance devient douteuse</h4>
<p>Selon l'Instruction BCEAO n° 026-11-2016, en général après plus de <b>90 jours</b> d'impayé, et <b>180 jours</b> pour les PME/PMI et les entités publiques. Pour un découvert, le délai court à partir du dépassement d'une limite notifiée ou d'un tirage non autorisé. Elle peut aussi être classée douteuse plus tôt, dès qu'un risque probable de non-remboursement apparaît.</p>
<h4>3. La contagion</h4>
<p>Quand une créance d'un client devient douteuse, ses autres créances le deviennent aussi (sauf exceptions prévues, comme l'escompte ou la clientèle de détail).</p>
<h4>4. Exemple</h4>
<p>Une PME a un prêt d'équipement et un découvert. L'échéance du prêt est impayée depuis le 1er mars. Fin août, l'impayé dépasse 180 jours : le prêt passe en douteux, et le découvert suit par contagion.</p>
<h4>5. Le lien avec ton travail</h4>
<p>Chaque créance douteuse coûte des provisions et dégrade ton portefeuille. Le suivi rapproché et la restructuration à temps servent à éviter d'en arriver là.</p>
""",
("prudentiel", "Le provisionnement"): """
<h4>1. Ce qu'est une provision</h4>
<p>Une provision est une perte enregistrée d'avance : la banque réduit la valeur de la créance dans ses comptes parce qu'elle risque de ne pas tout récupérer. Elle pèse directement sur le résultat de la banque.</p>
<h4>2. Les taux minimums de l'Instruction 026-11-2016</h4>
<ul><li><b>Partie non couverte</b> par une garantie éligible : au moins 20 % au passage en douteux, 50 % après trois mois, 100 % après neuf mois.</li>
<li><b>Partie couverte</b> par une garantie éligible ou une hypothèque de premier rang : provision facultative pendant deux ans, puis 50 % la troisième année et 100 % à partir de la quatrième.</li>
<li>Passage en perte au plus tard à la fin du cinquième exercice.</li></ul>
<h4>3. Exemple chiffré</h4>
<p>Créance douteuse de 100 M, dont 40 M couverts par une hypothèque de premier rang. Partie non couverte 60 M : 12 M de provision au départ, 30 M après trois mois, 60 M après neuf mois. Partie couverte : rien d'obligatoire pendant deux ans, puis 20 M la troisième année et 40 M la quatrième.</p>
<h4>4. Ce qu'en retient le chargé d'affaires</h4>
<p>Une bonne garantie retarde et réduit les provisions, mais ne les supprime pas. Et une créance sortie du douteux par un remboursement ou une restructuration saine fait reprendre les provisions : c'est du résultat retrouvé pour la banque.</p>
""",
("prudentiel", "Normes prudentielles et prix"): """
<h4>1. Les grandes normes, expliquées</h4>
<ul><li><b>Solvabilité</b> : la banque doit avoir des fonds propres d'au moins 9 % de ses risques pondérés, plus un coussin de conservation de 2,5 %, soit 11,5 %. Les fonds propres de base durs (CET1) doivent dépasser 5 %, les fonds propres de base (T1) 6 %.</li>
<li><b>Levier</b> : fonds propres de base d'au moins 3 % du total des expositions, sans pondération.</li>
<li><b>Division des risques</b> : pas plus de 25 % des fonds propres de base sur un même client ou groupe.</li>
<li><b>Apparentés</b> : prêts aux dirigeants, actionnaires et leurs proches limités à 20 % des fonds propres effectifs.</li></ul>
<h4>2. La pondération, avec un exemple</h4>
<p>Chaque crédit « consomme » des fonds propres selon son risque. Un crédit à une PME pondéré à 100 % : pour 100 M prêtés, la banque doit garder au moins 11,5 M de fonds propres. Un crédit à la clientèle de détail répondant aux critères est pondéré à 75 % : 8,6 M suffisent.</p>
<h4>3. Le lien avec le prix</h4>
<p>Les fonds propres coûtent cher : les actionnaires attendent une rentabilité. Plus un crédit consomme de fonds propres, plus il doit rapporter. C'est pourquoi un dossier risqué ou mal garanti coûte plus cher au client.</p>
<h4>4. À retenir pour le métier</h4>
<p>Le capital minimum des banques de l'UMOA doit atteindre 20 milliards de FCFA au 1er janvier 2027 : les banques cherchent des crédits rentables par rapport aux fonds propres qu'ils consomment.</p>
""",
# ------------------------------------------------------------------ RECOUVREMENT
("recouvrement", "Le recouvrement amiable"): """
<h4>1. Une échelle de relance</h4>
<ul><li><b>J+1</b> : appel ou message courtois. « Nous n'avons pas reçu votre échéance, tout va bien ? »</li>
<li><b>J+5</b> : second appel, demande d'une date précise de paiement, confirmation écrite.</li>
<li><b>J+10 à J+15</b> : visite, compréhension de la cause, plan de régularisation.</li>
<li><b>J+20 à J+30</b> : lettre de relance formelle qui rappelle les conséquences.</li>
<li><b>Au-delà</b> : mise en demeure, information des cautions, préparation d'une restructuration ou du contentieux.</li></ul>
<h4>2. Comprendre la cause</h4>
<p>Retard ponctuel (un client a payé en retard), difficulté liée au cycle (saison), baisse durable d'activité, mauvaise gestion ou mauvaise foi : chaque cause appelle une réponse différente. On ne traite pas un oubli comme un détournement.</p>
<h4>3. Négocier un plan</h4>
<p>Un plan crédible : un premier versement immédiat, des échéances réalistes, un engagement écrit, parfois une garantie supplémentaire. On garde la trace de chaque promesse et on réagit dès la première promesse non tenue.</p>
<h4>4. Exemple</h4>
<p>Retard de 1,4 M sur une échéance. À J+5, le dirigeant promet de payer le 20. Le 20, rien. À J+15, visite : un marché public n'a pas été payé. On convient de domicilier ce paiement à la banque et d'un versement de 500 000 FCFA tout de suite. Le marché est payé un mois plus tard : la dette est soldée.</p>
""",
("recouvrement", "Les procédures simplifiées et les saisies (AUPSRVE 2023)"): """
<h4>1. Le titre exécutoire, la clé de tout</h4>
<p>Pour saisir les biens d'un débiteur, la banque doit avoir un <b>titre exécutoire</b> : une décision de justice devenue exécutoire, un acte notarié revêtu de la formule exécutoire, ou une ordonnance d'injonction de payer non contestée.</p>
<h4>2. L'injonction de payer, pas à pas</h4>
<ol><li>Requête au président de la juridiction compétente, avec les preuves de la créance (contrat, décompte).</li>
<li>Ordonnance d'injonction de payer si la créance est certaine, liquide et exigible.</li>
<li>Signification au débiteur par commissaire de justice (huissier).</li>
<li>Le débiteur peut faire <b>opposition</b> dans un délai bref, ramené à 10 jours par le texte de 2023.</li>
<li>Sans opposition, l'ordonnance devient exécutoire.</li></ol>
<h4>3. Les saisies</h4>
<ul><li><b>Saisie conservatoire</b> : bloquer des biens avant même d'avoir un titre, avec l'autorisation du juge, pour éviter qu'ils disparaissent.</li>
<li><b>Saisie-attribution de créances</b> : récupérer l'argent que d'autres doivent au débiteur, par exemple ses comptes bancaires.</li>
<li><b>Saisie-vente</b> des biens meubles.</li>
<li><b>Saisie immobilière</b> pour les immeubles.</li></ul>
<p>Le texte de 2023 ajoute notamment la saisie de la monnaie électronique et du fonds de commerce.</p>
<h4>4. Le rôle du chargé d'affaires</h4>
<p>Il prépare un dossier complet pour le service juridique : contrats, actes de garantie et inscriptions, décomptes, historique des relances. Un dossier incomplet ralentit tout.</p>
""",
("recouvrement", "Réaliser les sûretés"): """
<h4>1. Avant toute réalisation</h4>
<p>Vérifie que la sûreté est valable et opposable : acte signé, inscription faite et à jour, assurance en cours. Une inscription périmée peut faire perdre son rang à la banque.</p>
<h4>2. Les étapes selon la sûreté</h4>
<ul><li><b>Caution</b> : mise en demeure du débiteur, information de la caution, puis demande de paiement à la caution. Le cautionnement étant réputé solidaire, inutile d'attendre la fin des poursuites contre le débiteur.</li>
<li><b>Garantie autonome</b> : demande écrite conforme aux termes de la garantie, avec les documents prévus. Le garant paie sans discuter le fond.</li>
<li><b>Gage et nantissement</b> : vente forcée du bien ou attribution judiciaire à la banque, sur estimation ; pour un nantissement de créance, paiement direct par le débiteur notifié.</li>
<li><b>Hypothèque</b> : saisie immobilière, avec un commandement, puis vente aux enchères ; la banque est payée selon son rang.</li></ul>
<h4>3. Les coûts et les délais</h4>
<p>Une réalisation prend des mois, voire des années, et coûte des frais de justice, d'huissier et de vente. C'est pourquoi la banque applique une décote à ses garanties dès l'octroi.</p>
<h4>4. Exemple</h4>
<p>Un camion gagé est saisi. Valeur d'expertise 30 M, vente aux enchères 21 M, frais 2 M : la banque récupère 19 M sur une dette de 28 M. Le reste se poursuit contre la caution du gérant.</p>
""",
("recouvrement", "Les procédures collectives (AUPCAP 2015)"): """
<h4>1. La cessation des paiements</h4>
<p>Une entreprise est en cessation des paiements quand elle ne peut plus faire face à ses dettes exigibles avec ce dont elle dispose (trésorerie et réserves de crédit). C'est le moment qui ouvre les procédures les plus lourdes.</p>
<h4>2. Les procédures, de la plus douce à la plus lourde</h4>
<ul><li><b>Conciliation</b> : confidentielle, avant la cessation des paiements ; un conciliateur aide à trouver un accord avec les principaux créanciers.</li>
<li><b>Règlement préventif</b> : avant la cessation des paiements, la juridiction suspend les poursuites et homologue un concordat (plan de délais ou de remises).</li>
<li><b>Redressement judiciaire</b> : l'entreprise est en cessation des paiements mais peut être sauvée ; un plan est arrêté.</li>
<li><b>Liquidation des biens</b> : l'entreprise ne peut pas être sauvée ; ses biens sont vendus pour payer les créanciers selon leur rang.</li></ul>
<h4>3. Ce que doit faire la banque</h4>
<ol><li>Surveiller les annonces légales et les informations du greffe.</li>
<li><b>Déclarer sa créance</b> au mandataire dans le délai fixé par la décision et par l'Acte uniforme : une créance non déclarée à temps peut être perdue.</li>
<li>Suivre le plan proposé et voter si elle est consultée.</li>
<li>Faire valoir ses sûretés selon les règles de la procédure.</li></ol>
<h4>4. Lecture du chargé d'affaires</h4>
<p>Une conciliation ou un règlement préventif chez un client n'est pas forcément la fin : c'est parfois la meilleure chance d'être remboursé. Coopérer, avec des engagements écrits, vaut souvent mieux qu'une liquidation où la banque récupère peu.</p>
""",
}
