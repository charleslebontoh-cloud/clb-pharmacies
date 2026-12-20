# -*- coding: utf-8 -*-
"""Approfondissements des leçons de CREDERE (version 1.2.0) et dictionnaire.
Pour chaque leçon : x = pour aller plus loin (exemple chiffré, pratique), r = à retenir,
c = question de contrôle (q, options, index de la bonne réponse, explication), s = simulateur intégré.
Les exemples chiffrés sont fictifs."""


def E(x, r, c, s=None):
    return {"x": x, "r": r, "c": {"q": c[0], "o": c[1], "a": c[2], "e": c[3]}, "s": s}

EXT = {
"bases": [
 E("""<p><b>Exemple.</b> La SARL Kanga Distribution ouvre un compte courant. Le chargé d'affaires réunit les statuts, l'extrait RCCM, le procès-verbal qui nomme la gérante, sa pièce d'identité, celle des deux associés qui détiennent chacun 40 % du capital (ce sont les bénéficiaires effectifs), un plan de localisation et la déclaration fiscale d'existence. Il fait signer la convention de compte et les spécimens de signature, puis consulte la Centrale des incidents de paiement avant de remettre un chéquier.</p>
<p>Le compte d'une entreprise n'est pas une formalité : c'est la porte d'entrée de tous les flux, donc de toute l'information sur le client. Un compte ouvert vite et mal identifié peut servir à faire transiter de l'argent d'origine douteuse, et c'est la banque qui en répond.</p>
<p><b>Les procurations</b> : une personne autre que le titulaire peut faire fonctionner le compte si elle a une procuration écrite. Pour une société, vérifie que le signataire a bien le pouvoir, dans les statuts ou par décision des associés.</p>""",
  ["Le compte enregistre au crédit ce qui entre et au débit ce qui sort.", "On identifie l'entreprise, ses représentants et ses bénéficiaires effectifs avant toute opération.", "La convention de compte fixe les règles ; les spécimens de signature protègent contre la fraude.", "19 services bancaires de base sont gratuits dans l'UMOA depuis le 1er octobre 2014."],
  ("Une société a deux associés à 40 % et un à 20 %. Qui identifies-tu comme bénéficiaires effectifs, au minimum ?", ["Personne, seule la société compte", "Les deux associés à 40 %", "Seulement le gérant", "Le commissaire aux comptes"], 1, "Les personnes qui détiennent ou contrôlent l'entreprise de façon significative doivent être identifiées.")),
 E("""<p><b>Lire un chèque comme un guichetier.</b> Prends un chèque de 2 750 000 FCFA tiré sur une banque d'Abidjan, émis à Abidjan le 3 mars au profit de la société Bâtir Plus. Il est présentable jusqu'au 11 mars (8 jours, sans compter le jour d'émission). Présenté le 15, il sera quand même payé si la provision existe, mais le porteur perd certains recours.</p>
<p>Les vérifications du guichet : les six mentions, la concordance des montants, l'absence de rature, la signature conforme au spécimen, l'endossement si le bénéficiaire n'est pas le titulaire du compte, la pièce d'identité du remettant.</p>
<p><b>Chèque certifié et chèque de banque.</b> Le chèque certifié est tiré par le client, et sa banque bloque la provision. Le chèque de banque est émis par la banque elle-même : c'est le moyen de paiement préféré pour les gros achats (véhicule, terrain), car le vendeur n'a pas à craindre l'absence de provision.</p>""",
  ["Six mentions obligatoires, sinon ce n'est pas un chèque.", "Les lettres l'emportent sur les chiffres.", "Le chèque est payable à vue, même postdaté.", "Délais de présentation : 8, 20, 45 ou 70 jours selon le lieu.", "L'opposition n'est admise que pour perte, vol, utilisation frauduleuse ou procédure collective du porteur."],
  ("Un chèque émis le 3 mars à Abidjan, payable à Abidjan, doit être présenté au plus tard :", ["Le 8 mars", "Le 11 mars", "Le 23 mars", "Le 17 avril"], 1, "8 jours, sans compter le jour du point de départ (art. 81 et 112)."), "cheque"),
 E("""<p><b>Déroulé type.</b> Le 10 avril, un chèque de 900 000 FCFA tiré par M. Diallo revient sans provision. La banque rejette le chèque, remet au bénéficiaire une attestation de rejet et adresse à M. Diallo un avertissement : il a 30 jours pour régulariser. Le 25 avril, il dépose 900 000 FCFA bloqués au profit du bénéficiaire : l'incident est régularisé, la banque le signale à la BCEAO.</p>
<p>Si M. Diallo n'avait rien fait, il serait interdit d'émettre des chèques pendant cinq ans dans toutes ses banques, et devrait rendre tous ses chéquiers.</p>
<p><b>Pour le chargé d'affaires</b> : un dirigeant interdit de chéquier est un signal de moralité ou de trésorerie. Avant un crédit, la consultation de la Centrale des incidents de paiement est un réflexe, au même titre que le Bureau d'information sur le crédit.</p>""",
  ["30 jours pour régulariser après l'avertissement.", "Sans régularisation : interdiction d'émettre des chèques pendant 5 ans.", "La BCEAO centralise les incidents (CIP-UEMOA).", "Des chèques rejetés sur un compte annoncent souvent un impayé de crédit."],
  ("Un client régularise un chèque sans provision 20 jours après l'avertissement. Conséquence ?", ["Interdiction de 5 ans", "Pas d'interdiction, l'incident est régularisé", "Fermeture du compte obligatoire", "Amende de la BCEAO automatique"], 1, "La régularisation dans les 30 jours évite l'interdiction.")),
 E("""<p><b>Exemple de bordereau.</b> La pharmacie du Plateau remet 4 chèques : 350 000, 1 200 000, 75 500 et 480 000 FCFA, soit 2 105 500 FCFA. Le guichetier contrôle chaque chèque et le total, tamponne l'endos, remet la souche du bordereau au client. Les trois chèques tirés sur d'autres banques partent en compensation SICA-UEMOA ; celui tiré sur la même banque est traité en interne.</p>
<p>Le compte est crédité, mais le montant n'est vraiment acquis qu'après encaissement. Si le chèque de 1 200 000 revient impayé, la banque contre-passe 1 200 000 FCFA et rend le chèque au client avec le motif du rejet.</p>
<p><b>Le piège du « crédit immédiat »</b> : laisser le client tirer sur des remises non encore encaissées, c'est lui accorder un crédit sans analyse. Si le chèque est rejeté et que le compte ne suffit pas, la banque se retrouve avec un découvert non autorisé.</p>""",
  ["La remise se fait avec un bordereau et l'endossement des chèques.", "Les chèques d'autres banques passent en compensation SICA-UEMOA, réglés à J+1.", "Le crédit est fait sauf bonne fin ; en cas d'impayé, on contre-passe.", "Des remises croisées suivies de rejets peuvent cacher de la cavalerie."],
  ("Bordereau : 350 000 + 1 200 000 + 75 500 + 480 000. Total ?", ["2 050 500", "2 105 500", "2 150 500", "1 905 500"], 1, "350 000 + 1 200 000 + 75 500 + 480 000 = 2 105 500.")),
 E("""<p><b>Quel circuit pour quel virement ?</b></p>
<ul><li>15 millions de FCFA vers un fournisseur client d'une autre banque à Bouaké : SICA-UEMOA, réglé le jour de la compensation.</li>
<li>120 millions vers un fournisseur à Ouagadougou : STAR-UEMOA, le virement est définitif en quelques secondes une fois exécuté.</li>
<li>Paiement d'un fournisseur en Chine : virement international par banques correspondantes, avec les justificatifs de la réglementation des changes.</li></ul>
<p><b>Le RIB</b> identifie le compte du bénéficiaire. Une erreur de RIB peut envoyer les fonds à quelqu'un d'autre : faire confirmer par écrit tout changement de coordonnées bancaires d'un fournisseur, c'est se protéger contre une fraude très répandue (le faux changement de RIB).</p>
<p><b>Domiciliation</b> : quand un client domicilie ses salaires ou ses recettes chez toi, l'argent qui rembourse le crédit passe sous tes yeux. C'est une des conditions les plus utiles d'une offre de crédit.</p>""",
  ["Virement : le donneur d'ordre paie, le bénéficiaire reçoit, sans papier.", "SICA-UEMOA jusqu'à 50 millions, réglé à J ; STAR-UEMOA au-delà, en temps réel.", "Prélèvement : le créancier demande le paiement sur autorisation du débiteur.", "Tout changement de RIB d'un fournisseur se vérifie par un autre canal."],
  ("Un virement de 45 millions de FCFA vers une autre banque de la place passe normalement par :", ["STAR-UEMOA", "SICA-UEMOA", "Un chèque de banque", "La CIP"], 1, "Jusqu'à 50 millions, c'est le système de compensation SICA-UEMOA.")),
 E("""<p><b>Une lettre de change dans la vie réelle.</b> Le grossiste Sotradis livre pour 6 millions de FCFA à la quincaillerie Kouassi, payable à 60 jours. Sotradis tire une lettre de change sur Kouassi, qui l'accepte en la signant. Sotradis peut attendre l'échéance, ou remettre l'effet à l'escompte chez sa banque pour toucher l'argent tout de suite, moins les agios.</p>
<p>À l'échéance, l'effet est présenté à la banque de Kouassi. S'il n'est pas payé, Sotradis (ou la banque qui l'a escompté) fait dresser un protêt, et la banque qui avait escompté reprend le montant sur le compte de Sotradis.</p>
<p><b>Pourquoi c'est important pour le crédit</b> : un portefeuille d'effets acceptés par des clients solides est une excellente base de financement, car il se rembourse tout seul. À l'inverse, des effets impayés en série sur un client de ton client annoncent un problème dans toute la chaîne.</p>""",
  ["Lettre de change : le tireur ordonne au tiré, qui s'engage en acceptant.", "Billet à ordre : le débiteur s'engage lui-même.", "Endossement pour transmettre, aval pour garantir, protêt pour constater l'impayé.", "Les effets acceptés de bons débiteurs sont la base de l'escompte."],
  ("Dans un billet à ordre, celui qui s'engage à payer est :", ["Le tireur", "Le souscripteur", "Le bénéficiaire", "L'avaliste seulement"], 1, "Le souscripteur promet lui-même de payer à l'échéance.")),
],
"metier": [
 E("""<p><b>Une semaine type.</b> Lundi, revue des comptes débiteurs et des impayés du portefeuille. Mardi, deux visites de clients et un rendez-vous de prospection. Mercredi, rédaction d'une note de crédit. Jeudi, comité de crédit. Vendredi, relances, mises en place de crédits accordés, réponses aux demandes de cautions.</p>
<p>Le portefeuille d'un chargé d'affaires PME compte souvent quelques dizaines de relations actives. Il ne peut pas tout suivre de la même façon : il classe ses clients selon leur poids (encours, flux) et leur risque, et passe plus de temps sur ceux qui pèsent ou qui inquiètent.</p>
<p><b>Les objectifs commerciaux</b> (encours, dépôts, PNB, nombre de comptes ouverts) ne doivent jamais faire oublier l'objectif risque. Un chargé d'affaires qui atteint ses chiffres en accordant des crédits fragiles prépare les impayés de l'année suivante.</p>""",
  ["Cinq missions : conquérir, connaître, financer, suivre, recouvrer.", "On se juge sur la croissance, la rentabilité et la qualité du risque.", "Un portefeuille se pilote par poids et par risque.", "Les objectifs commerciaux ne justifient jamais un crédit fragile."],
  ("Quel indicateur peut effacer à lui seul les bons résultats commerciaux d'un portefeuille ?", ["Le nombre de comptes ouverts", "La qualité des risques (impayés, créances en souffrance)", "Le nombre de visites", "Les dépôts"], 1, "Une perte sur un gros dossier efface la marge de nombreux crédits sains.")),
 E("""<p><b>Grille d'entretien</b> à garder en tête lors du premier rendez-vous :</p>
<ol><li>Histoire : quand, par qui, pourquoi l'entreprise a été créée.</li><li>Activité : produits, prix, saisonnalité, part des trois premiers clients dans le chiffre d'affaires.</li>
<li>Fournisseurs : qui, conditions de paiement, dépendance.</li><li>Organisation : effectif, encadrement, comptabilité interne ou externe.</li>
<li>Banques : avec qui l'entreprise travaille, encours, incidents.</li><li>Projet : ce qui est demandé et pourquoi maintenant.</li></ol>
<p><b>Un client qui dépend à 70 % d'un seul donneur d'ordre</b> n'a pas le même risque qu'un client qui a cinquante clients. Note-le, et demande-toi ce qui se passe si ce donneur d'ordre part ou paie avec six mois de retard.</p>""",
  ["On prête à des gens qui font tourner une entreprise, pas à des chiffres.", "Trois sources : entretien, visite, documents.", "Les 5 C : moralité, capacité, capital, garanties, conditions.", "La connaissance client est aussi une obligation de vigilance LCB-FT."],
  ("Un client réalise 70 % de son chiffre d'affaires avec un seul donneur d'ordre. C'est surtout un risque de :", ["Change", "Concentration et dépendance", "Taux", "Liquidité de la banque"], 1, "La perte ou le retard de ce donneur d'ordre mettrait l'entreprise en difficulté.")),
 E("""<p><b>Calcul simple de la rentabilité d'une relation</b> (chiffres fictifs, sur un an) :</p>
<ul><li>Crédit moyen terme de 100 M à 9 % : intérêts 9 M. Coût de la ressource, disons 4 % : 4 M. Marge d'intérêt : 5 M.</li>
<li>Commissions (tenue de compte, mouvement, cautions) : 2 M.</li><li>PNB de la relation : 7 M.</li>
<li>Coût du risque attendu, par exemple 1 % de l'encours : 1 M.</li></ul>
<p>Le compte paraît rentable. Mais si ce crédit fait défaut et qu'on perd 40 M, il faudra des années de PNB de ce type pour l'effacer.</p>
<p><b>Le TEG</b> se calcule sur l'ensemble des frais : un taux nominal de 12,5 % plus des frais de dossier élevés peut dépasser le taux de l'usure de 14 %. Le calculateur TEG de l'appli permet de le vérifier.</p>""",
  ["PNB = marge d'intérêt + commissions.", "Le revenu doit couvrir le coût du risque et le coût des fonds propres.", "TEG = intérêts + frais + commissions + assurances liés à l'octroi.", "Taux de l'usure : 14 % pour les banques depuis le 1er juin 2026."],
  ("Intérêts 9 M, coût de la ressource 4 M, commissions 2 M. PNB de la relation ?", ["5 M", "7 M", "11 M", "15 M"], 1, "Marge d'intérêt 5 M + commissions 2 M = 7 M.")),
],
"etats": [
 E("""<p><b>Comment demander les états financiers.</b> Demande la liasse complète telle qu'elle a été déposée (avec le cachet ou l'accusé de dépôt), pas une version imprimée par le comptable pour la banque. Demande aussi les notes annexes : c'est là que figurent le détail des emprunts, les engagements donnés (cautions, avals), le crédit-bail, l'ancienneté des créances clients.</p>
<p>Si la clôture date de plus de six mois, demande une <b>situation intermédiaire</b> : l'entreprise a pu beaucoup changer depuis.</p>
<p>Pour une entreprise sous le système minimal de trésorerie, les informations sont plus pauvres. L'analyse s'appuie alors davantage sur les relevés bancaires, les factures et la visite.</p>""",
  ["AUDCIF du 26 janvier 2017, SYSCOHADA révisé depuis l'exercice 2018.", "Système normal pour la plupart des entreprises, système minimal de trésorerie pour les très petites.", "États : bilan, compte de résultat, TFT, notes annexes.", "Exige la liasse déposée, pas un document fait pour la banque."],
  ("La clôture date de 9 mois. Que demandes-tu en plus de la liasse ?", ["Rien", "Une situation intermédiaire récente", "Les statuts", "Un nouveau RCCM"], 1, "L'activité a pu changer depuis la clôture.")),
 E("""<p><b>Lire un bilan en trois questions.</b></p>
<ol><li>Comment sont financées les immobilisations ? Compare l'actif immobilisé aux ressources stables.</li>
<li>Combien d'argent dort dans le cycle ? Regarde stocks et créances clients face aux fournisseurs.</li>
<li>Comment finit la trésorerie ? Compare trésorerie-actif et trésorerie-passif.</li></ol>
<p>Exemple fictif : actif immobilisé 840, ressources stables 960 → le fonds de roulement est de 120. Stocks + créances 620 face à un passif circulant de 350 → le BFR est de 270. La trésorerie nette est donc de −150 : l'entreprise vit sur ses découverts.</p>
<p>Le simulateur de la leçon « FR, BFR, TN » te permet de faire bouger ces masses et de voir l'effet immédiat.</p>""",
  ["Actif : immobilisé, circulant, trésorerie-actif.", "Passif : capitaux propres, dettes financières (ressources stables), passif circulant, trésorerie-passif.", "FR − BFR = TN.", "Le bilan SYSCOHADA est déjà proche d'un bilan fonctionnel."],
  ("Ressources stables 960, actif immobilisé 840, BFR 270. La trésorerie nette est :", ["+390", "+120", "−150", "−270"], 2, "FR = 120 ; TN = 120 − 270 = −150.")),
 E("""<p><b>Calcul pas à pas</b> (fictif, en millions) : ventes de produits 1 800, produits accessoires 20, production stockée 10. Achats consommés 880, autres achats 120, transports 40, services extérieurs 110, impôts et taxes 30, autres charges 10.</p>
<ul><li>Chiffre d'affaires : 1 800 + 20 = 1 820.</li><li>Valeur ajoutée : (1 820 + 10) − 1 190 = 640.</li>
<li>Charges de personnel 340 → EBE = 300, soit 16,5 % du chiffre d'affaires.</li>
<li>Dotations 130, reprises 10 → résultat d'exploitation 180.</li></ul>
<p><b>Ce que regarde le banquier</b> : l'évolution du taux d'EBE sur trois ans. Un chiffre d'affaires qui monte avec un taux d'EBE qui baisse signifie que l'entreprise vend plus mais gagne moins sur chaque vente : hausse des coûts, guerre des prix, ou mauvaise maîtrise des charges.</p>""",
  ["XA marge, XB CA, XC VA, XD EBE, XE RE, XF RF, XG RAO, XH HAO, XI RN.", "Dans le SYSCOHADA, impôts et taxes sont déduits avant la valeur ajoutée.", "L'EBE mesure la performance du métier.", "Regarde le taux d'EBE sur trois ans, pas seulement le montant."],
  ("CA en hausse de 20 %, taux d'EBE qui passe de 15 % à 9 %. Interprétation ?", ["Tout va bien", "L'entreprise vend plus mais gagne moins sur chaque vente", "Erreur comptable", "Hausse des amortissements"], 1, "La rentabilité opérationnelle se dégrade : il faut en trouver la cause.")),
 E("""<p><b>Les deux calculs donnent le même résultat.</b> Exemple : résultat net 60, dotations 130, reprises 10 → CAF additive = 180. En partant de l'EBE : 300 + revenus financiers 5 − frais financiers 70 + produits HAO 15 − charges HAO 25 − impôt 45 = 180.</p>
<p><b>CAF et cash ne sont pas la même chose.</b> La CAF est une trésorerie potentielle. Si, la même année, les stocks et les créances augmentent de 100, la trésorerie réellement dégagée par l'exploitation n'est plus que de 80. C'est exactement ce que montre le TFT.</p>
<p>Dans la note de crédit, écris toujours la CAF et sa couverture des échéances, puis vérifie dans le TFT que l'entreprise transforme bien cette CAF en trésorerie.</p>""",
  ["CAF = résultat net + dotations − reprises (méthode additive simplifiée).", "La CAF est la source du remboursement.", "TFT : flux opérationnels, d'investissement, de financement.", "Une hausse du BFR consomme la CAF."],
  ("CAF 180, hausse du BFR 100. Flux de trésorerie opérationnel approximatif ?", ["280", "180", "80", "−100"], 2, "180 − 100 = 80.")),
],
"depouil": [
 E("""<p><b>Le contrôle croisé avec la banque</b> en pratique : additionne les mouvements créditeurs de tous les relevés de l'année, retire les opérations qui ne sont pas des ventes (crédits reçus, virements entre comptes, apports des associés). Compare au chiffre d'affaires TTC. Un écart de quelques pourcents est normal (ventes en espèces, décalages) ; un écart de moitié ne l'est pas.</p>
<p><b>Continuité</b> : si les capitaux propres de début d'exercice ne correspondent pas à ceux de fin d'exercice précédent, demande l'explication : réévaluation, correction d'erreur, ou deux jeux de comptes.</p>""",
  ["Équilibre, concordance du résultat, continuité N−1.", "Variation des capitaux propres expliquée.", "Chiffre d'affaires comparé aux mouvements créditeurs de toutes les banques.", "Liasse signée et déposée."],
  ("Pour comparer les mouvements créditeurs au CA, que retires-tu ?", ["Les ventes", "Les crédits reçus, virements internes et apports", "Les salaires", "Rien"], 1, "On ne garde que ce qui correspond à des encaissements de ventes.")),
 E("""<p><b>Exemple de retraitement.</b> Capitaux propres 200 ; comptes courants d'associés 80, bloqués par une convention jusqu'au remboursement du crédit ; frais d'établissement immobilisés 15 ; créance de 25 sur un client en liquidation, non provisionnée.</p>
<ul><li>Quasi-fonds propres : 200 + 80 = 280.</li><li>Non-valeurs à déduire : 15 + 25 = 40.</li><li>Fonds propres retraités : 240.</li></ul>
<p>L'autonomie financière et l'endettement se recalculent sur cette base. Écris le détail dans la note : le comité doit voir comment tu passes de 200 à 240.</p>""",
  ["Comptes courants bloqués : rapprochés des fonds propres.", "Crédit-bail : dette économique à prendre en compte.", "Effets escomptés non échus : à réintégrer.", "Non-valeurs : à retrancher.", "Raisonner sur les activités ordinaires."],
  ("Capitaux propres 200, comptes courants bloqués 80, non-valeurs 40. Fonds propres retraités ?", ["200", "240", "280", "320"], 1, "200 + 80 − 40 = 240.")),
 E("""<p><b>Trois signaux qui doivent te faire creuser :</b></p>
<ul><li>Un résultat qui reste positif alors que la trésorerie se dégrade chaque année : les stocks ou les créances gonflent peut-être artificiellement.</li>
<li>Un délai clients qui dépasse largement les conditions annoncées par le dirigeant.</li>
<li>Des « autres créances » ou « autres dettes » qui grossissent sans explication : prêts au dirigeant, avances de proches.</li></ul>
<p>La bonne réaction n'est pas de soupçonner tout le monde, mais de poser la question et de demander le justificatif. Un dirigeant sérieux a les réponses.</p>""",
  ["CA gonflé, stocks surévalués, créances non provisionnées.", "Confusion entre patrimoine du dirigeant et de l'entreprise.", "Dettes cachées : interroger le BIC et toutes les banques.", "Homme clé : assurance et caution."],
  ("Résultat positif chaque année mais trésorerie qui se dégrade : que vérifies-tu d'abord ?", ["Le capital social", "L'évolution des stocks et des créances clients", "Le taux d'usure", "Le nombre de salariés"], 1, "Le cash peut être absorbé par des stocks ou des créances qui gonflent.")),
],
"analyse": [
 E("""<p><b>Les quatre situations possibles</b> :</p>
<ul><li>FR positif, BFR inférieur au FR : trésorerie positive, situation confortable.</li>
<li>FR positif, BFR supérieur au FR : trésorerie négative, financée par des crédits court terme. C'est fréquent ; vérifie que ces crédits sont adaptés (escompte, campagne) et non un découvert figé.</li>
<li>FR négatif, BFR négatif : typique de la grande distribution qui encaisse comptant et paie à 60 jours. Pas forcément grave.</li>
<li>FR négatif, BFR positif : déséquilibre grave, l'entreprise finance du long avec du court.</li></ul>
<p>Utilise le simulateur ci-dessous : augmente l'actif immobilisé sans toucher aux ressources stables, et regarde la trésorerie basculer.</p>""",
  ["FR = ressources stables − actif immobilisé.", "BFR = actif circulant − passif circulant.", "TN = FR − BFR.", "Règle d'or : emplois stables financés par ressources stables."],
  ("Une entreprise achète un camion avec son découvert. Effet immédiat ?", ["Le FR augmente", "Le FR baisse et la trésorerie nette se dégrade", "Le BFR baisse", "Aucun effet"], 1, "L'actif immobilisé augmente sans ressource stable : le FR et la TN baissent."), "frbfr"),
 E("""<p><b>Exemple</b> : capitaux propres 560, total bilan 1 490 → autonomie 37,6 %. Dettes financières 380 → gearing 0,68. Avec la trésorerie-passif (180) et la trésorerie-actif (30), l'endettement net est de 530, soit 0,95 fois les capitaux propres.</p>
<p>Le gearing simple peut tromper : une entreprise sans emprunt à moyen terme mais avec un énorme découvert figé paraît peu endettée. Regarde toujours l'endettement net.</p>""",
  ["Autonomie financière = capitaux propres / total bilan.", "Gearing = dettes financières / capitaux propres.", "Endettement net : inclut la trésorerie-passif.", "Comparer au secteur et à l'historique."],
  ("Pourquoi regarder l'endettement net plutôt que le seul gearing ?", ["Parce qu'il est plus faible", "Parce qu'un découvert figé est une dette que le gearing simple ignore", "Parce que la BCEAO l'impose", "Pour l'impôt"], 1, "Le découvert permanent est un endettement réel.")),
 E("""<p><b>Exemple</b> : chiffre d'affaires HT 1 200 M, créances clients 236 M. Délai clients sur base TTC (18 %) : 236 / (1 200 × 1,18) × 360 = 60 jours. Sur base HT, on trouverait 71 jours : l'écart vient de la TVA.</p>
<p><b>L'effet ciseau</b> : si le délai clients passe de 60 à 90 jours sur 1 200 M de ventes TTC 1 416 M, le BFR augmente d'environ 118 M (30 jours de ventes TTC). C'est l'ordre de grandeur du découvert supplémentaire que le client va te demander.</p>""",
  ["Délai clients = créances / CA TTC × 360.", "Délai fournisseurs = dettes fournisseurs / achats TTC × 360.", "Rotation des stocks en jours.", "Clients qui ralentissent + fournisseurs qui accélèrent = BFR qui explose."],
  ("CA TTC 1 416 M. Le délai clients s'allonge de 30 jours. Hausse du BFR approximative ?", ["30 M", "118 M", "236 M", "425 M"], 1, "1 416 × 30 / 360 ≈ 118 M.")),
 E("""<p><b>Exemple de capacité</b> : CAF 180 M. Échéances actuelles 95 M par an. Nouveau crédit demandé : 300 M sur 5 ans à 9 %, soit environ 75 M d'échéances annuelles. Total : 170 M. Couverture : 180 / 170 = 1,06. Trop juste : une baisse de 10 % de la CAF suffit à faire un impayé.</p>
<p>Solutions : allonger la durée si le bien le permet, demander plus d'apport, réduire le montant, différer les premières échéances jusqu'à ce que l'investissement produise, ou exiger la preuve d'un gain d'EBE.</p>
<p>Le simulateur ci-dessous calcule la couverture et teste la baisse de la CAF.</p>""",
  ["Dettes financières / CAF : repère de 3 à 4 ans au plus.", "Couverture des échéances (DSCR) : viser au moins 1,2 à 1,5.", "Frais financiers / EBE : au-delà de 30 %, alerte.", "Toujours un scénario dégradé."],
  ("CAF 180, échéances totales après le nouveau crédit 170. Ton avis ?", ["Confortable", "Trop juste : couverture d'environ 1,06", "Impossible à calculer", "Excellent"], 1, "Un petit choc suffit à rendre l'échéance impossible."), "dscr"),
],
"types": [
 E("""<p><b>Calibrer un découvert</b> : prends le BFR normatif (par exemple 60 jours de chiffre d'affaires), retire la part couverte par le fonds de roulement, puis regarde les pointes saisonnières. Le découvert couvre les décalages, pas un trou permanent.</p>
<p><b>Suivre un découvert</b> : un découvert sain monte et descend. Regarde le nombre de jours créditeurs dans le mois et le solde moyen. Un compte qui n'a pas été créditeur depuis trois mois finance autre chose que le cycle.</p>
<p><b>Crédit de campagne</b> : il se met en place par tranches, au rythme des achats, et chaque vente rembourse une partie. Le dernier remboursement intervient à la fin de la campagne : un reliquat qui traîne est un signal d'alerte.</p>""",
  ["Facilité de caisse : quelques jours par mois.", "Découvert : quelques semaines ou mois, il doit respirer.", "Crédit de campagne : besoin saisonnier, remboursé par la vente.", "Toujours savoir avec quel argent on sera remboursé."],
  ("Un compte n'a pas été créditeur depuis trois mois. Le découvert finance probablement :", ["Le cycle normal", "Un besoin structurel ou un investissement", "Une remise de chèque", "Rien"], 1, "Un découvert figé est un crédit long déguisé.")),
 E("""<p><b>Avance sur marché, exemple</b> : marché public de 400 M, décompte n°3 de 90 M visé par l'administration. La banque avance 75 % du décompte, soit 67,5 M. Le marché est nanti et le paiement domicilié chez elle : quand le Trésor paie, la banque se rembourse et verse le solde au client.</p>
<p><b>Escompte, exemple</b> : effet de 10 M à 60 jours, taux 10 %. Agios d'intérêt ≈ 10 × 10 % × 60 / 360 = 0,167 M, plus les commissions. Le client reçoit environ 9,8 M aujourd'hui.</p>""",
  ["Escompte : avance sur effets, sauf bonne fin.", "Avance sur marché : nantissement + domiciliation des paiements.", "Analyser la solidité du débiteur autant que celle du client.", "Vérifier la réalité des créances."],
  ("Décompte visé de 90 M, quotité 75 %. Montant avancé ?", ["60 M", "67,5 M", "75 M", "90 M"], 1, "90 × 75 % = 67,5 M.")),
 E("""<p><b>Le cycle d'un marché vu par les cautions</b> : appel d'offres (caution de soumission) → attribution et avance de démarrage (caution de restitution d'avance) → exécution (caution de bonne exécution) → décomptes avec retenue (caution de retenue de garantie) → réception définitive et mainlevée.</p>
<p><b>Ne pas oublier la mainlevée</b> : une caution reste un engagement tant que le bénéficiaire n'a pas rendu l'original ou donné mainlevée. Des cautions anciennes jamais levées consomment des limites et des fonds propres inutilement.</p>
<p>Une caution se facture par une commission, souvent trimestrielle, proportionnelle au montant et à la durée.</p>""",
  ["Les cautions sont de vrais risques de crédit.", "Soumission, restitution d'avance, bonne exécution, retenue de garantie.", "Garantie à première demande : paiement sur demande conforme.", "Suivre la mainlevée des cautions."],
  ("Quelle caution intervient en premier dans un appel d'offres ?", ["Bonne exécution", "Soumission", "Retenue de garantie", "Restitution d'avance"], 1, "La caution de soumission accompagne l'offre.")),
 E("""<p><b>Crédit moyen terme ou crédit-bail ?</b> Pour un camion de 60 M avec un apport de 6 M :</p>
<ul><li>Crédit moyen terme : la banque prête 54 M, le client devient propriétaire tout de suite, la banque prend un gage sur le camion.</li>
<li>Crédit-bail : le bailleur achète le camion et le loue, le client verse un premier loyer majoré puis des loyers, et lève l'option d'achat à la fin.</li></ul>
<p>Le crédit-bail sécurise mieux la banque (elle reste propriétaire) et demande souvent moins d'apport ; le crédit classique est souvent moins cher et plus simple. Le bon choix dépend du bien, de l'apport et de la solidité du client.</p>
<p>Utilise le tableau d'amortissement pour comparer les échéances avec ou sans différé.</p>""",
  ["Durée du crédit ≤ durée de vie du bien.", "Apport du client, souvent 20 à 30 %.", "Différé pour la période où l'investissement ne produit pas.", "Décaissement sur factures, au fournisseur."],
  ("Pourquoi le crédit-bail protège-t-il mieux la banque qu'un crédit classique avec gage ?", ["Il est plus cher", "Le bailleur reste propriétaire du bien jusqu'à la levée de l'option", "Il est plus court", "Il n'a pas d'échéances"], 1, "En cas de défaut, il récupère son propre bien.")),
],
"adapter": [
 E("""<p><b>Cas</b> : un commerçant demande 50 M de découvert « pour la trésorerie ». En creusant, tu découvres qu'il a acheté un entrepôt de 45 M l'an dernier en puisant dans sa trésorerie. Son vrai besoin : un crédit immobilier de 45 M sur 7 à 10 ans pour reconstituer son fonds de roulement, et un découvert raisonnable pour le cycle.</p>
<p>Si tu lui avais accordé le découvert, il serait resté au plafond pendant des années, et tu aurais eu un crédit long sans garantie ni échéancier.</p>""",
  ["Exploitation, investissement, restructuration ou opération ponctuelle.", "Pourquoi, combien, combien de temps, avec quoi on rembourse.", "Le produit doit correspondre à la nature du besoin.", "Un financement mal adapté fabrique des impayés."],
  ("Un découvert demandé pour combler un achat d'immobilier passé doit plutôt devenir :", ["Un découvert plus gros", "Un crédit à moyen ou long terme amortissable", "Un crédit de campagne", "Une caution"], 1, "On finance un emploi long par une ressource longue.")),
 E("""<p><b>Comparer deux modes</b> pour 36 M sur 4 ans à 9 % :</p>
<ul><li>Annuités constantes : environ 0,896 M par mois, du premier au dernier mois.</li>
<li>Amortissement constant : 0,75 M de capital par mois plus les intérêts, soit 1,02 M le premier mois, puis une charge qui baisse chaque mois.</li></ul>
<p>Le simulateur ci-dessous fait varier le montant, le taux et la durée et montre l'échéance et le coût total des intérêts.</p>""",
  ["Montant = besoin justifié − apport.", "Durée liée au bien et à la capacité.", "Différé partiel ou total pendant la mise en route.", "Échéancier calé sur les rentrées du client."],
  ("36 M sur 48 mois, amortissement constant : capital remboursé chaque mois ?", ["0,5 M", "0,75 M", "0,896 M", "1,02 M"], 1, "36 / 48 = 0,75 M."), "amort"),
 E("""<p><b>Construire un prix</b> (exemple pédagogique) : coût de la ressource 4 %, coût du risque 1,5 %, frais de gestion 1 %, rémunération des fonds propres 1,5 % → taux minimum d'environ 8 %. À cela s'ajoutent les commissions.</p>
<p>Ensuite, vérifie le TEG : avec 2 % de frais de dossier sur un crédit de 2 ans, le TEG monte nettement au-dessus du taux nominal. À 14 % de plafond, un nominal de 12,5 % avec des frais élevés peut devenir usuraire. Teste-le dans le calculateur TEG.</p>""",
  ["Prix = ressource + risque + fonds propres + gestion + marge.", "La relation globale compte (flux, dépôts, commissions).", "Le TEG ne dépasse jamais le taux de l'usure (14 % pour les banques).", "Frais et assurances obligatoires entrent dans le TEG."],
  ("Nominal 12,5 %, frais élevés sur un crédit court. Que vérifies-tu ?", ["Rien", "Que le TEG reste sous le taux de l'usure", "Le taux directeur", "Le capital de la banque"], 1, "Les frais peuvent pousser le TEG au-dessus de 14 %.")),
 E("""<p><b>Refuser avec une proposition</b> : « En l'état, je ne peux pas présenter 300 M sur 5 ans : la couverture des échéances serait de 1,06. Je peux défendre 200 M sur 6 ans avec un apport de 30 % et le nantissement du matériel, ou attendre vos comptes de l'exercice en cours si la nouvelle ligne de production confirme son gain d'EBE. »</p>
<p>Le client repart avec une solution, la relation est préservée, et la banque ne prend pas un risque qu'elle ne peut pas porter.</p>""",
  ["Un refus bien argumenté rend service au client.", "Proposer une alternative : montant, apport, produit, garanties, calendrier.", "La garantie limite la perte, elle ne rembourse pas.", "Le remboursement vient de l'activité."],
  ("Quelle alternative est la plus cohérente face à une couverture trop juste ?", ["Augmenter le montant", "Réduire le montant ou allonger la durée avec plus d'apport", "Supprimer les garanties", "Accorder sans conditions"], 1, "On ramène l'échéance à ce que la CAF peut porter.")),
],
"dossier": [
 E("""<p><b>Astuce de terrain</b> : remets au client une liste unique et datée des pièces, et relance une seule fois avec la liste de ce qui manque. Rien ne fait plus perdre de temps qu'un dossier qui arrive pièce par pièce pendant deux mois.</p>
<p>La check-list de la section « Monter un dossier » te permet de suivre les pièces reçues sur un dossier d'entraînement.</p>""",
  ["Pièces juridiques, financières, projet, fiscales et sociales, garanties.", "Relevés de toutes les banques.", "Consultation BIC et CIP.", "Une pièce manquante = réserve écrite dans la décision."],
  ("Pourquoi demander l'attestation CNPS ?", ["Pour le KYC", "Pour vérifier que l'entreprise n'a pas d'arriérés sociaux importants", "Pour calculer la TVA", "Pour la CIP"], 1, "Des arriérés sociaux sont des dettes privilégiées et un signal d'alerte.")),
 E("""<p><b>Une bonne synthèse tient en cinq lignes</b> :</p>
<p>« Socival SA, fabricant de boissons depuis 2012, client depuis 2016 (flux confiés 80 %). Demande : 300 M sur 5 ans pour une ligne d'embouteillage. EBE 2025 de 300 M (16,5 % du CA), dettes financières 2,1 années de CAF, couverture projetée des échéances de 1,4 avec le gain d'EBE attendu. Garanties : nantissement du matériel et hypothèque de premier rang sur l'usine. Avis favorable sous conditions : apport de 25 %, domiciliation des ventes, covenant de dettes financières sur CAF inférieur à 3,5. »</p>
<p>Le modèle de note à copier est dans la section « Monter un dossier ».</p>""",
  ["La synthèse d'abord : demande, avis, conditions.", "Chaque chiffre relié à une conclusion.", "Risques et atténuants explicites.", "Conditions suspensives, de fonctionnement et covenants précis."],
  ("Quelle phrase est la plus utile dans une note ?", ["« La situation financière est correcte »", "« La CAF de 180 M couvre 1,4 fois les échéances projetées »", "« Le client est sérieux »", "« Garanties d'usage »"], 1, "Un chiffre précis et sa conclusion.")),
 E("""<p><b>Préparer le comité</b> : liste les trois questions les plus probables et prépare la réponse chiffrée. Par exemple : « Que se passe-t-il si le principal client paie avec six mois de retard ? », « Pourquoi ne pas financer en crédit-bail ? », « L'hypothèque est-elle déjà inscrite au profit d'une autre banque ? ».</p>
<p>Vérifie aussi les limites : un client et les sociétés qui lui sont liées forment un groupe dont l'exposition totale ne doit pas dépasser la norme de division des risques (25 % des fonds propres de base de la banque) ni les limites internes.</p>""",
  ["Délégations : la décision remonte selon le montant et le risque.", "La filière risques donne un avis indépendant.", "Division des risques : 25 % des fonds propres de base par contrepartie ou groupe.", "Prêts aux personnes liées : 20 % des fonds propres effectifs."],
  ("Deux sociétés ont le même actionnaire majoritaire. Pour la division des risques, on les considère :", ["Séparément", "Comme un groupe de clients liés", "Comme une seule si elles ont la même adresse", "Peu importe"], 1, "L'exposition s'apprécie sur l'ensemble du groupe.")),
 E("""<p><b>Avant le décaissement, la liste de contrôle</b> : convention signée par une personne habilitée ; apport versé et vérifié ; garanties signées, enregistrées et inscrites ; assurances souscrites avec la banque bénéficiaire ; conditions suspensives levées et tracées ; facture du fournisseur conforme au projet.</p>
<p>Une seule case non cochée peut transformer un bon dossier en litige perdu le jour où il faut réaliser la garantie.</p>""",
  ["Notifier, lever les conditions, signer, inscrire, décaisser.", "Une garantie non inscrite n'est pas opposable aux tiers.", "Décaissement sur justificatifs, au fournisseur.", "Paramétrer les alertes de suivi."],
  ("L'hypothèque est signée chez le notaire mais pas encore inscrite. Peux-tu décaisser ?", ["Oui", "Non, sauf décision expresse : elle n'est opposable qu'après inscription", "Oui si le client insiste", "Oui pour moitié"], 1, "Art. 206 AUS : opposable aux tiers à partir de l'inscription.")),
],
"garanties": [
 E("""<p><b>Choisir la garantie selon le crédit</b> :</p>
<ul><li>Crédit d'équipement : gage du matériel financé, ou crédit-bail.</li><li>Avance sur marché : nantissement du marché.</li>
<li>Crédit de campagne : gage des stocks sous tierce détention.</li><li>Crédit immobilier : hypothèque de premier rang.</li>
<li>Toutes situations : caution du dirigeant, pour l'impliquer.</li></ul>
<p>Une garantie qui n'a rien à voir avec l'opération (par exemple l'hypothèque de la maison familiale pour un découvert de trésorerie) est souvent difficile à réaliser et socialement lourde.</p>""",
  ["Sûretés personnelles : cautionnement, garantie autonome.", "Sûretés mobilières : rétention, propriété-garantie, gage, nantissement, privilèges.", "Hypothèque sur les immeubles.", "Agent des sûretés pour les crédits à plusieurs banques."],
  ("Garantie la plus naturelle pour une avance sur marché public :", ["Hypothèque", "Nantissement du marché", "Gage de véhicule", "Aucune"], 1, "La créance sur le marché est l'actif qui rembourse.")),
 E("""<p><b>Rédiger correctement une caution</b> : la caution écrit de sa main la somme maximale garantie en lettres et en chiffres, par exemple « cinquante millions (50 000 000) de francs CFA », et signe. L'acte est aussi signé par le créancier.</p>
<p><b>Suivi</b> : envoie chaque semestre à la caution l'état des dettes du débiteur, dans le mois qui suit la fin du semestre. Oublier, c'est perdre les intérêts contractuels de la période contre la caution.</p>""",
  ["Mention manuscrite en lettres et en chiffres (art. 14).", "Cautionnement réputé solidaire (art. 20).", "Information de la caution : après mise en demeure et chaque semestre (art. 24 et 25).", "Garantie autonome : pas pour les personnes physiques (art. 40)."],
  ("La caution a écrit « trente millions » en lettres et « 50 000 000 » en chiffres. Combien garantit-elle ?", ["50 millions", "30 millions", "Rien", "40 millions"], 1, "En cas de différence, la somme en lettres prévaut.")),
 E("""<p><b>Le calendrier des inscriptions</b> : si un nantissement de fonds de commerce a été inscrit pour 5 ans et que le crédit dure 7 ans, il faut renouveler l'inscription avant l'expiration. Note la date d'échéance dans ton outil de suivi dès la mise en place.</p>
<p><b>Tierce détention</b> : pour un gage de stocks, le stock est confié à un tiers (magasin agréé) qui ne livre que sur bon de la banque. Sans dépossession, le stock peut disparaître avant la réalisation.</p>""",
  ["Gage : meubles corporels ; nantissement : meubles incorporels.", "Inscription au RCCM, au plus 10 ans, renouvelable.", "Attribution judiciaire et pacte commissoire selon l'art. 104.", "Pas de pacte commissoire sur le fonds de commerce."],
  ("Crédit de 7 ans, nantissement inscrit pour 5 ans. Que fais-tu ?", ["Rien", "Je renouvelle l'inscription avant son expiration", "Je résilie le crédit", "Je prends une hypothèque"], 1, "Une inscription périmée fait perdre le rang.")),
 E("""<p><b>Évaluer une hypothèque</b> (exemple) : villa estimée 150 M en valeur vénale. Valeur de vente forcée retenue : 100 M. Une hypothèque de premier rang existe déjà au profit d'une autre banque pour 40 M. Ta garantie de deuxième rang vaut au mieux 60 M, moins les frais et le temps de la saisie.</p>
<p>Le simulateur ci-dessous calcule la couverture à partir de la valeur, de la décote et du rang.</p>""",
  ["Seuls les immeubles immatriculés (art. 192).", "Acte notarié ou acte sous seing privé type agréé (art. 205).", "Opposable et classée à la date d'inscription (art. 206).", "Évaluer en valeur de réalisation, après décote et rang."],
  ("Villa : vente forcée 100 M, premier rang d'une autre banque 40 M. Valeur de ta garantie de 2e rang, avant frais ?", ["100 M", "60 M", "40 M", "150 M"], 1, "100 − 40 = 60 M au mieux."), "couv"),
],
"prudentiel": [
 E("""<p><b>Exemples de classement</b> :</p>
<ul><li>Entreprise de 3 milliards de CA, échéance impayée depuis 95 jours : douteuse.</li>
<li>PME de 600 M de CA, impayé depuis 95 jours : encore saine au regard du seul critère de durée (seuil de 180 jours), mais à surveiller de près.</li>
<li>Client en redressement judiciaire, sans impayé : douteux, car le risque de perte est probable.</li>
<li>Client douteux qui a aussi un escompte en cours : l'escompte n'est pas contaminé.</li></ul>""",
  ["Douteux au-delà de 90 jours d'impayé.", "180 jours pour les PME/PMI et les entités publiques.", "Contagion à tous les encours, sauf escompte et clientèle de détail.", "Une créance restructurée reste sous surveillance."],
  ("Client en redressement judiciaire, sans aucun impayé. Classement ?", ["Sain", "Douteux : le risque de perte est probable", "Restructuré", "Irrécouvrable"], 1, "L'ouverture d'une procédure collective est un signe de risque avéré.")),
 E("""<p><b>Exemple de coût</b> : créance douteuse non couverte de 100 M. Provision d'au moins 20 M au transfert, 50 M trois mois plus tard, 100 M au bout de neuf mois. Si elle est couverte par une hypothèque de premier rang, la provision est facultative les deux premières années.</p>
<p>Fais varier les mois dans le simulateur ci-dessous pour voir l'effet de la garantie.</p>""",
  ["Non couvert : 20 % puis 50 % à 3 mois puis 100 % à 9 mois.", "Couvert (garantie éligible ou hypothèque de 1er rang) : facultatif 2 ans, 50 % la 3e année, 100 % à partir de la 4e.", "Intérêts impayés dépréciés en totalité.", "Passage en perte au terme du 5e exercice."],
  ("Créance douteuse non couverte depuis 4 mois. Provision minimale ?", ["20 %", "50 %", "100 %", "0 %"], 1, "Entre 3 et 9 mois : au moins 50 %."), "prov"),
 E("""<p><b>Pourquoi les fonds propres comptent pour ton dossier</b> : chaque crédit consomme des fonds propres. Un crédit de 100 M pondéré à 100 % mobilise au moins 11,5 M de fonds propres ; pondéré à 75 % (clientèle de détail), 8,6 M. Une garantie éligible peut réduire encore la pondération. C'est l'une des raisons pour lesquelles la banque exige parfois des garanties précises.</p>""",
  ["Solvabilité totale : 11,5 % minimum, coussin compris.", "Levier : 3 % minimum.", "Division des risques : 25 % des fonds propres de base.", "PME/PMI : CA HT ≤ 1 milliard ; détail pondéré à 75 %.", "Capital minimum des banques : 20 milliards au 1er janvier 2027."],
  ("Crédit de 100 M pondéré à 100 %. Fonds propres mobilisés au minimum ?", ["8 M", "9 M", "11,5 M", "25 M"], 2, "100 × 100 % × 11,5 % = 11,5 M.")),
],
"suivi": [
 E("""<p><b>Tableau de bord mensuel</b> de ton portefeuille : liste des comptes débiteurs au-delà de leur autorisation, impayés par ancienneté, chèques et effets rejetés, cautions arrivant à échéance, inscriptions à renouveler, revues annuelles à faire. Dix minutes par semaine suffisent pour ne rien laisser vieillir.</p>""",
  ["Signaux sur le compte, les échéances, l'entreprise, le secteur et le comportement.", "Liste de surveillance revue chaque mois.", "Les signaux faibles précèdent l'impayé de plusieurs mois."],
  ("Lequel est un signal faible à investiguer ?", ["Un dépôt des comptes à temps", "Des rendez-vous annulés à répétition et des informations qui n'arrivent plus", "Une hausse des ventes", "Un nouveau compte épargne"], 1, "Le comportement du dirigeant change souvent avant les chiffres.")),
 E("""<p><b>Script du premier appel</b> : « Bonjour Monsieur Koné, votre échéance du 5 n'est pas passée. Que s'est-il passé ? Quand pouvez-vous régulariser ? Je vous confirme par écrit notre échange. » Puis un message écrit avec la date promise. Si la date n'est pas tenue, rendez-vous dans la semaine.</p>""",
  ["Revue annuelle : comptes, lignes, incidents, garanties, covenants.", "Premier impayé : appel le jour même, engagement daté, écrit.", "Restructuration contre efforts du client.", "Restructurée : retour en douteux au-delà de 30 jours de retard."],
  ("Après l'appel au client sur son impayé, que fais-tu ?", ["Rien", "Je confirme par écrit la date de régularisation promise", "J'attends 90 jours", "Je ferme le compte"], 1, "L'écrit engage et prépare la suite si besoin.")),
],
"recouvrement": [
 E("""<p><b>Contenu d'une mise en demeure</b> : identification du débiteur et du crédit, montant exigible détaillé (capital, intérêts, pénalités), délai pour payer, conséquences en cas de non-paiement (déchéance du terme, poursuites, réalisation des garanties). Envoi par voie traçable. Information de la caution dans le mois.</p>""",
  ["Relance, rendez-vous, mise en demeure, plan d'apurement.", "Protocole : échéances datées et clause de déchéance.", "Dation, vente amiable, apport d'associé comme sorties.", "Le temps joue contre la banque."],
  ("Après une mise en demeure restée sans effet, qui dois-tu informer dans le mois ?", ["La BCEAO", "La caution", "Le notaire", "Le RCCM"], 1, "AUS, art. 24.")),
 E("""<p><b>Ordre logique d'action</b> quand l'amiable échoue : saisie conservatoire si le débiteur risque de vider ses comptes ou de céder ses biens, puis requête en injonction de payer pour obtenir un titre exécutoire, puis saisie-attribution des comptes ou saisie-vente, et réalisation des sûretés. L'avocat et le commissaire de justice (huissier) choisissent l'outil, mais tu dois préparer un dossier complet : contrat, décomptes, mises en demeure, garanties.</p>""",
  ["AUPSRVE du 17 octobre 2023, publié le 15 novembre 2023.", "Injonction de payer : opposition en 10 jours, appel en 15 jours.", "Saisie conservatoire, saisie-attribution, saisie-vente, saisie immobilière.", "Nouveau : monnaie électronique et fonds de commerce saisissables."],
  ("Pour obtenir rapidement un titre exécutoire sur une créance contractuelle certaine, on utilise :", ["La conciliation", "L'injonction de payer", "Le règlement préventif", "La caution de soumission"], 1, "C'est la procédure simplifiée de recouvrement.")),
 E("""<p><b>Inventaire avant d'agir</b> : liste des garanties, rang, date d'inscription et d'expiration, valeur actuelle, autres créanciers inscrits, assurances, état des cautions (patrimoine, adresse). Cet inventaire te dit quelle garantie actionner en premier.</p>""",
  ["Caution solidaire : poursuite sans attendre le débiteur.", "Gage et nantissement : vente forcée, attribution judiciaire, pacte commissoire si permis.", "Hypothèque : saisie immobilière, longue et coûteuse.", "Commencer par la garantie la plus rapide et la plus sûre."],
  ("Quelle garantie est en général la plus rapide à réaliser ?", ["Hypothèque", "Nantissement d'un compte ou d'un dépôt à terme", "Fonds de commerce", "Caution sans patrimoine"], 1, "L'argent nanti s'appréhende directement.")),
 E("""<p><b>Ce qui change pour la banque</b> à l'ouverture d'une procédure collective : arrêt des poursuites individuelles, intervention d'un mandataire de justice, nécessité de déclarer sa créance dans les délais, vote éventuel sur un concordat. Une banque qui découvre la procédure trop tard peut perdre ses droits. Surveille les annonces légales et les informations du greffe.</p>""",
  ["Conciliation et médiation : avant la cessation des paiements.", "Règlement préventif : éviter la cessation des paiements.", "Redressement judiciaire : situation non irrémédiablement compromise.", "Liquidation des biens : situation irrémédiablement compromise.", "Déclarer sa créance dans les délais."],
  ("Un client en cessation des paiements mais redressable relève de :", ["La liquidation des biens", "Le redressement judiciaire", "La conciliation", "L'injonction de payer"], 1, "Le redressement vise un concordat de redressement.")),
],
}

GLOSS2 = [
 ["Actif circulant", "Biens et créances liés au cycle d'exploitation : stocks, créances clients, autres créances.", "etats"],
 ["Actif immobilisé", "Biens durables : immobilisations incorporelles, corporelles et financières.", "etats"],
 ["Agios", "Intérêts et commissions prélevés par la banque, par exemple sur un escompte ou un découvert.", "types"],
 ["Amortissement du capital", "Part du capital remboursée à chaque échéance d'un crédit.", "adapter"],
 ["Annuité constante", "Échéance identique pendant toute la durée du crédit ; la part d'intérêts baisse et celle du capital augmente.", "adapter"],
 ["Apport", "Part du projet financée par le client lui-même, souvent 20 à 30 % pour un investissement.", "types"],
 ["Assurance décès-invalidité", "Assurance qui rembourse le crédit si l'emprunteur ou l'homme clé décède ou devient invalide.", "garanties"],
 ["Autonomie financière", "Capitaux propres rapportés au total du bilan.", "analyse"],
 ["Bénéficiaire effectif", "Personne physique qui possède ou contrôle en dernier lieu une entreprise.", "bases"],
 ["Bordereau de remise", "Document qui accompagne le dépôt de chèques à encaisser : compte, nombre de chèques, total.", "bases"],
 ["Capitaux propres", "Ressources apportées ou laissées par les associés : capital, réserves, report à nouveau, résultat.", "etats"],
 ["Chèque certifié", "Chèque dont la banque tirée bloque la provision au profit du bénéficiaire (art. 60 du Règlement 15/2002).", "bases"],
 ["Chèque de banque", "Chèque émis par la banque elle-même, sans risque d'absence de provision.", "bases"],
 ["Comité de crédit", "Instance qui décide des crédits au-delà des délégations individuelles.", "dossier"],
 ["Commission d'engagement", "Commission perçue sur une autorisation de crédit ou une caution.", "types"],
 ["Compensation", "Échange et règlement entre banques des chèques, effets, virements et prélèvements de leurs clients.", "bases"],
 ["Compte courant d'associé", "Somme avancée par un associé à sa société ; assimilable aux fonds propres seulement si elle est bloquée.", "depouil"],
 ["Concordat", "Accord sur les modalités d'apurement du passif dans un règlement préventif ou un redressement judiciaire.", "recouvrement"],
 ["Condition suspensive", "Condition à remplir avant tout décaissement (apport, garantie inscrite, pièce manquante).", "dossier"],
 ["Consolidation", "Transformation d'un découvert figé en crédit amortissable.", "adapter"],
 ["Coût du risque", "Pertes et provisions sur les crédits, rapportées à l'encours.", "metier"],
 ["Crédit consortial", "Crédit partagé entre plusieurs banques sous la conduite d'un chef de file.", "types"],
 ["Crédit spot", "Avance de très courte durée, souvent pour de grandes entreprises.", "types"],
 ["Date de valeur", "Date à laquelle une opération est prise en compte pour le calcul des intérêts du compte.", "bases"],
 ["Déchéance du terme", "Exigibilité immédiate de tout le crédit quand l'emprunteur ne respecte pas ses engagements.", "recouvrement"],
 ["Découvert", "Autorisation de rendre le compte débiteur pendant quelques semaines ou quelques mois.", "types"],
 ["Délai clients", "Durée moyenne de paiement des clients : créances clients / CA TTC × 360.", "analyse"],
 ["Délai fournisseurs", "Durée moyenne de paiement des fournisseurs : dettes fournisseurs / achats TTC × 360.", "analyse"],
 ["Délégation", "Pouvoir de décider un crédit jusqu'à un certain montant ou un certain risque.", "dossier"],
 ["Domiciliation", "Engagement de faire passer salaires, recettes ou paiements d'un marché sur le compte tenu par la banque.", "bases"],
 ["Échéancier", "Calendrier des remboursements d'un crédit.", "adapter"],
 ["Effet de commerce", "Titre de paiement à échéance : lettre de change, billet à ordre.", "bases"],
 ["Engagement par signature", "Engagement de la banque de payer si son client ne respecte pas une obligation (caution, crédit documentaire).", "types"],
 ["Facilité de caisse", "Autorisation de découvert de quelques jours par mois pour absorber les décalages de trésorerie.", "types"],
 ["Fonds propres de base (T1)", "Fonds propres de meilleure qualité de la banque, base de la norme de division des risques.", "prudentiel"],
 ["Fonds propres effectifs", "Ensemble des fonds propres réglementaires de la banque (T1 + T2).", "prudentiel"],
 ["Groupe de clients liés", "Clients liés par le capital ou le contrôle, dont les expositions s'additionnent pour la division des risques.", "dossier"],
 ["Hors bilan", "Engagements donnés ou reçus qui ne figurent pas au bilan : cautions, garanties, crédits documentaires.", "types"],
 ["In fine", "Remboursement du capital en une seule fois à l'échéance finale.", "adapter"],
 ["Interdiction bancaire", "Interdiction d'émettre des chèques pendant cinq ans après un chèque sans provision non régularisé.", "bases"],
 ["KYC", "Know your customer : identification et connaissance du client.", "metier"],
 ["LCB-FT", "Lutte contre le blanchiment de capitaux et le financement du terrorisme.", "metier"],
 ["Mainlevée", "Acte qui libère une garantie ou met fin à une caution, une saisie ou une inscription.", "types"],
 ["Mise en demeure", "Demande écrite et formelle de payer dans un délai, préalable aux poursuites.", "recouvrement"],
 ["Nantissement de marché", "Sûreté sur les créances nées d'un marché public ou privé, avec domiciliation des paiements.", "types"],
 ["Non-valeurs", "Actifs sans valeur réelle à retrancher des fonds propres : frais immobilisés, créances irrécouvrables, stocks morts.", "depouil"],
 ["Plan d'apurement", "Échéancier convenu avec un débiteur en retard pour régler son arriéré.", "recouvrement"],
 ["Procédure collective", "Procédure judiciaire qui traite ensemble tous les créanciers d'un débiteur en difficulté (AUPCAP).", "recouvrement"],
 ["Provision (chèque)", "Fonds disponibles sur le compte du tireur pour payer un chèque.", "bases"],
 ["Provision (crédit)", "Dépréciation comptable d'une créance douteuse.", "prudentiel"],
 ["Quotité de financement", "Part du besoin financée par la banque, le reste étant l'apport du client.", "adapter"],
 ["Rééchelonnement", "Nouvel échéancier accordé à un débiteur en difficulté ; la créance devient restructurée.", "suivi"],
 ["Retenue de garantie", "Part des décomptes d'un marché conservée par le maître d'ouvrage jusqu'à la réception.", "types"],
 ["RIB", "Relevé d'identité bancaire : coordonnées du compte pour recevoir un virement.", "bases"],
 ["Saisie-vente", "Saisie des biens meubles corporels du débiteur pour les vendre.", "recouvrement"],
 ["Solvabilité (ratio)", "Fonds propres de la banque rapportés à ses risques pondérés : 11,5 % minimum dans l'UMOA.", "prudentiel"],
 ["Taux nominal", "Taux d'intérêt du contrat, hors frais et assurances.", "adapter"],
 ["Tiré", "Celui qui doit payer : la banque pour un chèque, le débiteur pour une lettre de change.", "bases"],
 ["Tireur", "Celui qui émet le chèque ou la lettre de change.", "bases"],
 ["Titre exécutoire", "Décision ou acte qui permet de pratiquer une saisie, par exemple une ordonnance d'injonction de payer non contestée.", "recouvrement"],
 ["Trésorerie-passif", "Crédits bancaires à court terme : découverts, crédits de trésorerie, escompte.", "etats"],
 ["Valeur ajoutée", "Richesse créée par l'entreprise : production moins consommations externes (XC).", "etats"],
 ["Valeur de réalisation", "Prix probable d'un bien en vente forcée, base de l'évaluation d'une garantie.", "garanties"],
 ["Warrant", "Titre représentant des marchandises déposées en magasin, qui peut être donné en garantie.", "types"],
 ["Watch list", "Liste de surveillance des clients qui présentent des signaux d'alerte.", "suivi"],
]

# module de rattachement des termes existants
GMAP = {"Agent des sûretés": "garanties", "AUPCAP": "recouvrement", "AUPSRVE": "recouvrement", "AUS": "garanties", "BFR": "analyse", "BIC": "depouil",
 "CAF": "etats", "Caution de bonne exécution": "types", "Cessation des paiements": "recouvrement", "Contagion": "prudentiel", "Covenant": "dossier",
 "Crédit de campagne": "types", "Crédit documentaire": "types", "Crédit-bail": "types", "Dation en paiement": "recouvrement", "Différé": "adapter",
 "DSCR": "analyse", "EBE": "etats", "Escompte": "types", "FR": "analyse", "Gage": "garanties", "Garantie autonome": "garanties", "Gearing": "analyse",
 "Hypothèque": "garanties", "Injonction de payer": "recouvrement", "Mention manuscrite": "garanties", "Nantissement": "garanties", "Pacte commissoire": "garanties",
 "PME/PMI": "prudentiel", "RCCM": "garanties", "Saisie-attribution": "recouvrement", "Saisie conservatoire": "recouvrement", "SIG": "etats",
 "SYSCOHADA révisé": "etats", "Taux de l'usure": "metier", "TEG": "metier", "Tierce détention": "types", "TN": "analyse",
 "Aval": "bases", "Billet à ordre": "bases", "Chèque": "bases", "CIP-UEMOA": "bases", "Contre-passation": "bases", "Endossement": "bases",
 "Lettre de change": "bases", "Prélèvement": "bases", "Protêt": "bases", "Remise de chèque": "bases", "SICA-UEMOA": "bases", "STAR-UEMOA": "bases", "Virement": "bases"}
