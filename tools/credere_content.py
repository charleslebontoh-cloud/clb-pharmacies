# -*- coding: utf-8 -*-
"""Contenu pédagogique de CREDERE · Académie du chargé d'affaires.
Cadre : OHADA (AUS 2010, AUPSRVE 2023, AUPCAP 2015, AUDCIF/SYSCOHADA révisé), UMOA/BCEAO.
Tous les cas pratiques sont fictifs. Génère credere/data/content.json.
Textes vérifiés le 20 décembre 2026 (dont le Règlement 15/2002/CM/UEMOA pour le chèque)."""
import json, os

UPDATED = "2026-12-21"
M = []


def Q(q, o, a, e, n=1):
    """q : question, o : options, a : index de la bonne réponse, e : explication, n : niveau 1 à 4"""
    return {"q": q, "o": o, "a": a, "e": e, "n": n}


def L(t, h, key=None):
    return {"t": t, "h": h, "k": key or []}

# ---------------------------------------------------------------- 1. MÉTIER
M.append({"id": "metier", "t": "Le métier de chargé d'affaires entreprise", "ic": "💼", "lvl": "Débutant",
 "intro": "Ce que fait un chargé d'affaires entreprise, ce qu'on attend de lui et comment il construit une relation rentable et saine.",
 "lessons": [
  L("Rôle et missions", """<p>Le <b>chargé d'affaires entreprise</b> gère un portefeuille de clients professionnels (PME, PMI, grandes entreprises, institutions). Il est à la fois commercial, analyste et gardien du risque : il développe l'activité de la banque avec ses clients tout en s'assurant que chaque franc prêté reviendra.</p>
<p>Ses missions tiennent en cinq verbes :</p>
<ul><li><b>Conquérir</b> : prospecter, ouvrir des comptes, faire entrer de nouveaux flux.</li>
<li><b>Connaître</b> : comprendre l'activité, le marché, les dirigeants et les comptes de chaque client.</li>
<li><b>Financer</b> : proposer le bon crédit, monter le dossier, le défendre en comité.</li>
<li><b>Suivre</b> : surveiller les comptes, les échéances, les garanties et les signaux d'alerte.</li>
<li><b>Recouvrer</b> : agir vite dès le premier impayé, en lien avec le service contentieux.</li></ul>
<p>Un bon chargé d'affaires se juge sur trois indicateurs : la croissance de son portefeuille (encours, dépôts, flux confiés), sa rentabilité (produit net bancaire dégagé) et la qualité de ses risques (taux d'impayés, créances en souffrance). Le troisième peut effacer les deux premiers : un seul gros dossier mal analysé coûte souvent plus que ce que rapportent dix bons dossiers.</p>""", ["portefeuille", "PNB", "risque"]),
  L("Connaître son client", """<p>On ne prête pas à des chiffres, on prête à des gens qui font tourner une entreprise. La connaissance client repose sur trois sources :</p>
<ul><li><b>L'entretien</b> avec le dirigeant : histoire de l'entreprise, produits, clients principaux, fournisseurs, concurrence, projets, organisation, succession.</li>
<li><b>La visite sur site</b> : un atelier à l'arrêt, des stocks qui débordent ou un dépôt vide en disent plus long qu'une liasse. Note ce que tu vois, compte les machines, regarde l'état des véhicules.</li>
<li><b>Les documents</b> : statuts, registre du commerce (RCCM), états financiers, relevés bancaires, attestations fiscales et sociales, contrats et marchés.</li></ul>
<p>La grille classique d'analyse est celle des <b>5 C</b> :</p>
<ul><li><b>Character</b> (moralité) : intégrité, réputation, historique de paiement du dirigeant et de l'entreprise.</li>
<li><b>Capacity</b> (capacité) : l'entreprise dégage-t-elle assez de trésorerie pour rembourser ?</li>
<li><b>Capital</b> : les associés ont-ils mis de l'argent en jeu ? Quel est le poids des fonds propres ?</li>
<li><b>Collateral</b> (garanties) : que peut-on saisir ou appeler si tout va mal ?</li>
<li><b>Conditions</b> : conjoncture, secteur, saisonnalité, risque pays, réglementation.</li></ul>
<p>La connaissance client est aussi une obligation de conformité : identification du client et de ses bénéficiaires effectifs, origine des fonds, cohérence des opérations avec l'activité déclarée (lutte contre le blanchiment de capitaux et le financement du terrorisme).</p>""", ["KYC", "5C", "visite"]),
  L("Rentabilité de la relation", """<p>La banque gagne de l'argent avec un client de plusieurs façons, qui forment ensemble le <b>produit net bancaire</b> (PNB) de la relation :</p>
<ul><li>la <b>marge d'intérêt</b> sur les crédits (taux client moins coût de la ressource) ;</li>
<li>les <b>commissions</b> : tenue de compte, mouvement, engagement, cautions, crédit documentaire, opérations à l'international, monétique ;</li>
<li>les <b>dépôts</b> qui financent la banque à faible coût ;</li>
<li>le <b>flux confié</b> : un client qui fait passer tout son chiffre d'affaires chez toi est mieux connu, mieux suivi et plus rentable.</li></ul>
<p>Le revenu doit couvrir le <b>coût du risque</b>. Un crédit à 9 % qui finit en perte fait perdre de l'argent pendant des années : il faut, pour compenser 100 de perte, beaucoup de crédits sains à marge de 2 ou 3 points.</p>
<p>Le prix d'un crédit est encadré : le <b>taux effectif global</b> (TEG), qui intègre intérêts, frais, commissions et primes d'assurance liés à l'octroi, ne doit pas dépasser le <b>taux de l'usure</b>. Depuis le 1er juin 2026 (décision n°19 du 29 décembre 2025 du Conseil des ministres de l'UMOA), ce plafond est de <b>14 % pour les banques</b> (15 % auparavant) et de <b>24 % pour les établissements financiers à caractère bancaire et les systèmes financiers décentralisés</b>.</p>""", ["TEG", "usure", "PNB"]),
 ],
 "quiz": [
  Q("Que signifie le « C » de Capacity dans la grille des 5 C ?", ["La capacité juridique du dirigeant", "La capacité de l'entreprise à générer la trésorerie qui rembourse", "La capacité de production de l'usine", "Le capital social"], 1, "Capacity, c'est la capacité de remboursement : l'entreprise dégage-t-elle assez de cash pour faire face aux échéances ?", 1),
  Q("Pourquoi la visite sur site est-elle indispensable ?", ["Elle remplace les états financiers", "Elle permet de vérifier la réalité et l'état de l'activité", "Elle est obligatoire pour ouvrir un compte", "Elle sert seulement à prendre des photos"], 1, "La visite confronte les chiffres à la réalité : outil de production, stocks, personnel, organisation.", 1),
  Q("Quel est le taux de l'usure applicable aux banques de l'UMOA depuis le 1er juin 2026 ?", ["12 %", "14 %", "15 %", "24 %"], 1, "La décision n°19 du 29/12/2025 du Conseil des ministres de l'UMOA l'a ramené de 15 % à 14 % pour les banques.", 2),
  Q("Le taux de l'usure se compare à :", ["Le taux nominal seul", "Le taux directeur de la BCEAO", "Le TEG, qui inclut frais, commissions et assurances liés au crédit", "Le taux du marché interbancaire"], 2, "C'est le taux effectif global (ou TAEG) qui doit rester sous le plafond.", 2),
  Q("Quel plafond s'applique aux SFD (microfinance) ?", ["14 %", "18 %", "24 %", "Aucun"], 2, "24 % pour les établissements financiers à caractère bancaire et les SFD, plafond inchangé.", 2),
  Q("Un client confie 10 % de son chiffre d'affaires à ta banque et 90 % à un concurrent. Quel est le principal risque pour toi ?", ["Aucun, il paie ses échéances", "Une mauvaise visibilité sur sa trésorerie réelle et ses difficultés", "Un risque de change", "Un risque fiscal"], 1, "Sans le flux, tu ne vois ni la baisse d'activité ni les tensions de trésorerie à temps.", 2),
  Q("Lequel de ces éléments relève du « Character » ?", ["Le ratio d'endettement", "L'historique de paiement et l'intégrité du dirigeant", "La valeur du terrain hypothéqué", "La saisonnalité du secteur"], 1, "Character : moralité, réputation, comportement passé.", 1),
  Q("Le PNB d'une relation client comprend :", ["Uniquement les intérêts", "La marge d'intérêt et les commissions", "Le chiffre d'affaires du client", "Les dépôts du client"], 1, "PNB = marge d'intérêt + commissions (et autres produits nets).", 1),
  Q("Pourquoi un seul gros défaut peut-il ruiner la performance d'un portefeuille ?", ["Parce que la marge d'un crédit sain est faible comparée à une perte en capital", "Parce que la BCEAO interdit les pertes", "Parce que le client part à la concurrence", "Ce n'est pas vrai"], 0, "Une perte de 100 efface la marge de nombreux crédits sains : d'où la priorité à la qualité du risque.", 3),
  Q("Dans le cadre de la LCB-FT, le chargé d'affaires doit notamment :", ["Identifier le bénéficiaire effectif du client entreprise", "Garantir les dépôts", "Fixer le taux directeur", "Certifier les comptes"], 0, "L'identification des bénéficiaires effectifs fait partie du devoir de vigilance.", 2),
 ]})

# ---------------------------------------------------------------- 2. ÉTATS FINANCIERS
M.append({"id": "etats", "t": "Lire les états financiers SYSCOHADA révisé", "ic": "📑", "lvl": "Débutant",
 "intro": "Le langage des comptes OHADA : bilan, compte de résultat, soldes intermédiaires de gestion et tableau des flux de trésorerie.",
 "lessons": [
  L("Le cadre comptable OHADA", """<p>Les entreprises des États de l'OHADA tiennent leur comptabilité selon l'<b>Acte uniforme relatif au droit comptable et à l'information financière</b> (AUDCIF, 26 janvier 2017) et le <b>SYSCOHADA révisé</b>, applicable aux comptes personnels depuis l'exercice 2018.</p>
<p>Deux systèmes existent : le <b>système normal</b>, pour la grande majorité des entreprises, et le <b>système minimal de trésorerie</b> (SMT), réservé aux très petites entités sous des seuils de chiffre d'affaires fixés par l'Acte uniforme. Un dossier de crédit sérieux s'appuie sur des états du système normal.</p>
<p>Les <b>états financiers annuels</b> du système normal comprennent :</p>
<ul><li>le <b>bilan</b> (patrimoine à la clôture) ;</li><li>le <b>compte de résultat</b> (formation du résultat de l'exercice) ;</li>
<li>le <b>tableau des flux de trésorerie</b> (TFT) ;</li><li>les <b>notes annexes</b>, qui détaillent et expliquent les chiffres.</li></ul>
<p>Le banquier demande en général les trois derniers exercices, déposés à l'administration fiscale, et certifiés par un commissaire aux comptes quand la loi l'exige. Les notes annexes sont souvent négligées alors qu'elles contiennent l'essentiel : détail des dettes financières, engagements hors bilan, créances clients par ancienneté, crédit-bail.</p>""", ["AUDCIF", "SYSCOHADA", "SMT"]),
  L("Le bilan SYSCOHADA", """<p>Le bilan SYSCOHADA révisé est présenté d'emblée selon une logique proche du bilan fonctionnel, ce qui facilite le travail du banquier.</p>
<p><b>À l'actif :</b></p><ul><li><b>Actif immobilisé</b> : immobilisations incorporelles, corporelles (terrains, bâtiments, matériel) et financières.</li>
<li><b>Actif circulant</b> : actif circulant HAO (hors activités ordinaires), stocks et encours, créances clients et autres créances.</li>
<li><b>Trésorerie-actif</b> : titres de placement, valeurs à encaisser, banques, caisse.</li></ul>
<p><b>Au passif :</b></p><ul><li><b>Capitaux propres et ressources assimilées</b> : capital, réserves, report à nouveau, résultat, subventions d'investissement, provisions réglementées.</li>
<li><b>Dettes financières et ressources assimilées</b> : emprunts, dettes de location-acquisition, provisions pour risques et charges.</li>
<li>Ensemble : les <b>ressources stables</b>.</li>
<li><b>Passif circulant</b> : passif circulant HAO, fournisseurs, dettes fiscales et sociales, autres dettes.</li>
<li><b>Trésorerie-passif</b> : crédits d'escompte, crédits de trésorerie, découverts bancaires.</li></ul>
<p>Retiens l'égalité qui structure toute l'analyse : <b>FR − BFR = TN</b>.</p>""", ["bilan", "ressources stables", "trésorerie"]),
  L("Le compte de résultat et les SIG", """<p>Le compte de résultat SYSCOHADA fait apparaître en cascade les <b>soldes intermédiaires de gestion</b> (SIG), repérés par des codes :</p>
<ul><li><b>XA · Marge commerciale</b> = ventes de marchandises − achats de marchandises ± variation de stocks de marchandises.</li>
<li><b>XB · Chiffre d'affaires</b> = ventes de marchandises + ventes de produits fabriqués + travaux et services vendus + produits accessoires.</li>
<li><b>XC · Valeur ajoutée</b> = production et marge, moins les consommations venues de l'extérieur (achats, transports, services extérieurs) <i>ainsi que les impôts et taxes et les autres charges</i>. C'est une particularité OHADA à connaître.</li>
<li><b>XD · Excédent brut d'exploitation</b> (EBE) = valeur ajoutée − charges de personnel. C'est la richesse dégagée par le métier, avant politique d'investissement et de financement.</li>
<li><b>XE · Résultat d'exploitation</b> = EBE − dotations aux amortissements, provisions et dépréciations + reprises et transferts de charges.</li>
<li><b>XF · Résultat financier</b> = revenus financiers − frais financiers.</li>
<li><b>XG · Résultat des activités ordinaires</b> = XE + XF.</li>
<li><b>XH · Résultat hors activités ordinaires</b> (HAO) : cessions d'immobilisations, éléments exceptionnels.</li>
<li><b>XI · Résultat net</b> = XG + XH − participation des travailleurs − impôt sur le résultat.</li></ul>
<p>Le banquier regarde d'abord l'<b>EBE</b> : il ne dépend ni des amortissements ni de la façon dont l'entreprise est financée. Un résultat net positif avec un EBE qui s'effondre doit inquiéter ; un résultat net négatif avec un EBE solide peut s'expliquer par de lourds amortissements d'un investissement récent.</p>""", ["SIG", "EBE", "valeur ajoutée"]),
  L("CAF et tableau des flux de trésorerie", """<p>La <b>capacité d'autofinancement globale</b> (CAFG) mesure la trésorerie potentielle que l'activité dégage sur l'exercice. C'est elle qui rembourse les crédits.</p>
<p><b>Méthode additive</b> (à partir du résultat) : CAF = résultat net + dotations aux amortissements et provisions − reprises − produits de cession d'immobilisations + valeur comptable des immobilisations cédées.</p>
<p><b>Méthode soustractive</b> (à partir de l'EBE) : CAF = EBE + autres produits encaissables − autres charges décaissables (frais financiers, impôt sur le résultat, éléments HAO monétaires).</p>
<p>Le <b>tableau des flux de trésorerie</b> SYSCOHADA décompose la variation de trésorerie en trois blocs :</p>
<ul><li>les <b>flux des activités opérationnelles</b> : CAFG corrigée de la variation du BFR ;</li>
<li>les <b>flux des activités d'investissement</b> : acquisitions et cessions d'immobilisations ;</li>
<li>les <b>flux des activités de financement</b> : capitaux propres (apports, dividendes) et capitaux étrangers (emprunts nouveaux, remboursements).</li></ul>
<p>Un réflexe utile : une entreprise dont la CAF est forte mais les flux opérationnels faibles voit son cash « avalé » par le BFR (stocks qui gonflent, clients qui paient plus tard). C'est souvent là que naissent les demandes de découvert.</p>""", ["CAF", "TFT", "flux"]),
 ],
 "quiz": [
  Q("Quel solde mesure la richesse créée par le métier avant amortissements et financement ?", ["Le résultat net", "L'excédent brut d'exploitation", "Le résultat HAO", "Le résultat financier"], 1, "L'EBE ne dépend ni de la politique d'amortissement ni de la structure de financement.", 1),
  Q("Dans le SYSCOHADA, les impôts et taxes sont déduits :", ["Après l'EBE", "Avant la valeur ajoutée", "Dans le résultat financier", "Dans le résultat HAO"], 1, "Particularité OHADA : impôts et taxes et autres charges sont retranchés pour calculer la valeur ajoutée (XC).", 2),
  Q("Le code XD du compte de résultat correspond à :", ["La marge commerciale", "La valeur ajoutée", "L'excédent brut d'exploitation", "Le résultat net"], 2, "XA marge, XB CA, XC VA, XD EBE, XE RE, XF RF, XG RAO, XH HAO, XI RN.", 2),
  Q("La trésorerie-passif comprend notamment :", ["Les emprunts à 5 ans", "Les découverts et crédits de trésorerie", "Les fournisseurs", "Le capital"], 1, "Crédits d'escompte, crédits de trésorerie et découverts forment la trésorerie-passif.", 1),
  Q("CAF selon la méthode additive simplifiée : résultat net 60, dotations 130, reprises 10.", ["180", "190", "200", "70"], 0, "60 + 130 − 10 = 180.", 1),
  Q("Les flux des activités opérationnelles du TFT correspondent à :", ["La CAFG corrigée de la variation du BFR", "Les emprunts nouveaux", "Les acquisitions d'immobilisations", "Les dividendes"], 0, "Flux opérationnels = CAFG − variation du BFR.", 2),
  Q("Depuis quel exercice le SYSCOHADA révisé s'applique-t-il aux comptes personnels des entités ?", ["2010", "2015", "2018", "2022"], 2, "L'AUDCIF du 26 janvier 2017 s'applique aux comptes personnels à partir de l'exercice 2018.", 2),
  Q("Un résultat net négatif avec un EBE en hausse s'explique le plus souvent par :", ["Une baisse d'activité", "Des amortissements ou frais financiers élevés liés à un investissement récent", "Une erreur comptable certaine", "Une hausse des ventes"], 1, "L'EBE est sain ; ce sont les charges calculées ou financières qui pèsent. Il faut vérifier le plan de financement.", 3),
  Q("Pourquoi lire les notes annexes ?", ["Elles sont facultatives", "Elles détaillent dettes, engagements hors bilan, créances par ancienneté et crédit-bail", "Elles contiennent le rapport du dirigeant", "Elles remplacent le bilan"], 1, "Les notes annexes révèlent ce que le bilan résume : c'est là que se cachent les engagements.", 2),
  Q("Le BFR « avale » la CAF quand :", ["Les stocks et les créances clients augmentent plus vite que l'activité", "Les fournisseurs sont payés plus tard", "Le capital augmente", "Les amortissements baissent"], 0, "La hausse des stocks et des délais clients immobilise le cash produit par l'activité.", 2),
 ]})

# ---------------------------------------------------------------- 3. DÉPOUILLEMENT
M.append({"id": "depouil", "t": "Dépouiller une liasse financière", "ic": "🔎", "lvl": "Intermédiaire",
 "intro": "La méthode du banquier pour passer d'une liasse brute à une lecture fiable : contrôles, retraitements et pièges.",
 "lessons": [
  L("Les contrôles de cohérence", """<p>Avant de calculer le moindre ratio, vérifie que les chiffres tiennent debout. Dix minutes de contrôles évitent des heures d'analyse sur une base fausse.</p>
<ol><li><b>Équilibre</b> : total actif = total passif, pour chaque exercice.</li>
<li><b>Concordance</b> : le résultat du compte de résultat est le même que celui du bilan.</li>
<li><b>Continuité</b> : les colonnes N−1 de l'exercice N correspondent aux comptes N−1 déposés l'année précédente. Une différence doit être expliquée.</li>
<li><b>Variation des capitaux propres</b> : capitaux propres N = capitaux propres N−1 + résultat N − dividendes ± apports. Une hausse sans explication cache souvent un jeu d'écritures.</li>
<li><b>Confrontation bancaire</b> : compare le chiffre d'affaires aux mouvements créditeurs des relevés (toutes banques). Un chiffre d'affaires de 2 milliards avec 400 millions de mouvements confiés au total pose question.</li>
<li><b>Fiscalité et social</b> : les dettes fiscales et sociales sont-elles cohérentes avec les salaires et la TVA ? Des arriérés importants sont un signal d'alerte.</li>
<li><b>Signature et dépôt</b> : liasse signée, déposée, certifiée si nécessaire. Méfie-toi des « bilans banque » différents des bilans fiscaux.</li></ol>""", ["cohérence", "liasse"]),
  L("Les retraitements de l'analyste", """<p>Le banquier ne prend pas le bilan tel quel. Il le corrige pour qu'il reflète la réalité économique :</p>
<ul><li><b>Comptes courants d'associés</b> : s'ils sont bloqués par une convention (lettre de blocage ou de subordination), on peut les rapprocher des fonds propres ; sinon, ce sont des dettes exigibles.</li>
<li><b>Crédit-bail et location</b> : vérifie dans les notes annexes les biens financés en location. Un matériel loué reste une dette économique qui pèse sur la capacité de remboursement.</li>
<li><b>Effets escomptés non échus</b> : ils sortent des créances clients mais l'entreprise reste engagée en cas d'impayé. Réintègre-les pour calculer le vrai délai clients et le vrai endettement à court terme.</li>
<li><b>Non-valeurs</b> : frais immobilisés sans valeur de revente, créances anciennes jamais provisionnées, stocks obsolètes. Déduis-les des fonds propres pour obtenir un actif net corrigé.</li>
<li><b>Éléments HAO</b> : une plus-value de cession ponctuelle peut maquiller une mauvaise année. Raisonne sur les activités ordinaires.</li>
<li><b>Écarts de conversion</b> et <b>provisions</b> : vérifie qu'elles couvrent les risques connus (litiges, clients douteux).</li></ul>
<p>Écris toujours tes retraitements dans la note de crédit : le comité doit pouvoir suivre ton raisonnement.</p>""", ["retraitements", "quasi-fonds propres", "effets escomptés"]),
  L("Les pièges classiques", """<p>Quelques situations reviennent sans cesse dans les dossiers PME :</p>
<ul><li><b>Le chiffre d'affaires gonflé</b> pour obtenir un crédit, mais qui ne passe sur aucun compte bancaire.</li>
<li><b>Les stocks surévalués</b> : ils augmentent le résultat et l'actif. Compare la rotation des stocks d'une année sur l'autre et avec le secteur.</li>
<li><b>Les créances clients anciennes</b> non provisionnées, surtout sur l'État ou de grands donneurs d'ordre qui paient tard.</li>
<li><b>La confusion des patrimoines</b> : véhicules, maison et dépenses du dirigeant passés dans l'entreprise, ou l'inverse.</li>
<li><b>Les dettes cachées</b> : crédits dans d'autres banques ou SFD, avances de clients, dettes envers des proches. Interroge le Bureau d'information sur le crédit et demande les relevés de toutes les banques.</li>
<li><b>Le dirigeant clé unique</b> : si tout repose sur une personne, que se passe-t-il en cas de maladie ou de décès ? Pense assurance homme clé et caution.</li></ul>""", ["pièges", "BIC"]),
 ],
 "quiz": [
  Q("Premier contrôle à faire sur une liasse :", ["Calculer le DSCR", "Vérifier l'équilibre actif/passif et la concordance du résultat", "Appeler le commissaire aux comptes", "Calculer la rentabilité financière"], 1, "Équilibre et concordance d'abord : sinon tout le reste est faux.", 1),
  Q("Le chiffre d'affaires déclaré est de 2 000 M et les mouvements créditeurs, toutes banques, de 450 M. Que fais-tu ?", ["Rien, c'est normal", "Tu demandes des explications : ventes en espèces, autres banques, ou chiffre gonflé", "Tu doubles le crédit", "Tu refuses sans discuter"], 1, "L'écart doit être expliqué et documenté avant toute décision.", 2),
  Q("Des comptes courants d'associés peuvent être rapprochés des fonds propres si :", ["Ils sont anciens", "Ils sont bloqués par une convention de blocage ou de subordination", "Le dirigeant le promet oralement", "Ils sont rémunérés"], 1, "Sans blocage écrit, l'associé peut retirer son argent : c'est une dette.", 2),
  Q("Pourquoi réintégrer les effets escomptés non échus ?", ["Pour augmenter le chiffre d'affaires", "Parce que l'entreprise reste engagée en cas d'impayé, ce qui modifie le délai clients et l'endettement court terme", "Parce que la loi l'impose", "Pour calculer l'impôt"], 1, "L'escompte se fait sauf bonne fin : le risque reste chez le client tant que l'effet n'est pas payé.", 3),
  Q("Une plus-value de cession exceptionnelle améliore le résultat. Où la retrouves-tu ?", ["Dans l'EBE", "Dans le résultat hors activités ordinaires (HAO)", "Dans la valeur ajoutée", "Dans la marge commerciale"], 1, "Les cessions d'immobilisations sont des opérations HAO.", 1),
  Q("Capitaux propres N−1 : 500 ; résultat N : 60 ; dividendes versés : 20 ; aucun apport. Capitaux propres N attendus ?", ["520", "540", "560", "580"], 1, "500 + 60 − 20 = 540. Un autre montant doit être expliqué.", 2),
  Q("Les stocks passent de 45 à 95 jours de chiffre d'affaires alors que l'activité est stable. Interprétation prioritaire ?", ["Bonne gestion", "Stocks invendus, obsolètes ou surévalués à vérifier", "Hausse des ventes", "Baisse des prix"], 1, "Un allongement brutal de la rotation des stocks est un signal d'alerte.", 2),
  Q("Quel outil permet de voir les crédits d'un client dans les autres établissements de l'UMOA ?", ["Le RCCM", "Le Bureau d'information sur le crédit (BIC)", "La CNPS", "Le registre foncier"], 1, "Le BIC partage les informations de crédit entre établissements de l'Union.", 1),
  Q("Les non-valeurs se retranchent :", ["Du chiffre d'affaires", "Des capitaux propres pour obtenir un actif net corrigé", "Des dettes fournisseurs", "De la trésorerie"], 1, "Actif net corrigé = capitaux propres − non-valeurs (± autres corrections).", 3),
  Q("Un « bilan banque » différent du bilan déposé aux impôts doit :", ["Être préféré car plus favorable", "Alerter : seuls les états déposés et, le cas échéant, certifiés font foi", "Être ignoré", "Être additionné au bilan fiscal"], 1, "Deux jeux de comptes, c'est un problème de sincérité, donc de moralité.", 2),
 ]})

# ---------------------------------------------------------------- 4. ANALYSE FINANCIÈRE
M.append({"id": "analyse", "t": "Analyse financière et ratios", "ic": "📊", "lvl": "Intermédiaire",
 "intro": "Équilibre financier, ratios de structure, d'activité, de rentabilité et surtout capacité de remboursement.",
 "lessons": [
  L("L'équilibre financier : FR, BFR, TN", """<p>Trois grandeurs résument la santé financière :</p>
<ul><li><b>Fonds de roulement (FR)</b> = ressources stables − actif immobilisé. Il mesure la part des ressources longues qui finance le cycle d'exploitation.</li>
<li><b>Besoin en fonds de roulement (BFR)</b> = actif circulant − passif circulant. C'est l'argent immobilisé dans le cycle : stocks + créances clients − dettes fournisseurs et autres dettes d'exploitation.</li>
<li><b>Trésorerie nette (TN)</b> = trésorerie-actif − trésorerie-passif = FR − BFR.</li></ul>
<p><b>Règle d'or</b> : les emplois stables doivent être financés par des ressources stables. Un FR négatif signifie que des immobilisations sont financées par du court terme : c'est une situation dangereuse.</p>
<p>Une TN négative n'est pas forcément grave si elle correspond à un BFR saisonnier financé par des crédits de campagne ou de l'escompte. Elle l'est quand elle grossit chaque année parce que le BFR dérape ou que l'entreprise a financé un investissement avec son découvert.</p>
<p>Le <b>BFR normatif</b> s'exprime en jours de chiffre d'affaires : BFR / CA × 360. Il permet de calibrer un crédit de fonctionnement sur des bases objectives.</p>""", ["FR", "BFR", "TN"]),
  L("Ratios de structure et de liquidité", """<ul><li><b>Autonomie financière</b> = capitaux propres / total bilan. En dessous de 20 %, l'entreprise dépend fortement de ses créanciers.</li>
<li><b>Gearing (endettement)</b> = dettes financières / capitaux propres. Au-delà de 1 à 1,5 selon le secteur, la marge de manœuvre se réduit.</li>
<li><b>Endettement net</b> = (dettes financières + trésorerie-passif − trésorerie-actif) / capitaux propres.</li>
<li><b>Couverture des immobilisations</b> = ressources stables / actif immobilisé (au moins 1).</li>
<li><b>Liquidité générale</b> = (actif circulant + trésorerie-actif) / (passif circulant + trésorerie-passif). Au-dessus de 1, l'actif à court terme couvre les dettes à court terme.</li>
<li><b>Liquidité réduite</b> = (actif circulant − stocks + trésorerie-actif) / dettes à court terme. Elle enlève les stocks, moins liquides.</li></ul>
<p>Ces seuils sont des repères, pas des lois : un distributeur, une société de BTP et une industrie n'ont pas la même structure. Compare toujours avec le secteur et avec l'historique du client.</p>""", ["autonomie", "gearing", "liquidité"]),
  L("Ratios d'activité", """<p>Ils traduisent le cycle d'exploitation en jours :</p>
<ul><li><b>Délai clients</b> = créances clients / chiffre d'affaires TTC × 360. On utilise le TTC car les créances incluent la TVA (18 % au taux normal en Côte d'Ivoire). Faute d'information, on travaille en HT en le disant.</li>
<li><b>Délai fournisseurs</b> = dettes fournisseurs / achats TTC × 360.</li>
<li><b>Rotation des stocks</b> : stocks de marchandises / coût d'achat des marchandises vendues × 360 pour un commerce ; stocks / chiffre d'affaires × 360 pour une lecture globale.</li></ul>
<p>Si le délai clients s'allonge et que le délai fournisseurs raccourcit, le BFR explose : l'entreprise fait la banque de ses clients et paie ses fournisseurs comptant. C'est le scénario typique des entreprises qui travaillent avec l'État ou de grands groupes.</p>
<p>La bonne réponse n'est pas toujours un découvert : un financement des créances (escompte, avance sur marchés, affacturage) colle mieux au besoin et se rembourse tout seul.</p>""", ["délai clients", "rotation"]),
  L("Rentabilité et capacité de remboursement", """<ul><li><b>Taux de marge brute d'exploitation</b> = EBE / chiffre d'affaires.</li>
<li><b>Rentabilité financière</b> (ROE) = résultat net / capitaux propres.</li>
<li><b>Rentabilité économique</b> = résultat d'exploitation après impôt / capitaux investis.</li>
<li><b>Poids des frais financiers</b> = frais financiers / EBE. Au-delà de 30 % environ, l'entreprise travaille surtout pour ses prêteurs.</li></ul>
<p>Le cœur de l'analyse crédit, c'est la <b>capacité de remboursement</b> :</p>
<ul><li><b>Dettes financières / CAF</b> : nombre d'années de CAF nécessaires pour rembourser toutes les dettes financières. Repère courant : 3 à 4 ans au plus.</li>
<li><b>DSCR</b> (debt service coverage ratio) = flux disponible pour la dette / service de la dette (capital + intérêts) de l'année. Au-dessous de 1, l'entreprise ne peut pas payer ses échéances avec son activité. On vise souvent 1,2 à 1,5 minimum.</li>
<li><b>Annuités / CAF</b> : part de la CAF absorbée par les échéances. Au-delà de 50 à 60 %, il reste peu pour investir et absorber un choc.</li></ul>
<p>Projette toujours ces ratios <b>avec le nouveau crédit</b> et sur un scénario dégradé (baisse du chiffre d'affaires de 15 à 20 %, retard d'encaissement). Un dossier qui ne passe qu'en scénario optimiste n'est pas un bon dossier.</p>""", ["CAF", "DSCR", "capacité de remboursement"]),
 ],
 "quiz": [
  Q("Ressources stables 960, actif immobilisé 840. Le fonds de roulement vaut :", ["−120", "120", "1 800", "840"], 1, "FR = 960 − 840 = 120.", 1),
  Q("FR = 120 et BFR = 270. La trésorerie nette vaut :", ["150", "−150", "390", "0"], 1, "TN = FR − BFR = 120 − 270 = −150.", 1),
  Q("Un FR négatif signifie que :", ["L'entreprise est très rentable", "Une partie des immobilisations est financée par des ressources à court terme", "Le BFR est nul", "La trésorerie est forcément positive"], 1, "C'est une entorse à la règle de l'équilibre financier.", 2),
  Q("Dettes financières 380, CAF 180. Capacité de remboursement ?", ["0,47 an", "2,1 ans", "3,8 ans", "5,6 ans"], 1, "380 / 180 = 2,1 années de CAF.", 1),
  Q("Un DSCR de 0,9 signifie :", ["L'entreprise couvre 90 % de son service de la dette par son flux disponible : elle ne peut pas payer seule ses échéances", "L'entreprise est peu endettée", "Le taux est de 0,9 %", "Le crédit est garanti à 90 %"], 0, "En dessous de 1, il faut puiser ailleurs (trésorerie, apport, nouveau crédit) pour payer.", 2),
  Q("Pourquoi calcule-t-on le délai clients sur le chiffre d'affaires TTC ?", ["Parce que les créances clients incluent la TVA facturée", "Parce que c'est plus favorable", "Par habitude", "Parce que le HT est interdit"], 0, "Créances et chiffre d'affaires doivent être sur la même base.", 3),
  Q("Frais financiers 70, EBE 300. Poids des frais financiers ?", ["4 %", "23 %", "43 %", "70 %"], 1, "70 / 300 = 23,3 %.", 1),
  Q("Le délai clients passe de 45 à 110 jours (client État). La solution la plus adaptée est souvent :", ["Un crédit d'investissement à 7 ans", "Un financement des créances (avance sur marchés, escompte)", "Une augmentation de capital immédiate", "Rien, ça va se résorber"], 1, "On finance un besoin court lié aux créances par un produit qui se dénoue avec leur paiement.", 3),
  Q("Gearing = dettes financières / capitaux propres = 380 / 560. Résultat ?", ["0,68", "1,47", "0,37", "2,1"], 0, "380 / 560 = 0,68.", 2),
  Q("Pourquoi projeter les ratios sur un scénario dégradé ?", ["Pour faire peur au client", "Pour vérifier que le crédit reste remboursable si l'activité baisse", "Parce que la BCEAO fixe les scénarios", "Ce n'est pas utile"], 1, "Un crédit doit résister à un choc raisonnable, pas seulement au plan du client.", 2),
  Q("Liquidité générale = (AC + TA) / (PC + TP) avec AC 620, TA 30, PC 350, TP 180 :", ["1,23", "0,81", "1,77", "2,05"], 0, "650 / 530 = 1,23.", 2),
  Q("Un BFR de 270 M pour un CA de 1 820 M représente environ :", ["15 jours de CA", "53 jours de CA", "90 jours de CA", "270 jours de CA"], 1, "270 / 1 820 × 360 ≈ 53 jours.", 3),
 ]})

# ---------------------------------------------------------------- 5. TYPES DE CRÉDIT
M.append({"id": "types", "t": "Les types de crédit aux entreprises", "ic": "🏦", "lvl": "Intermédiaire",
 "intro": "Crédits de trésorerie, mobilisation de créances, engagements par signature et financements d'investissement.",
 "lessons": [
  L("Les crédits de trésorerie", """<ul><li><b>Facilité de caisse</b> : autorisation de passer débiteur quelques jours par mois, pour absorber les décalages entre décaissements (salaires, fournisseurs) et encaissements.</li>
<li><b>Découvert</b> : autorisation plus longue, pour un besoin de quelques semaines ou mois. Il doit « respirer » : un compte débiteur en permanence au plafond est un crédit déguisé, souvent le signe d'un FR insuffisant.</li>
<li><b>Crédit de campagne</b> : finance un besoin saisonnier (achat et stockage d'une récolte, préparation d'une saison commerciale). Il se rembourse avec la vente du produit financé. Exemple : achat de noix de cajou ou de cacao avant l'exportation.</li>
<li><b>Crédit spot</b> : avance de très courte durée, souvent à taux de marché, pour de grandes entreprises.</li>
<li><b>Avance sur marchandises</b> : avance garantie par des stocks, idéalement placés sous tierce détention (magasin d'un tiers qui ne libère la marchandise que sur ordre de la banque) ou par un warrant.</li></ul>
<p>Principe : un crédit court finance un besoin court et se dénoue par une rentrée identifiée. Demande toujours au client : <i>« Avec quel argent allez-vous rembourser ? »</i></p>""", ["découvert", "crédit de campagne", "facilité de caisse"]),
  L("La mobilisation de créances", """<ul><li><b>Escompte commercial</b> : la banque avance au client le montant d'effets de commerce (lettres de change, billets à ordre) non échus, moins les agios. Elle se rembourse à l'échéance auprès du débiteur de l'effet ; en cas d'impayé, elle se retourne contre son client (escompte « sauf bonne fin »). Le risque est double : le client et le tiré.</li>
<li><b>Avance sur marchés</b> : pour les entreprises titulaires de marchés publics ou privés, la banque avance une partie des factures ou décomptes. La sécurité vient du <b>nantissement du marché</b> et de la domiciliation des paiements sur le compte ouvert chez elle, notifiée au payeur.</li>
<li><b>Avance sur factures</b> : même logique pour des créances commerciales, avec cession ou nantissement de créances.</li>
<li><b>Affacturage</b> : un factor achète les créances, gère leur recouvrement et peut garantir contre l'impayé.</li></ul>
<p>Ces financements ont un avantage décisif : ils se remboursent tout seuls quand le débiteur paie. Le chargé d'affaires doit donc analyser <b>la qualité du débiteur</b> autant que celle de son client, et vérifier la réalité des créances (bons de commande, factures, attestations de service fait, décomptes visés).</p>""", ["escompte", "avance sur marchés", "nantissement de marché"]),
  L("Les engagements par signature", """<p>La banque ne décaisse rien tout de suite : elle s'engage à payer si son client ne respecte pas une obligation. Ce sont de vrais risques de crédit.</p>
<ul><li><b>Caution de soumission</b> : accompagne l'offre à un appel d'offres ; garantit que l'entreprise signera si elle est retenue.</li>
<li><b>Caution de restitution d'avance (d'acompte)</b> : garantit le remboursement de l'avance de démarrage versée par le maître d'ouvrage si les travaux ne sont pas réalisés.</li>
<li><b>Caution de bonne exécution</b> : garantit la bonne réalisation du marché.</li>
<li><b>Caution de retenue de garantie</b> : permet au titulaire de toucher la retenue (souvent quelques % des décomptes) sans attendre la réception définitive.</li>
<li><b>Cautions administratives</b> : douane (crédit d'enlèvement, admission temporaire), fiscalité.</li>
<li><b>Garantie à première demande</b> : le garant paie sur simple demande conforme, sans pouvoir opposer les exceptions du contrat de base. Les garanties internationales se réfèrent souvent aux règles uniformes de la CCI (URDG 758).</li>
<li><b>Crédit documentaire</b> : la banque de l'acheteur s'engage à payer le vendeur contre remise de documents conformes, selon les RUU 600 de la CCI. Une <b>lettre de crédit stand-by</b> joue plutôt le rôle d'une garantie de paiement.</li></ul>
<p>Avant d'émettre une caution de bonne exécution, demande-toi si l'entreprise a les moyens techniques et financiers du marché. Une caution appelée devient un crédit que personne n'a analysé.</p>""", ["caution", "garantie autonome", "crédit documentaire"]),
  L("Les financements d'investissement", """<ul><li><b>Crédit à moyen terme</b> (2 à 7 ans) : matériel, véhicules, agencements.</li>
<li><b>Crédit à long terme</b> : immobilier professionnel, grands équipements, souvent avec hypothèque.</li>
<li><b>Crédit-bail</b> : la banque ou la société de crédit-bail achète le bien et le loue à l'entreprise avec une option d'achat à la fin. Le bien reste la propriété du bailleur, ce qui est une sécurité forte. Utile quand l'apport est faible et que le bien a un marché de revente (véhicules, engins, matériel standard).</li>
<li><b>Crédit consortial ou syndiqué</b> : plusieurs banques partagent un gros financement, sous la conduite d'un chef de file ; un agent des sûretés peut porter les garanties pour le compte de tous.</li></ul>
<p>Règles de base : la <b>durée du crédit ne dépasse pas la durée de vie utile du bien</b> ; la banque finance rarement 100 % (on attend un <b>apport</b> du client, souvent 20 à 30 %) ; un <b>différé</b> d'amortissement couvre la période où l'investissement ne produit pas encore ; le décaissement se fait sur factures, directement au fournisseur.</p>""", ["crédit-bail", "moyen terme", "différé"]),
 ],
 "quiz": [
  Q("Un compte débiteur en permanence au plafond du découvert est souvent le signe :", ["D'une très bonne santé", "D'un fonds de roulement insuffisant ou d'un crédit long déguisé", "D'un excès de dépôts", "D'une erreur de la banque"], 1, "Un découvert doit varier avec l'activité ; figé au plafond, il finance du structurel.", 2),
  Q("En cas d'impayé d'un effet escompté, la banque :", ["Perd automatiquement l'argent", "Se retourne contre son client remettant (sauf bonne fin)", "Saisit le tiré sans titre", "Demande à la BCEAO de payer"], 1, "L'escompte se fait sauf bonne fin : le remettant rembourse l'effet impayé.", 1),
  Q("Quelle caution garantit le remboursement de l'avance de démarrage d'un marché ?", ["Caution de soumission", "Caution de restitution d'avance", "Caution de retenue de garantie", "Caution douanière"], 1, "Elle protège le maître d'ouvrage qui a versé l'avance.", 1),
  Q("La sécurité principale d'une avance sur marché public est :", ["Une caution personnelle du dirigeant", "Le nantissement du marché et la domiciliation des paiements", "Une hypothèque", "Un dépôt à terme"], 1, "Le payeur règle directement sur le compte domicilié, ce qui rembourse l'avance.", 2),
  Q("Le crédit documentaire est régi, au plan international, par :", ["Les URDG 758", "Les RUU 600 de la CCI", "L'AUS", "La Convention de Vienne"], 1, "RUU 600 pour le crédit documentaire ; URDG 758 pour les garanties sur demande.", 3),
  Q("Un exportateur de cajou doit acheter la récolte en mars et vend en juin. Quel crédit ?", ["Crédit immobilier", "Crédit de campagne garanti par les stocks", "Crédit-bail", "Découvert permanent"], 1, "Le crédit de campagne finance un besoin saisonnier et se dénoue par la vente.", 1),
  Q("Pourquoi le crédit-bail est-il intéressant pour la banque ?", ["Le bien reste la propriété du bailleur jusqu'à la levée de l'option", "Il est sans risque", "Il n'a pas de durée", "Il n'est pas comptabilisé"], 0, "La propriété du bien est une sûreté forte et facile à réaliser.", 2),
  Q("Règle de durée d'un crédit d'investissement :", ["Toujours 10 ans", "Ne pas dépasser la durée de vie utile du bien financé", "La plus longue possible", "La même que le découvert"], 1, "Le bien doit encore produire tant qu'il reste du crédit à rembourser.", 1),
  Q("Une garantie à première demande :", ["Permet au garant d'opposer toutes les exceptions du contrat de base", "Oblige le garant à payer sur demande conforme, sans discuter le contrat de base", "Ne peut être émise que par une personne physique", "Est un crédit de trésorerie"], 1, "C'est le principe d'autonomie de la garantie.", 3),
  Q("Pourquoi décaisser un crédit d'équipement directement au fournisseur ?", ["Pour gagner du temps", "Pour s'assurer que l'argent finance bien le bien prévu", "Parce que le client le demande toujours", "Pour éviter la TVA"], 1, "Le décaissement sur factures évite le détournement d'objet.", 1),
  Q("Un tirage de caution de bonne exécution transforme l'engagement par signature en :", ["Dépôt", "Crédit décaissé à récupérer sur le client", "Produit de commission", "Rien"], 1, "La banque paie le bénéficiaire puis doit se faire rembourser par son client.", 2),
 ]})

# ---------------------------------------------------------------- 6. ADAPTER LE CRÉDIT
M.append({"id": "adapter", "t": "Adapter le crédit à la demande du client", "ic": "🎯", "lvl": "Confirmé",
 "intro": "Passer de la demande exprimée au besoin réel, puis calibrer montant, durée, différé, échéancier et prix.",
 "lessons": [
  L("Du besoin exprimé au besoin réel", """<p>Le client demande souvent un produit (« un découvert de 150 millions ») alors qu'il a un besoin. Ton travail est de remonter au besoin :</p>
<ul><li><b>Besoin d'exploitation</b> : financer le cycle (stocks, créances). Solutions : découvert calibré sur le BFR normatif, escompte, avance sur marchés ou sur factures, crédit de campagne.</li>
<li><b>Besoin d'investissement</b> : acquérir un actif durable. Solutions : crédit moyen ou long terme, crédit-bail.</li>
<li><b>Besoin de restructuration</b> : l'entreprise a financé du long avec du court (découvert figé). Solution : consolider une partie du découvert en crédit amortissable, à condition que la capacité de remboursement le permette et que la cause soit traitée.</li>
<li><b>Besoin ponctuel</b> : un gros marché, une commande exceptionnelle. Solution : financement dédié, adossé au contrat, avec dénouement prévu.</li></ul>
<p>Pose quatre questions : <i>Pourquoi ? Combien ? Pour combien de temps ? Avec quoi remboursera-t-on ?</i> Si la quatrième réponse est floue, le dossier n'est pas prêt.</p>""", ["besoin réel", "restructuration"]),
  L("Calibrer montant, durée et échéancier", """<ul><li><b>Montant</b> : il découle du besoin chiffré (devis, BFR normatif, plan de trésorerie), moins l'apport du client. Ni plus (l'excédent part ailleurs), ni moins (le projet reste inachevé et ne produit pas).</li>
<li><b>Durée</b> : liée à la durée de vie du bien ou au cycle financé, et à la capacité de remboursement.</li>
<li><b>Différé</b> : partiel (on paie les intérêts seulement) ou total (rien pendant la période, intérêts capitalisés). Il couvre la période d'installation ou de montée en charge.</li>
<li><b>Échéancier</b> : mensuel, trimestriel, ou calé sur les rentrées (saisonnier pour un agriculteur ou un exportateur). Un échéancier mensuel pour une activité qui encaisse deux fois par an fabrique des impayés.</li>
<li><b>Mode d'amortissement</b> : annuités constantes (charge stable pour le client), amortissement constant du capital (charge dégressive, risque qui baisse plus vite pour la banque), in fine (capital en une fois, réservé à des remboursements certains).</li></ul>
<p>Teste toujours la capacité : la nouvelle échéance, ajoutée aux échéances existantes, doit rester couverte par la CAF avec une marge de sécurité (DSCR d'au moins 1,2 à 1,5 selon la politique de la banque).</p>""", ["montant", "différé", "échéancier"]),
  L("Fixer le prix", """<p>Le prix d'un crédit doit couvrir :</p>
<ul><li>le <b>coût de la ressource</b> (ce que coûte l'argent à la banque) ;</li>
<li>le <b>coût du risque</b> attendu sur ce type de client ;</li>
<li>le <b>coût des fonds propres</b> que la banque doit immobiliser (ratio de solvabilité : au moins 11,5 % des risques pondérés dans l'UMOA, coussin de conservation compris) ;</li>
<li>les <b>frais de gestion</b>, et une marge.</li></ul>
<p>Le prix se lit globalement : un taux un peu plus bas peut se justifier si le client confie tous ses flux, ses salaires, ses opérations à l'international et ses dépôts. Mais il y a un plafond légal : le <b>TEG ne doit pas dépasser le taux de l'usure</b>, 14 % pour les banques depuis le 1er juin 2026. Frais de dossier, commissions et assurances obligatoires entrent dans ce calcul.</p>""", ["prix", "TEG", "solvabilité"]),
  L("Savoir dire non, et proposer autre chose", """<p>Refuser un crédit n'est pas un échec, c'est parfois rendre service au client. Mais un bon refus propose une alternative :</p>
<ul><li>réduire le montant et augmenter l'apport ;</li>
<li>passer d'un découvert à un financement des créances qui se rembourse tout seul ;</li>
<li>remplacer un crédit moyen terme par du crédit-bail ;</li>
<li>renforcer les garanties (fonds de garantie, caution, nantissement) ;</li>
<li>attendre les comptes de l'exercice, la signature du marché, l'assainissement des arriérés fiscaux ;</li>
<li>demander une augmentation de capital ou un blocage des comptes courants d'associés.</li></ul>
<p>Rappelle-toi : <b>une garantie ne transforme pas un mauvais dossier en bon dossier</b>. Elle limite la perte, elle ne rembourse pas le crédit. Le remboursement vient de l'activité.</p>""", ["refus", "alternative"]),
 ],
 "quiz": [
  Q("Un client demande un découvert de 150 M ; l'analyse montre que son délai clients est passé à 120 jours sur des marchés publics. Meilleure réponse ?", ["Découvert de 150 M", "Avance sur marchés avec nantissement et domiciliation", "Crédit à 10 ans", "Refus sec"], 1, "Le besoin est lié à des créances identifiées : on les finance, et le paiement de l'État rembourse.", 3),
  Q("Un différé partiel signifie que pendant la période :", ["Le client ne paie rien", "Le client paie seulement les intérêts", "Le client paie double", "La banque ne compte pas d'intérêts"], 1, "Différé partiel : intérêts payés, capital différé.", 1),
  Q("Pour un planteur qui encaisse deux fois par an, l'échéancier adapté est :", ["Mensuel", "Calé sur les récoltes (semestriel ou saisonnier)", "Hebdomadaire", "In fine sur 10 ans"], 1, "L'échéance doit tomber quand l'argent rentre.", 2),
  Q("L'amortissement constant du capital, par rapport aux annuités constantes :", ["Charge croissante", "Charge dégressive et risque qui baisse plus vite", "Même charge chaque mois", "Aucun intérêt"], 1, "Le capital remboursé est identique à chaque échéance, les intérêts baissent : la charge totale diminue.", 2),
  Q("Le prix d'un crédit doit couvrir le coût de la ressource, le coût du risque, les frais de gestion et :", ["Le chiffre d'affaires du client", "Le coût des fonds propres immobilisés", "La TVA du client", "Rien d'autre"], 1, "La banque mobilise des fonds propres (ratio de solvabilité) qui doivent être rémunérés.", 3),
  Q("Minimum du ratio de solvabilité total dans l'UMOA, coussin de conservation compris :", ["8 %", "9 %", "11,5 %", "15 %"], 2, "9 % de fonds propres effectifs + 2,5 % de coussin de conservation = 11,5 %.", 3),
  Q("« Une bonne garantie compense un mauvais dossier. »", ["Vrai", "Faux : la garantie limite la perte, le remboursement vient de l'activité"], 1, "On ne prête pas sur la garantie, on prête sur la capacité de remboursement.", 1),
  Q("La consolidation d'un découvert figé en crédit amortissable est pertinente si :", ["La cause du déséquilibre est traitée et la capacité de remboursement le permet", "Le client le demande", "Le découvert est ancien", "Toujours"], 0, "Sinon on reporte le problème et le découvert se reconstitue.", 3),
  Q("Le montant d'un crédit d'investissement se calcule à partir :", ["De ce que le client souhaite", "Du coût du projet justifié moins l'apport", "Du plafond de la délégation", "Du chiffre d'affaires"], 1, "Montant = besoin chiffré (devis, factures) − apport.", 1),
  Q("Les frais de dossier entrent-ils dans le calcul du TEG ?", ["Non", "Oui, avec commissions et assurances liées à l'octroi"], 1, "Le TEG intègre tous les frais liés à l'octroi du crédit.", 2),
  Q("Annuités constantes ou amortissement constant : pour une entreprise jeune au flux encore faible, on préfère souvent :", ["L'amortissement constant, plus lourd au début", "Les annuités constantes, plus légères au début", "In fine", "Indifférent"], 1, "Les annuités constantes allègent les premières échéances par rapport à l'amortissement constant.", 4),
 ]})

# ---------------------------------------------------------------- 7. DOSSIER
M.append({"id": "dossier", "t": "Monter et défendre le dossier de crédit", "ic": "🗂️", "lvl": "Confirmé",
 "intro": "Les pièces, la note de crédit, le passage en comité et la mise en place.",
 "lessons": [
  L("Les pièces du dossier", """<p><b>Juridique :</b> statuts à jour, extrait RCCM récent, procès-verbaux de nomination des dirigeants et des pouvoirs, pièces d'identité des dirigeants et bénéficiaires effectifs, déclaration fiscale d'existence.</p>
<p><b>Financier :</b> états financiers des trois derniers exercices (avec notes annexes), situation intermédiaire si la clôture est ancienne, prévisionnel et plan de trésorerie pour un projet, relevés bancaires de toutes les banques sur 6 à 12 mois, état des engagements dans les autres banques.</p>
<p><b>Projet :</b> devis ou factures pro forma, contrats, marchés et bons de commande, étude de faisabilité pour un investissement important.</p>
<p><b>Fiscal et social :</b> attestations de régularité fiscale et de la CNPS.</p>
<p><b>Garanties :</b> titres fonciers, certificats de propriété des véhicules, rapports d'expertise, accord des cautions.</p>
<p>Consulte aussi le <b>Bureau d'information sur le crédit</b> et tes fichiers internes (incidents de paiement, contentieux). Une pièce manquante ne se « régularise pas plus tard » sans réserve écrite dans la décision.</p>""", ["pièces", "RCCM", "BIC"]),
  L("La note de crédit", """<p>Une note de crédit est un argumentaire, pas un formulaire. Le comité doit comprendre en deux minutes ce qui est demandé, pourquoi, et pourquoi c'est remboursable. Structure type :</p>
<ol><li><b>Synthèse</b> : client, demande, avis, conditions essentielles. Une demi-page.</li>
<li><b>Présentation du client</b> : historique, actionnariat, dirigeants, activité, marché, relation bancaire (ancienneté, flux confiés, rentabilité).</li>
<li><b>Objet et besoin</b> : ce qui est financé et pourquoi ce montage.</li>
<li><b>Analyse financière</b> : activité, rentabilité, structure, trésorerie, avec retraitements et tendances sur trois ans.</li>
<li><b>Capacité de remboursement</b> : projection avec le nouveau crédit et scénario dégradé.</li>
<li><b>Garanties</b> : description, valeur, décote, rang, couverture.</li>
<li><b>Risques et atténuants</b> : ce qui peut mal tourner et ce qui protège la banque.</li>
<li><b>Conformité et réglementation</b> : KYC, respect des normes de division des risques et des limites internes, TEG sous le taux de l'usure.</li>
<li><b>Avis motivé et conditions</b> : conditions suspensives (avant décaissement), conditions de fonctionnement, engagements du client (covenants).</li></ol>
<p>Écris des phrases nettes. Chaque chiffre clé doit être relié à une conclusion : « la CAF de 180 M couvre 1,9 fois les échéances projetées ».</p>""", ["note de crédit", "covenants"]),
  L("Comité, délégations et limites", """<p>Chaque banque fixe des <b>délégations</b> : au-delà d'un montant ou pour certains risques, la décision remonte à un niveau supérieur (agence, direction des engagements, comité de crédit, conseil). Le chargé d'affaires présente, la filière risques donne un avis indépendant, le comité décide.</p>
<p>La décision respecte aussi les <b>normes prudentielles</b> de l'UMOA, parmi lesquelles :</p>
<ul><li>la <b>norme de division des risques</b> : les expositions sur une même contrepartie ou un groupe de clients liés sont plafonnées à <b>25 % des fonds propres de base</b> (T1), au terme d'une période de transition ouverte en 2018 à 65 % ;</li>
<li>la limite des <b>prêts aux actionnaires, dirigeants et personnel</b> : 20 % des fonds propres effectifs ;</li>
<li>le <b>ratio de solvabilité</b> (11,5 % minimum, coussin compris) et le <b>ratio de levier</b> (3 % minimum).</li></ul>
<p>Prépare le comité : anticipe les trois questions qu'on va te poser et aie la réponse chiffrée. Un comité se gagne avant la séance.</p>""", ["comité", "délégation", "division des risques"]),
  L("Mise en place et décaissement", """<p>L'accord du comité n'est pas un décaissement. Entre les deux :</p>
<ol><li><b>Notification</b> au client des conditions acceptées.</li>
<li><b>Levée des conditions suspensives</b> : apport versé, pièces manquantes, assurances, autorisations.</li>
<li><b>Signature des contrats</b> : convention de crédit, actes de garanties.</li>
<li><b>Prise effective des garanties</b> : inscription au RCCM pour les gages et nantissements, inscription de l'hypothèque au livre foncier, cautions signées avec la mention manuscrite. Une garantie non inscrite n'est pas opposable aux tiers.</li>
<li><b>Décaissement</b> sur justificatifs, de préférence au fournisseur.</li>
<li><b>Archivage</b> et paramétrage des échéances, des alertes et des dates de renouvellement des inscriptions.</li></ol>
<p>Ensuite commence le suivi. Le meilleur moment pour éviter un contentieux, c'est avant le décaissement.</p>""", ["conditions suspensives", "décaissement"]),
 ],
 "quiz": [
  Q("Quelle partie d'une note de crédit le comité lit-il en premier ?", ["Les annexes", "La synthèse", "Les statuts", "Les relevés"], 1, "Une synthèse claire : demande, avis, conditions essentielles.", 1),
  Q("Une condition suspensive doit être levée :", ["Après le premier impayé", "Avant le décaissement", "À la fin du crédit", "Jamais"], 1, "Par définition, elle suspend le décaissement.", 1),
  Q("La norme de division des risques de l'UMOA plafonne les expositions sur une contrepartie à :", ["10 % des fonds propres", "25 % des fonds propres de base (T1)", "75 % des fonds propres effectifs", "100 % du capital"], 1, "Ramenée progressivement de 65 % (2018) à 25 % des fonds propres de base.", 3),
  Q("Prêts aux actionnaires, dirigeants et personnel : limite globale ?", ["5 %", "20 % des fonds propres effectifs", "50 %", "Aucune"], 1, "20 % des fonds propres effectifs.", 3),
  Q("Ratio de levier minimal dans l'UMOA :", ["1 %", "3 %", "8 %", "11,5 %"], 1, "3 % minimum.", 3),
  Q("Pourquoi relevés de toutes les banques ?", ["Pour voir l'ensemble des flux et des engagements du client", "Pour les archives", "Parce que c'est joli", "Pour calculer la TVA"], 0, "Un client multibancarisé peut cacher des tensions ailleurs.", 1),
  Q("Un gage non inscrit au RCCM :", ["Est opposable à tous", "N'est pas opposable aux tiers", "Est nul entre les parties", "Vaut hypothèque"], 1, "L'inscription au RCCM rend la sûreté opposable aux tiers.", 2),
  Q("Un covenant est :", ["Une commission", "Un engagement du client (ratio à respecter, information à fournir…)", "Une garantie hypothécaire", "Un taux"], 1, "Exemple : maintenir un DSCR minimum, ne pas distribuer de dividendes sans accord.", 2),
  Q("Le décaissement d'un crédit d'équipement se fait de préférence :", ["En espèces au dirigeant", "Directement au fournisseur sur facture", "Sur un compte dans une autre banque", "Sans justificatif"], 1, "Pour garantir l'affectation du crédit.", 1),
  Q("Qui donne un avis indépendant du chargé d'affaires sur le dossier ?", ["Le client", "La filière risques / engagements", "Le commissaire aux comptes", "La BCEAO"], 1, "Séparation entre l'origination et l'analyse des risques.", 2),
 ]})

# ---------------------------------------------------------------- 8. GARANTIES
M.append({"id": "garanties", "t": "Les garanties (Acte uniforme sur les sûretés)", "ic": "🛡️", "lvl": "Confirmé",
 "intro": "Sûretés personnelles et réelles selon l'AUS du 15 décembre 2010, et la façon de les évaluer.",
 "lessons": [
  L("Panorama des sûretés", """<p>L'<b>Acte uniforme portant organisation des sûretés</b> (AUS), révisé le 15 décembre 2010, organise :</p>
<ul><li>les <b>sûretés personnelles</b> : le <b>cautionnement</b> et la <b>garantie et contre-garantie autonomes</b> ;</li>
<li>les <b>sûretés mobilières</b> (art. 50) : le <b>droit de rétention</b>, la <b>propriété retenue ou cédée à titre de garantie</b>, le <b>gage</b> de meubles corporels, le <b>nantissement</b> de meubles incorporels et les <b>privilèges</b> ;</li>
<li>les <b>hypothèques</b>, sur les immeubles.</li></ul>
<p>Une sûreté personnelle donne un débiteur de plus ; une sûreté réelle donne un droit sur un bien, avec en principe un <b>droit de préférence</b> (être payé avant les autres) et un <b>droit de suite</b> (suivre le bien entre les mains d'un acquéreur).</p>
<p>L'AUS permet aussi de désigner un <b>agent des sûretés</b>, établissement de crédit ou institution financière, qui prend, inscrit, gère et réalise les sûretés pour le compte de plusieurs créanciers. C'est l'outil des crédits consortiaux.</p>""", ["AUS", "sûretés", "agent des sûretés"]),
  L("Le cautionnement et la garantie autonome", """<p><b>Cautionnement.</b> La caution s'engage à payer si le débiteur ne paie pas.</p>
<ul><li>Il ne se présume pas : il se prouve par un acte signé de la caution et du créancier, portant la <b>mention manuscrite</b> de la somme maximale garantie <b>en lettres et en chiffres</b> ; en cas de différence, les lettres l'emportent (art. 14).</li>
<li>Il est <b>réputé solidaire</b> : la caution ne peut pas exiger qu'on poursuive d'abord le débiteur, sauf si la loi ou la convention prévoit un cautionnement simple (art. 20).</li>
<li>Le créancier doit informer la caution : dans le mois qui suit la mise en demeure restée sans effet (art. 24), et dans le mois qui suit chaque semestre civil, par un état des dettes du débiteur, à peine de perdre les intérêts contractuels échus de la période (art. 25).</li></ul>
<p>Vérifie la solvabilité réelle de la caution : une caution du dirigeant qui n'a aucun patrimoine propre a surtout un effet moral (elle implique le dirigeant).</p>
<p><b>Garantie autonome</b> (art. 39 à 41). Le garant s'engage, sur instruction d'un donneur d'ordre, à payer une somme déterminée au bénéficiaire, sur première demande ou selon les modalités convenues, sans pouvoir opposer les exceptions du contrat de base. Elle ne peut pas être souscrite par une personne physique et l'écrit doit contenir des mentions obligatoires, à peine de nullité.</p>""", ["cautionnement", "mention manuscrite", "garantie autonome"]),
  L("Gages, nantissements et inscription", """<ul><li><b>Gage</b> : sur des biens meubles corporels (véhicules, matériel, stocks), avec ou sans dépossession.</li>
<li><b>Nantissement</b> : sur des biens incorporels : créances (marchés, factures), <b>compte bancaire</b>, droits d'associés et valeurs mobilières, <b>fonds de commerce</b>, propriété intellectuelle.</li>
<li>Pour le nantissement de compte bancaire, les parties fixent les conditions dans lesquelles le constituant peut encore disposer des sommes ; à la réalisation, on retient le solde créditeur à la date de réalisation (ou à l'ouverture d'une procédure collective).</li></ul>
<p><b>Publicité.</b> Gages et nantissements s'inscrivent au <b>RCCM</b>. Les parties fixent la durée de l'inscription, au plus <b>dix ans</b> (art. 58), renouvelable. Note la date d'expiration dans ton outil de suivi : une inscription périmée fait perdre le rang.</p>
<p><b>Réalisation</b> (art. 104). À défaut de paiement, le créancier peut faire vendre le bien, ou demander au juge de se le faire <b>attribuer</b> à hauteur de sa créance, selon une estimation. Le <b>pacte commissoire</b> (attribution convenue d'avance) est admis pour une somme d'argent ou des biens cotés, et pour les autres meubles si le constituant est un professionnel, avec une estimation par expert. Il est exclu pour le nantissement du fonds de commerce.</p>""", ["gage", "nantissement", "RCCM", "pacte commissoire"]),
  L("L'hypothèque et l'évaluation des garanties", """<p><b>Hypothèque</b> (art. 190 et suivants). Seuls les immeubles présents et <b>immatriculés</b> peuvent être hypothéqués (art. 192) : un terrain sans titre foncier ne se prend pas en hypothèque. L'hypothèque conventionnelle se fait par <b>acte notarié</b> ou par acte sous seing privé suivant un modèle agréé par la conservation foncière (art. 205). Elle n'est opposable aux tiers qu'après <b>inscription</b> et prend rang du jour de l'inscription (art. 206) ; l'inscription vaut au plus 30 ans, sauf renouvellement (art. 196).</p>
<p><b>Évaluer une garantie</b>, c'est estimer ce qu'elle rapportera le jour où il faudra la réaliser :</p>
<ul><li><b>valeur de réalisation</b> (vente forcée) et non valeur à neuf ou valeur d'usage ;</li>
<li><b>décote</b> selon la nature : faible pour un dépôt à terme nanti, plus forte pour un véhicule, un stock périssable ou un immeuble difficile à vendre ;</li>
<li><b>rang</b> : une hypothèque de deuxième rang ne vaut que ce qui reste après le premier créancier ;</li>
<li><b>assurance</b> du bien, avec la banque désignée bénéficiaire ;</li>
<li><b>coût et délai</b> de réalisation (frais de justice, mois ou années de procédure).</li></ul>
<p><b>Taux de couverture</b> = valeur après décote des garanties / encours garanti. En réglementation, seules certaines garanties réduisent le provisionnement d'une créance douteuse : celles admises par le dispositif prudentiel et l'hypothèque de premier rang.</p>""", ["hypothèque", "titre foncier", "décote", "couverture"]),
 ],
 "quiz": [
  Q("Selon l'AUS, le cautionnement est :", ["Réputé simple", "Réputé solidaire, sauf stipulation contraire", "Toujours nul sans notaire", "Réservé aux banques"], 1, "Art. 20 : le cautionnement est réputé solidaire.", 2),
  Q("La mention manuscrite de la caution porte sur :", ["Sa date de naissance", "La somme maximale garantie, en lettres et en chiffres", "Le taux du crédit", "Le nom du notaire"], 1, "Art. 14. En cas de différence, les lettres prévalent.", 2),
  Q("À quelle fréquence le créancier doit-il adresser à la caution un état des dettes du débiteur ?", ["Chaque mois", "Dans le mois suivant chaque semestre civil", "Chaque année", "Jamais"], 1, "Art. 25 : information semestrielle, sous peine de déchéance des intérêts de la période.", 4),
  Q("Une personne physique peut-elle souscrire une garantie autonome ?", ["Oui", "Non"], 1, "Art. 40 : la garantie autonome ne peut être souscrite par une personne physique.", 3),
  Q("Durée maximale de l'inscription d'un gage ou d'un nantissement au RCCM fixée par les parties :", ["3 ans", "5 ans", "10 ans", "30 ans"], 2, "Art. 58 : au plus dix ans, renouvelable.", 3),
  Q("Peut-on prendre une hypothèque sur un terrain sans titre foncier ?", ["Oui", "Non, seuls les immeubles immatriculés peuvent être hypothéqués"], 1, "Art. 192.", 2),
  Q("Le pacte commissoire est exclu pour :", ["Un dépôt d'argent", "Des titres cotés", "Le nantissement du fonds de commerce", "Un véhicule d'un professionnel estimé par expert"], 2, "Le fonds de commerce nanti ne peut faire l'objet d'un pacte commissoire.", 4),
  Q("La valeur à retenir pour une garantie est :", ["La valeur à neuf", "La valeur de réalisation après décote", "La valeur déclarée par le client", "Le prix d'achat"], 1, "On raisonne sur ce qu'on récupérera en vente forcée.", 1),
  Q("Une hypothèque prend rang :", ["Au jour de la signature chez le notaire", "Au jour de son inscription", "Au jour du décaissement", "Au premier impayé"], 1, "Art. 206.", 3),
  Q("L'agent des sûretés est surtout utile :", ["Pour un petit découvert", "Dans un crédit consortial avec plusieurs prêteurs", "Pour un compte épargne", "Pour un chèque"], 1, "Il porte et gère les sûretés pour l'ensemble des créanciers.", 3),
  Q("Le gage porte sur :", ["Des immeubles", "Des meubles corporels", "Des créances", "Un fonds de commerce"], 1, "Gage : biens corporels ; nantissement : biens incorporels.", 1),
  Q("Garantie de 100 M après décote pour un encours de 160 M. Taux de couverture ?", ["160 %", "62,5 %", "100 %", "37,5 %"], 1, "100 / 160 = 62,5 %.", 2),
 ]})

# ---------------------------------------------------------------- 9. RÉGLEMENTATION
M.append({"id": "prudentiel", "t": "Réglementation BCEAO utile au chargé d'affaires", "ic": "⚖️", "lvl": "Expert",
 "intro": "Classement et provisionnement des créances, normes prudentielles, taux de l'usure : ce qui change ta façon de prêter.",
 "lessons": [
  L("Le classement des créances", """<p>L'<b>instruction n°026-11-2016 de la BCEAO</b> organise la comptabilisation et l'évaluation des engagements en souffrance. Les créances en souffrance regroupent les <b>créances restructurées</b> et les <b>créances douteuses ou litigieuses</b>.</p>
<ul><li>Une créance devient <b>douteuse</b> quand elle présente un risque probable ou certain de non-recouvrement, et notamment quand elle est <b>impayée depuis plus de 90 jours</b>.</li>
<li>Ce délai est porté à <b>180 jours</b> pour les financements aux <b>PME/PMI</b>, ainsi que pour les expositions sur les États de l'UMOA et les organismes publics hors administration centrale.</li>
<li>Pour un <b>découvert</b>, le délai court dès le dépassement d'une limite notifiée ou dès un tirage sans autorisation. Un compte est aussi déclassé si ses mouvements créditeurs sur 90 jours ne couvrent pas les intérêts débiteurs.</li>
<li><b>Contagion</b> : le déclassement d'une contrepartie entraîne celui de tous ses encours et engagements hors bilan, sauf l'escompte commercial et les encours de la clientèle de détail.</li>
<li>Une <b>créance restructurée</b> a fait l'objet de concessions envers un débiteur en difficulté. Elle peut redevenir saine après un an sans impayé depuis la première échéance restructurée, puis reste deux ans dans une sous-catégorie : un nouveau retard de plus de 30 jours la renvoie en douteux.</li></ul>
<p>Au niveau de l'Union, le taux brut de dégradation du portefeuille bancaire était de <b>9,1 % en 2025</b> (4,0 % net), selon la Commission bancaire.</p>""", ["créances douteuses", "90 jours", "180 jours", "contagion"]),
  L("Le provisionnement", """<p>Une créance douteuse doit être dépréciée (provisionnée). Selon l'instruction n°026-11-2016 :</p>
<ul><li><b>Risques non couverts par une garantie éligible</b> : au moins <b>20 %</b> au transfert en douteux, <b>50 %</b> trois mois après, <b>100 %</b> neuf mois après.</li>
<li><b>Risques couverts</b> par une garantie admise par le dispositif prudentiel ou une <b>hypothèque de premier rang</b> : provisionnement facultatif les deux premières années, au moins 50 % à partir de la troisième année, 100 % à partir de la quatrième.</li>
<li>Les intérêts impayés comptabilisés en produits sont dépréciés en totalité, même si la créance est garantie.</li>
<li>Une créance douteuse non recouvrée au terme du <b>cinquième exercice</b> suivant son transfert passe en perte (irrécouvrable), avec reprise des dépréciations ; le recouvrement continue en suivi extra-comptable si les droits ne sont pas éteints.</li></ul>
<p>Conséquence pour toi : chaque impayé que tu laisses vieillir coûte directement au résultat de la banque. Et la qualité des garanties (une vraie hypothèque de premier rang inscrite) change radicalement le coût d'un défaut.</p>""", ["provisions", "hypothèque de premier rang"]),
  L("Normes prudentielles et prix", """<p>Le dispositif prudentiel de l'UMOA, aligné sur Bâle II et III depuis 2018, impose notamment :</p>
<ul><li><b>Solvabilité</b> : fonds propres de base durs (CET1) d'au moins 5 %, fonds propres de base (T1) d'au moins 6 %, fonds propres effectifs d'au moins 9 % des risques pondérés, plus un coussin de conservation de 2,5 %, soit <b>11,5 %</b> au total.</li>
<li><b>Levier</b> : au moins 3 %.</li>
<li><b>Division des risques</b> : expositions sur une même contrepartie ou un groupe lié plafonnées à 25 % des fonds propres de base.</li>
<li><b>Capital social minimum des banques</b> : relevé de 10 à <b>20 milliards de FCFA</b>, avec mise en conformité au 1er janvier 2027.</li></ul>
<p>Le dispositif définit une <b>PME/PMI</b> comme une entreprise dont le chiffre d'affaires hors taxes annuel n'excède pas <b>1 milliard de FCFA</b>. Les expositions de la <b>clientèle de détail</b> (granulaires, au plus 150 millions de FCFA par contrepartie) sont pondérées à 75 %, contre en général 100 % pour une entreprise non notée : un client mieux noté ou mieux garanti consomme moins de fonds propres.</p>
<p><b>Taux de l'usure</b> (décision n°19 du 29 décembre 2025, en vigueur le 1er juin 2026) : 14 % pour les banques, 24 % pour les établissements financiers à caractère bancaire et les SFD, exprimé en TEG.</p>""", ["solvabilité", "levier", "capital minimum", "PME"]),
 ],
 "quiz": [
  Q("Une créance ordinaire devient douteuse quand elle est impayée depuis plus de :", ["30 jours", "60 jours", "90 jours", "365 jours"], 2, "Instruction 026-11-2016 : au-delà de 90 jours.", 2),
  Q("Pour un financement à une PME/PMI, ce délai est porté à :", ["90 jours", "120 jours", "180 jours", "1 an"], 2, "180 jours pour les PME/PMI, les États de l'UMOA et les organismes publics.", 3),
  Q("Le dispositif prudentiel définit une PME/PMI par un chiffre d'affaires HT annuel d'au plus :", ["100 M FCFA", "500 M FCFA", "1 milliard FCFA", "5 milliards FCFA"], 2, "Seuil de 1 milliard de FCFA HT.", 3),
  Q("Le déclassement d'un client en douteux entraîne, en principe :", ["Le déclassement de ce seul crédit", "Le déclassement de tous ses encours et engagements hors bilan (contagion)", "Aucun effet", "La fermeture du compte"], 1, "Contagion, sauf escompte commercial et encours de la clientèle de détail.", 3),
  Q("Créance douteuse non couverte : provision minimale neuf mois après le transfert ?", ["20 %", "50 %", "75 %", "100 %"], 3, "20 % au transfert, 50 % à trois mois, 100 % à neuf mois.", 4),
  Q("Une créance couverte par une hypothèque de premier rang doit être provisionnée à 100 % :", ["Dès le transfert", "À partir de la quatrième année", "Jamais", "Après 6 mois"], 1, "Facultatif deux ans, 50 % la troisième année, 100 % à partir de la quatrième.", 4),
  Q("Une créance restructurée retourne en douteux pendant la période d'observation en cas de retard de plus de :", ["10 jours", "30 jours", "90 jours", "180 jours"], 1, "Un retard de plus de 30 jours ou une nouvelle concession la renvoie en douteux.", 4),
  Q("Capital social minimum des banques de l'UMOA à atteindre au 1er janvier 2027 :", ["5 milliards", "10 milliards", "20 milliards", "50 milliards"], 2, "Relevé de 10 à 20 milliards de FCFA.", 3),
  Q("Pondération des expositions de la clientèle de détail dans le dispositif prudentiel :", ["20 %", "50 %", "75 %", "150 %"], 2, "75 % pour les expositions granulaires de faible montant.", 4),
  Q("Pour un découvert, le délai d'impayé commence à courir :", ["À la fin de l'année", "Dès le dépassement d'une limite notifiée ou un tirage non autorisé", "Au bout de 6 mois", "À la demande du client"], 1, "Instruction 026-11-2016.", 4),
  Q("Taux brut de dégradation du portefeuille bancaire de l'UMOA en 2025 :", ["2,5 %", "9,1 %", "15 %", "21 %"], 1, "9,1 % brut et 4,0 % net selon la Commission bancaire.", 4),
 ]})

# ---------------------------------------------------------------- 10. SUIVI
M.append({"id": "suivi", "t": "Suivre ses engagements et détecter les alertes", "ic": "🚨", "lvl": "Confirmé",
 "intro": "Les signaux faibles, la revue annuelle et la réaction rapide qui évite le contentieux.",
 "lessons": [
  L("Les signaux d'alerte", """<p>Un défaut se prépare des mois à l'avance. Les signaux à guetter :</p>
<ul><li><b>Sur le compte</b> : baisse des mouvements créditeurs, découvert figé au plafond, dépassements répétés, chèques ou effets impayés, prélèvements rejetés.</li>
<li><b>Sur les échéances</b> : retards de quelques jours qui s'allongent, demandes de report.</li>
<li><b>Sur l'entreprise</b> : départ d'un associé ou du directeur financier, conflit entre associés, perte d'un gros client, retard de dépôt des comptes, arriérés fiscaux ou CNPS, litiges.</li>
<li><b>Sur le secteur</b> : chute des prix d'une matière première, nouvelle réglementation, retards de paiement de l'État.</li>
<li><b>Dans le comportement</b> : dirigeant qui ne répond plus, rendez-vous annulés, informations qui n'arrivent pas.</li></ul>
<p>Garde une <b>liste de surveillance</b> (watch list) et revois ces clients chaque mois.</p>""", ["alertes", "watch list"]),
  L("La revue annuelle et la réaction rapide", """<p>Chaque ligne de crédit court terme se renouvelle après une <b>revue annuelle</b> : nouveaux états financiers, flux confiés, utilisation des lignes, incidents, état des garanties (inscriptions à renouveler, assurances), respect des covenants.</p>
<p>Dès le premier impayé, la règle est simple : <b>appeler le jour même</b>, comprendre la cause, obtenir un engagement daté, écrire. Un retard technique se règle en quelques jours ; un vrai problème se traite mieux à 15 jours qu'à 150.</p>
<p>Si les difficultés sont durables, on peut envisager une <b>restructuration</b> (allongement, différé, rééchelonnement) en échange d'efforts du client : apport, garanties supplémentaires, cession d'actifs non stratégiques. Rappelle-toi qu'une créance restructurée reste suivie en sous-catégorie et retourne en douteux au moindre retard de plus de 30 jours.</p>""", ["revue annuelle", "restructuration"]),
 ],
 "quiz": [
  Q("Premier réflexe au premier impayé :", ["Attendre 90 jours", "Appeler le client le jour même et comprendre la cause", "Saisir le compte", "Clôturer le compte"], 1, "La réactivité est la meilleure arme du recouvrement.", 1),
  Q("Lequel est un signal d'alerte ?", ["Hausse des mouvements créditeurs", "Découvert figé au plafond et chèques impayés", "Dépôt des comptes à temps", "Nouveau gros client"], 1, "Un compte qui ne respire plus annonce des tensions.", 1),
  Q("Que vérifie-t-on dans une revue annuelle ?", ["Uniquement le taux", "États financiers, utilisation des lignes, incidents, garanties et covenants", "Seulement l'adresse", "La météo"], 1, "La revue annuelle reprend l'ensemble de la relation.", 2),
  Q("Pourquoi suivre les dates d'expiration des inscriptions au RCCM ?", ["Pour la statistique", "Parce qu'une inscription périmée fait perdre le rang de la sûreté", "C'est inutile", "Pour l'impôt"], 1, "L'inscription a une durée limitée (au plus dix ans) et doit être renouvelée.", 2),
  Q("En échange d'une restructuration, on demande au client :", ["Rien", "Des efforts : apport, garanties, cession d'actifs, information", "Un nouveau compte", "De changer de banque"], 1, "La restructuration n'est pas un cadeau : chacun fait un pas.", 3),
  Q("Le départ brutal du directeur financier d'un client :", ["N'a aucune importance", "Est un signal d'alerte qui justifie un échange avec le dirigeant", "Améliore la note", "Est un motif de saisie"], 1, "C'est un signal faible à investiguer.", 2),
 ]})

# ---------------------------------------------------------------- 11. RECOUVREMENT
M.append({"id": "recouvrement", "t": "Le recouvrement amiable et judiciaire", "ic": "⚡", "lvl": "Expert",
 "intro": "Du coup de téléphone à la saisie : l'amiable, l'AUPSRVE de 2023, la réalisation des sûretés et les procédures collectives.",
 "lessons": [
  L("Le recouvrement amiable", """<p>L'amiable est plus rapide, moins coûteux et préserve parfois la relation. Les étapes :</p>
<ol><li><b>Relance</b> téléphonique puis écrite dès le premier retard.</li>
<li><b>Rendez-vous</b> avec le dirigeant pour comprendre la situation réelle (trésorerie, carnet de commandes, créances à encaisser).</li>
<li><b>Mise en demeure</b> écrite, qui fait courir les intérêts de retard et prépare la suite. Pense à en informer les cautions dans le mois (AUS, art. 24).</li>
<li><b>Plan d'apurement</b> ou protocole d'accord : montant, échéances datées, garanties complémentaires, clause de déchéance du terme en cas de non-respect.</li>
<li><b>Solutions de sortie</b> : vente amiable d'un actif, cession du fonds, dation en paiement (le débiteur cède un bien en paiement), apport d'un associé.</li></ol>
<p>Un protocole sans échéance datée ni sanction n'est qu'une promesse. Et le temps joue contre la banque : provisionnement, dégradation des actifs, départ des autres créanciers plus rapides.</p>""", ["mise en demeure", "plan d'apurement", "dation"]),
  L("Les procédures simplifiées et les saisies (AUPSRVE 2023)", """<p>Le nouvel <b>Acte uniforme portant organisation des procédures simplifiées de recouvrement et des voies d'exécution</b> a été adopté le 17 octobre 2023 à Kinshasa et publié au Journal officiel de l'OHADA le 15 novembre 2023 ; il s'applique aux procédures engagées après son entrée en vigueur (février 2024), les procédures antérieures restant soumises au texte de 1998.</p>
<p><b>L'injonction de payer</b> permet d'obtenir rapidement un titre exécutoire pour une créance certaine, liquide et exigible d'origine contractuelle (ou née d'un effet de commerce ou d'un chèque sans provision). La réforme accélère la procédure : le juge examine la requête dans un délai de 3 jours ; le débiteur dispose de <b>10 jours</b> pour faire opposition (contre 15 auparavant) ; une tentative de conciliation est enfermée dans 15 jours ; le délai d'appel est ramené à <b>15 jours</b> (contre 30).</p>
<p><b>Les saisies</b> :</p>
<ul><li><b>saisie conservatoire</b> : bloque un bien ou des fonds avant même d'avoir un titre, pour éviter que le débiteur organise son insolvabilité ;</li>
<li><b>saisie-attribution</b> des créances : appréhende les sommes dues au débiteur par un tiers (souvent ses comptes bancaires) ;</li>
<li><b>saisie-vente</b> des meubles corporels ;</li>
<li><b>saisie immobilière</b> ;</li>
<li>nouveautés de 2023 : <b>saisie de la monnaie électronique</b> (comptes de paiement mobile), saisie du <b>fonds de commerce</b> (vente amiable, ou aux enchères à défaut de vente amiable dans les 15 jours), signification électronique des actes sous conditions.</li></ul>""", ["AUPSRVE", "injonction de payer", "saisie-attribution"]),
  L("Réaliser les sûretés", """<ul><li><b>Caution</b> : mise en demeure du débiteur, information de la caution, puis appel de la caution. Le cautionnement étant réputé solidaire, la banque peut la poursuivre sans attendre d'avoir épuisé les recours contre le débiteur.</li>
<li><b>Garantie autonome</b> : demande de paiement conforme aux termes de la garantie.</li>
<li><b>Gage et nantissement</b> : vente forcée, attribution judiciaire, ou pacte commissoire quand il est permis (AUS, art. 104).</li>
<li><b>Nantissement de compte</b> : appréhension du solde créditeur.</li>
<li><b>Hypothèque</b> : saisie immobilière, avec ses délais et ses frais. C'est souvent long : intègre ce délai dans ton évaluation de la garantie.</li></ul>
<p>Avant d'agir, fais l'inventaire : quelles sûretés, quel rang, inscriptions encore valides, valeur actuelle, autres créanciers. Agir vite avec le bon outil vaut mieux qu'une procédure lourde sur une garantie fragile.</p>""", ["réalisation", "appel de caution"]),
  L("Les procédures collectives (AUPCAP 2015)", """<p>L'<b>Acte uniforme portant organisation des procédures collectives d'apurement du passif</b>, révisé le 10 septembre 2015, prévoit :</p>
<ul><li>la <b>conciliation</b> : procédure confidentielle et consensuelle, avec un conciliateur, avant la cessation des paiements ;</li>
<li>la <b>médiation</b>, que toute entreprise peut demander avant la cessation des paiements ;</li>
<li>le <b>règlement préventif</b> : pour éviter la cessation des paiements, par un concordat préventif ;</li>
<li>le <b>redressement judiciaire</b> : pour un débiteur en cessation des paiements dont la situation n'est pas irrémédiablement compromise, par un concordat de redressement ;</li>
<li>la <b>liquidation des biens</b> : quand la situation est irrémédiablement compromise ;</li>
<li>des <b>procédures simplifiées</b> pour les petites entreprises.</li></ul>
<p>La <b>cessation des paiements</b> est l'état où le débiteur ne peut pas faire face à son passif exigible avec son actif disponible (en tenant compte des réserves de crédit ou des délais accordés par les créanciers).</p>
<p>Pour la banque, l'ouverture d'une procédure collective change tout : suspension des poursuites individuelles, obligation de <b>produire (déclarer) sa créance</b> dans les délais auprès du syndic, sort des sûretés fixé par l'Acte uniforme. Surveille les publications et déclare vite.</p>""", ["AUPCAP", "cessation des paiements", "production des créances"]),
 ],
 "quiz": [
  Q("Dans le nouvel AUPSRVE, le délai d'opposition à une injonction de payer est de :", ["8 jours", "10 jours", "15 jours", "30 jours"], 1, "Ramené de 15 à 10 jours.", 3),
  Q("Le délai d'appel contre la décision rendue sur opposition est désormais de :", ["15 jours", "30 jours", "2 mois", "1 an"], 0, "Ramené de 30 à 15 jours.", 4),
  Q("Quelle saisie permet de bloquer des fonds avant d'avoir un titre exécutoire ?", ["Saisie-vente", "Saisie conservatoire", "Saisie immobilière", "Saisie-attribution"], 1, "La saisie conservatoire protège la créance en attendant le titre.", 2),
  Q("Nouveauté de l'AUPSRVE 2023 :", ["Suppression des saisies", "Saisie de la monnaie électronique (comptes de paiement mobile)", "Interdiction de l'injonction de payer", "Suppression des huissiers"], 1, "La monnaie électronique devient saisissable.", 3),
  Q("Une dation en paiement, c'est :", ["Un don à la banque", "La remise d'un bien par le débiteur en paiement de sa dette", "Un crédit nouveau", "Une saisie"], 1, "Le débiteur se libère en cédant un bien accepté par le créancier.", 2),
  Q("La cessation des paiements selon l'AUPCAP :", ["Impossibilité de faire face au passif exigible avec l'actif disponible", "Résultat négatif", "Capitaux propres négatifs", "Retard d'un mois sur une facture"], 0, "Définition de l'AUPCAP, art. 1-3.", 3),
  Q("Procédure collective pour un débiteur en cessation des paiements dont la situation n'est pas irrémédiablement compromise :", ["Liquidation des biens", "Redressement judiciaire", "Conciliation", "Injonction de payer"], 1, "Le redressement judiciaire aboutit à un concordat de redressement.", 2),
  Q("À l'ouverture d'une procédure collective, la banque doit surtout :", ["Saisir immédiatement tous les biens", "Produire (déclarer) sa créance dans les délais", "Attendre la fin", "Refaire un crédit"], 1, "Les poursuites individuelles sont suspendues ; il faut déclarer sa créance.", 2),
  Q("La conciliation intervient :", ["Après la liquidation", "Avant la cessation des paiements, de façon confidentielle", "Seulement pour les particuliers", "Devant la BCEAO"], 1, "C'est un outil de prévention.", 3),
  Q("Un protocole d'accord efficace contient :", ["Une promesse orale", "Des échéances datées et une clause de déchéance du terme", "Aucune date", "Une remise totale de dette"], 1, "Sans dates ni sanction, le protocole ne protège rien.", 1),
  Q("Les procédures engagées avant l'entrée en vigueur du nouvel AUPSRVE restent régies par :", ["Le nouveau texte", "Le texte du 10 avril 1998", "Le Code civil", "Le droit français"], 1, "Les procédures antérieures restent soumises à la version de 1998.", 4),
 ]})

# ---------------------------------------------------------------- CAS PRATIQUES (fictifs)
CASES = [
 {"id": "c1", "t": "Le Bon Pain d'Adjamé : un four neuf", "lvl": "Débutant", "mod": "adapter",
  "ctx": "<p>SARL de boulangerie-pâtisserie, 9 ans d'existence, 22 salariés. Chiffre d'affaires 2025 : 310 M FCFA ; EBE : 46 M ; CAF : 38 M ; dettes financières : 12 M (un véhicule de livraison). Le gérant veut un four à sole et un pétrin pour 45 M (devis du fournisseur), et propose d'apporter 5 M. Le compte est chez toi depuis 6 ans, flux confiés environ 85 % du CA, aucun incident.</p>",
  "qs": ["Quel est le besoin réel et quel type de financement proposes-tu ?", "Quel apport demandes-tu et pourquoi ?", "Calcule l'échéance mensuelle pour 36 M sur 4 ans à 9 % (annuités constantes) et juge la capacité de remboursement.", "Quelles garanties retiens-tu ?"],
  "sol": "<p><b>Besoin</b> : investissement productif (four + pétrin), durée de vie de 7 à 10 ans. Crédit moyen terme ou crédit-bail si le matériel a un marché de revente.</p><p><b>Apport</b> : 5 M représente 11 %. Vise 20 % (9 M) pour impliquer le gérant ; le crédit devient 36 M.</p><p><b>Échéance</b> : 36 M sur 48 mois à 9 % → environ 0,896 M par mois, soit 10,75 M par an. Avec le véhicule, le service de la dette reste autour de 15 M face à une CAF de 38 M : DSCR proche de 2,5, très confortable. Même avec une baisse de 20 % de la CAF, la couverture reste supérieure à 2.</p><p><b>Garanties</b> : gage du matériel (ou propriété du bailleur en crédit-bail), domiciliation des recettes, caution du gérant, assurance du matériel. Pas besoin d'hypothèque pour ce montant au regard de la capacité.</p>"},
 {"id": "c2", "t": "Agro-Cajou Korhogo : la campagne d'anacarde", "lvl": "Confirmé", "mod": "types",
  "ctx": "<p>SA de collecte et d'exportation de noix de cajou. Elle veut acheter 1 500 tonnes entre mars et mai, pour un coût rendu magasin de 600 M FCFA, et les vendre à un acheteur étranger en juin-juillet. Elle a un contrat de vente signé pour 1 000 tonnes. Fonds propres : 420 M. L'an dernier, 200 tonnes ont été vendues avec trois mois de retard à cause d'une baisse des cours.</p>",
  "qs": ["Quel crédit proposes-tu et sur quelle base de calcul ?", "Comment sécurises-tu les stocks ?", "Comment organises-tu le dénouement ?", "Quels risques spécifiques identifies-tu et comment les atténuer ?"],
  "sol": "<p><b>Crédit</b> : crédit de campagne, d'une durée calée sur le cycle (6 à 7 mois au plus). Base : les tonnages couverts par un contrat ferme (1 000 t) en priorité, avec une quotité (par exemple 70 à 80 % de la valeur du stock), le reste par les fonds propres.</p><p><b>Stocks</b> : magasin sous tierce détention (un tiers détenteur agréé qui ne libère les sacs que sur bon de la banque), gage des stocks inscrit au RCCM, contrôle qualité, assurance incendie et vol au profit de la banque, inventaires périodiques.</p><p><b>Dénouement</b> : domiciliation du contrat d'exportation et du paiement chez toi, idéalement par crédit documentaire ou encaissement documentaire ; chaque libération de stock correspond à un remboursement.</p><p><b>Risques</b> : chute des cours (marge de sécurité dans la quotité, contrats fermes), qualité (contrôle), stockage (tierce détention), retard d'exportation (date butoir et revue mensuelle). Le précédent des 200 tonnes justifie une quotité prudente sur la partie non contractée.</p>"},
 {"id": "c3", "t": "Bâtir Plus : le marché de 900 millions", "lvl": "Confirmé", "mod": "types",
  "ctx": "<p>SARL de BTP, CA 2025 : 1,4 milliard. Elle soumissionne à un marché public de construction de 900 M FCFA sur 14 mois. Le maître d'ouvrage verse une avance de démarrage de 20 % contre caution, retient 5 % sur chaque décompte et paie en moyenne à 90 jours. Fonds propres : 260 M. Elle exécute déjà deux autres chantiers.</p>",
  "qs": ["Liste les engagements par signature nécessaires, dans l'ordre chronologique.", "Quel financement de trésorerie proposes-tu pendant le chantier ?", "Quelles garanties et quels contrôles mets-tu en place ?", "Quel est ton principal point de vigilance ?"],
  "sol": "<p><b>Engagements</b> : caution de soumission (dépôt de l'offre) → caution de restitution d'avance de démarrage (180 M) → caution de bonne exécution → caution de retenue de garantie pour toucher les 5 % retenus avant la réception définitive.</p><p><b>Trésorerie</b> : avance sur marché sur les décomptes visés (quotité de 70 à 80 %), complétée si besoin par un découvert calibré sur le BFR du chantier (dépenses engagées avant paiement à 90 jours).</p><p><b>Garanties et contrôles</b> : nantissement du marché, domiciliation irrévocable des paiements notifiée au payeur, suivi de l'avancement (décomptes, visites de chantier), contre-garantie si possible, caution des associés.</p><p><b>Vigilance</b> : la capacité technique et financière à mener trois chantiers en même temps. Une caution de bonne exécution appelée deviendrait un crédit non analysé. Vérifie le plan de charge et les références de l'entreprise.</p>"},
 {"id": "c4", "t": "Pharma-Sud : un découvert qui cache autre chose", "lvl": "Confirmé", "mod": "analyse",
  "ctx": "<p>Distributeur de produits pharmaceutiques. CA 2024 : 2,1 milliards ; CA 2025 : 2,3 milliards. Créances clients : 290 M en 2024, 520 M en 2025 (cliniques et hôpitaux publics). Fournisseurs : 330 M puis 250 M (le principal laboratoire a réduit ses délais). Stocks stables. Le dirigeant demande de porter le découvert de 100 à 250 M.</p>",
  "qs": ["Calcule l'évolution du délai clients (HT, 360 jours) et du délai fournisseurs relatif au CA.", "Explique l'origine du besoin.", "Quelle solution proposes-tu au lieu d'un simple découvert ?", "Quelles conditions poses-tu ?"],
  "sol": "<p><b>Délais</b> : clients 290/2 100 × 360 ≈ 50 jours → 520/2 300 × 360 ≈ 81 jours. Fournisseurs rapportés au CA : 330/2 100 × 360 ≈ 57 jours → 250/2 300 × 360 ≈ 39 jours.</p><p><b>Origine</b> : un effet ciseau sur le BFR (clients qui paient plus tard, fournisseurs payés plus tôt) de l'ordre de 300 M, alors que l'activité ne progresse que de 10 %. Le besoin n'est pas un besoin de trésorerie générale mais un besoin lié à des créances identifiées.</p><p><b>Solution</b> : mobilisation des créances (escompte ou avance sur factures avec cession ou nantissement de créances sur les débiteurs solvables), maintien du découvert à un niveau calibré pour les décalages courants. Analyse des débiteurs publics (délais réels de paiement).</p><p><b>Conditions</b> : balance âgée des créances chaque mois, domiciliation des règlements, plan de relance des créances de plus de 90 jours, négociation avec le laboratoire, limitation des dividendes.</p>"},
 {"id": "c5", "t": "Translog Yopougon : quatre échéances impayées", "lvl": "Expert", "mod": "recouvrement",
  "ctx": "<p>PME de transport (CA 2025 : 640 M FCFA). Crédit d'équipement de 180 M pour 6 camions, encours 120 M, 4 échéances mensuelles impayées (environ 125 jours de retard sur la plus ancienne). Garanties : gage des 6 camions inscrit au RCCM il y a 3 ans, caution solidaire du gérant (avec patrimoine immobilier titré). Le gérant explique qu'un client minier ne le paie plus depuis 5 mois. Deux camions sont immobilisés en panne.</p>",
  "qs": ["Comment se classe la créance au regard de l'instruction 026-11-2016 ?", "Quelles actions amiables engages-tu immédiatement ?", "Si l'amiable échoue, quelles procédures et dans quel ordre ?", "Quelles obligations ne dois-tu pas oublier envers la caution ?"],
  "sol": "<p><b>Classement</b> : financement à une PME/PMI (CA inférieur à 1 milliard HT), le seuil de déclassement en douteux est de 180 jours d'impayé et non 90. Avec 125 jours, la créance reste pour l'instant hors douteux au titre du seul critère d'ancienneté, mais le risque est avéré : si la situation laisse craindre une perte probable, elle doit être déclassée sans attendre. Les provisions suivront le calendrier de l'instruction.</p><p><b>Amiable</b> : rendez-vous immédiat, état des créances sur le client minier (et cession ou nantissement de cette créance à ton profit), plan d'apurement daté, réparation ou vente amiable des camions en panne, mise en demeure écrite.</p><p><b>Judiciaire</b> : saisie conservatoire sur les comptes et la créance du client minier si risque de dissipation ; injonction de payer pour obtenir un titre (opposition 10 jours) ; réalisation du gage sur les camions (vente forcée ou attribution judiciaire) ; appel de la caution solidaire, sans obligation de poursuivre d'abord la société.</p><p><b>Caution</b> : l'informer dans le mois suivant la mise en demeure restée sans effet (art. 24) et vérifier que l'information semestrielle a été faite (art. 25), sinon la banque perd les intérêts contractuels des périodes concernées.</p>"},
]

# ---------------------------------------------------------------- DÉPOUILLEMENT (fictif)
EXERCISES = [
 {"id": "x1", "t": "Distrimax SARL (négoce)", "lvl": "Débutant",
  "ctx": "Distributeur de produits alimentaires. Montants en millions de FCFA, exercice 2025.",
  "bilan": {"actif": [["Actif immobilisé", 180], ["Stocks de marchandises", 160], ["Créances clients", 190], ["Autres créances", 20], ["Trésorerie-actif", 15]],
            "passif": [["Capital", 100], ["Réserves", 73], ["Résultat net", 27], ["Emprunts et dettes financières", 90], ["Fournisseurs", 150], ["Dettes fiscales et sociales", 25], ["Autres dettes", 10], ["Trésorerie-passif (découvert)", 90]]},
  "cr": [["Ventes de marchandises", 950], ["Achats de marchandises", -720], ["Variation de stocks de marchandises", 20], ["Autres achats", -15], ["Transports", -20], ["Services extérieurs", -35], ["Impôts et taxes", -8], ["Autres charges", -2], ["Charges de personnel", -90], ["Dotations aux amortissements", -25], ["Frais financiers", -18], ["Impôt sur le résultat", -10]],
  "steps": [
   {"k": "MC", "t": "Marge commerciale", "v": 250, "h": "Ventes − achats ± variation de stocks : 950 − 720 + 20."},
   {"k": "VA", "t": "Valeur ajoutée", "v": 170, "h": "Marge − autres achats − transports − services extérieurs − impôts et taxes − autres charges : 250 − 80."},
   {"k": "EBE", "t": "Excédent brut d'exploitation", "v": 80, "h": "VA − charges de personnel : 170 − 90."},
   {"k": "RE", "t": "Résultat d'exploitation", "v": 55, "h": "EBE − dotations : 80 − 25."},
   {"k": "RN", "t": "Résultat net", "v": 27, "h": "55 − 18 (frais financiers) − 10 (impôt). On retrouve le résultat du bilan."},
   {"k": "CAF", "t": "CAF (méthode additive)", "v": 52, "h": "Résultat net + dotations : 27 + 25."},
   {"k": "FR", "t": "Fonds de roulement", "v": 110, "h": "Ressources stables (200 + 90) − actif immobilisé 180."},
   {"k": "BFR", "t": "Besoin en fonds de roulement", "v": 185, "h": "Actif circulant (160 + 190 + 20) − passif circulant (150 + 25 + 10)."},
   {"k": "TN", "t": "Trésorerie nette", "v": -75, "h": "15 − 90, ou FR − BFR = 110 − 185."},
   {"k": "DCL", "t": "Délai clients (jours, base HT)", "v": 72, "h": "190 / 950 × 360."},
   {"k": "DFO", "t": "Délai fournisseurs (jours, sur achats de marchandises HT)", "v": 75, "h": "150 / 720 × 360."},
   {"k": "DFCAF", "t": "Dettes financières / CAF (années)", "v": 1.73, "h": "90 / 52."}],
  "verdict": "<p>Entreprise rentable (EBE de 8,4 % du CA) et peu endettée à moyen terme (1,7 an de CAF). Le point faible est la trésorerie : le BFR (185, soit 70 jours de CA) dépasse le fonds de roulement, d'où un découvert de 90. Les clients paient à 72 jours alors que les fournisseurs sont payés à 75 jours : le cycle est presque équilibré, c'est le stock (environ 82 jours d'achats consommés) qui pèse. Avant d'augmenter le découvert, on travaille la rotation des stocks et on envisage une consolidation partielle si le découvert ne respire plus.</p>"},
 {"id": "x2", "t": "Socival SA (agroalimentaire)", "lvl": "Confirmé",
  "ctx": "Fabricant de jus et boissons. Montants en millions de FCFA, exercice 2025. La société demande un crédit d'investissement de 300 M sur 5 ans pour une ligne d'embouteillage.",
  "bilan": {"actif": [["Immobilisations incorporelles", 20], ["Immobilisations corporelles", 780], ["Immobilisations financières", 40], ["Actif circulant HAO", 10], ["Stocks", 260], ["Créances clients", 310], ["Autres créances", 40], ["Trésorerie-actif", 30]],
            "passif": [["Capital", 300], ["Réserves", 180], ["Report à nouveau", 20], ["Résultat net", 60], ["Emprunts et dettes financières", 380], ["Provisions pour risques et charges", 20], ["Passif circulant HAO", 5], ["Fournisseurs", 240], ["Dettes fiscales et sociales", 70], ["Autres dettes", 35], ["Trésorerie-passif", 180]]},
  "cr": [["Ventes de produits fabriqués", 1800], ["Produits accessoires", 20], ["Production stockée", 10], ["Achats consommés de matières", -880], ["Autres achats", -120], ["Transports", -40], ["Services extérieurs", -110], ["Impôts et taxes", -30], ["Autres charges", -10], ["Charges de personnel", -340], ["Dotations aux amortissements et provisions", -130], ["Reprises de provisions", 10], ["Revenus financiers", 5], ["Frais financiers", -70], ["Produits HAO", 15], ["Charges HAO", -25], ["Impôt sur le résultat", -45]],
  "steps": [
   {"k": "CA", "t": "Chiffre d'affaires", "v": 1820, "h": "Ventes de produits fabriqués + produits accessoires."},
   {"k": "VA", "t": "Valeur ajoutée", "v": 640, "h": "(1 820 + 10) − (880 + 120 + 40 + 110 + 30 + 10)."},
   {"k": "EBE", "t": "Excédent brut d'exploitation", "v": 300, "h": "640 − 340."},
   {"k": "RE", "t": "Résultat d'exploitation", "v": 180, "h": "300 − 130 + 10."},
   {"k": "RAO", "t": "Résultat des activités ordinaires", "v": 115, "h": "180 + 5 − 70."},
   {"k": "RN", "t": "Résultat net", "v": 60, "h": "115 + (15 − 25) − 45."},
   {"k": "CAF", "t": "CAF", "v": 180, "h": "60 + 130 − 10 (les éléments HAO sont ici supposés monétaires)."},
   {"k": "FR", "t": "Fonds de roulement", "v": 120, "h": "Ressources stables (560 + 400) − actif immobilisé 840."},
   {"k": "BFR", "t": "BFR", "v": 270, "h": "(10 + 260 + 310 + 40) − (5 + 240 + 70 + 35)."},
   {"k": "TN", "t": "Trésorerie nette", "v": -150, "h": "30 − 180."},
   {"k": "AUT", "t": "Autonomie financière (%)", "v": 37.6, "h": "Capitaux propres 560 / total bilan 1 490."},
   {"k": "DFCAF", "t": "Dettes financières / CAF (années)", "v": 2.11, "h": "380 / 180."},
   {"k": "FFEBE", "t": "Frais financiers / EBE (%)", "v": 23.3, "h": "70 / 300."},
   {"k": "DCL", "t": "Délai clients (jours, base HT)", "v": 61.3, "h": "310 / 1 820 × 360."},
   {"k": "DFX", "t": "Dettes financières / CAF après le nouveau crédit (années, CAF inchangée)", "v": 3.78, "h": "(380 + 300) / 180."}],
  "verdict": "<p>Socival est rentable (EBE de 16,5 % du CA) et raisonnablement capitalisée (37,6 % d'autonomie). Sa trésorerie est tendue : un BFR de 270 (53 jours de CA) n'est couvert qu'à moitié par le fonds de roulement, d'où 180 de découverts. Avec 300 M de plus, la dette financière atteindrait 3,8 années de CAF si la nouvelle ligne n'apportait rien : on est à la limite haute. Le dossier tient si l'étude démontre un gain d'EBE (par exemple + 60 M), si l'apport en fonds propres est d'au moins 20 à 30 % du projet, et si l'on traite en parallèle la trésorerie (financement des créances clients). Garanties : nantissement ou gage du matériel, hypothèque sur l'usine si titrée, domiciliation des ventes.</p>"},
]

# ---------------------------------------------------------------- GLOSSAIRE
GLOSS = [
 ["Agent des sûretés", "Établissement qui prend, inscrit, gère et réalise les sûretés pour le compte de plusieurs créanciers (AUS)."],
 ["AUPCAP", "Acte uniforme OHADA portant organisation des procédures collectives d'apurement du passif (révisé le 10 septembre 2015)."],
 ["AUPSRVE", "Acte uniforme OHADA portant organisation des procédures simplifiées de recouvrement et des voies d'exécution (nouveau texte du 17 octobre 2023)."],
 ["AUS", "Acte uniforme OHADA portant organisation des sûretés (15 décembre 2010)."],
 ["BFR", "Besoin en fonds de roulement : actif circulant moins passif circulant. L'argent immobilisé dans le cycle d'exploitation."],
 ["BIC", "Bureau d'information sur le crédit : partage, entre établissements de l'UMOA, des données sur les crédits et le comportement de paiement des emprunteurs."],
 ["CAF", "Capacité d'autofinancement : trésorerie potentielle dégagée par l'activité sur l'exercice, source du remboursement."],
 ["Caution de bonne exécution", "Engagement de la banque garantissant la bonne réalisation d'un marché."],
 ["Cessation des paiements", "Impossibilité de faire face au passif exigible avec l'actif disponible (AUPCAP)."],
 ["Contagion", "Déclassement de tous les encours d'une contrepartie quand l'un d'eux devient douteux (sauf escompte et clientèle de détail)."],
 ["Covenant", "Engagement contractuel du client (ratio à respecter, information à fournir, limite de dividendes)."],
 ["Crédit de campagne", "Crédit court terme qui finance un besoin saisonnier et se rembourse par la vente du produit financé."],
 ["Crédit documentaire", "Engagement de la banque de l'acheteur de payer le vendeur contre des documents conformes (RUU 600 de la CCI)."],
 ["Crédit-bail", "Location d'un bien acheté par le bailleur, avec option d'achat en fin de contrat."],
 ["Dation en paiement", "Remise d'un bien par le débiteur pour éteindre sa dette, avec l'accord du créancier."],
 ["Différé", "Période en début de crédit sans remboursement du capital (partiel : intérêts payés ; total : rien n'est payé)."],
 ["DSCR", "Debt service coverage ratio : flux disponible pour la dette divisé par le service de la dette de la période."],
 ["EBE", "Excédent brut d'exploitation (XD) : valeur ajoutée moins charges de personnel."],
 ["Escompte", "Avance du montant d'effets de commerce non échus, moins les agios, sauf bonne fin."],
 ["FR", "Fonds de roulement : ressources stables moins actif immobilisé."],
 ["Gage", "Sûreté sur un bien meuble corporel."],
 ["Garantie autonome", "Engagement de payer sur première demande, indépendant du contrat de base (AUS, art. 39)."],
 ["Gearing", "Dettes financières rapportées aux capitaux propres."],
 ["Hypothèque", "Sûreté sur un immeuble immatriculé, opposable après inscription au livre foncier."],
 ["Injonction de payer", "Procédure simplifiée pour obtenir un titre exécutoire ; opposition en 10 jours depuis la réforme de 2023."],
 ["Mention manuscrite", "Somme maximale garantie écrite par la caution en lettres et en chiffres (AUS, art. 14)."],
 ["Nantissement", "Sûreté sur un bien meuble incorporel : créance, compte bancaire, fonds de commerce, droits d'associés."],
 ["Pacte commissoire", "Clause qui attribue d'avance au créancier la propriété du bien en cas de défaut, dans les limites de l'AUS."],
 ["PME/PMI", "Pour le dispositif prudentiel de l'UMOA : chiffre d'affaires HT annuel d'au plus 1 milliard de FCFA."],
 ["RCCM", "Registre du commerce et du crédit mobilier : immatriculation des entreprises et inscription des sûretés mobilières."],
 ["Saisie-attribution", "Saisie des sommes dues au débiteur par un tiers, par exemple ses comptes bancaires."],
 ["Saisie conservatoire", "Saisie qui bloque des biens ou des fonds avant l'obtention d'un titre exécutoire."],
 ["SIG", "Soldes intermédiaires de gestion : marge commerciale, valeur ajoutée, EBE, résultat d'exploitation, etc."],
 ["SYSCOHADA révisé", "Système comptable OHADA applicable aux comptes personnels depuis l'exercice 2018."],
 ["Taux de l'usure", "Plafond légal du TEG : 14 % pour les banques de l'UMOA depuis le 1er juin 2026, 24 % pour les établissements financiers et SFD."],
 ["TEG", "Taux effectif global : coût total du crédit (intérêts, frais, commissions, assurances liés à l'octroi) exprimé en taux annuel."],
 ["Tierce détention", "Garde des stocks gagés par un tiers qui ne les libère que sur instruction de la banque."],
 ["TN", "Trésorerie nette : trésorerie-actif moins trésorerie-passif, égale à FR moins BFR."],
]

REFS = [
 ["Décision n°19 du 29/12/2025 du Conseil des ministres de l'UMOA fixant le taux de l'usure", "https://www.bceao.int/sites/default/files/2026-01/Decision-No19-du-29-12-2025_CMUMOA_fixant_le_taux_de_l-usure.pdf"],
 ["Instruction BCEAO n°026-11-2016 sur les engagements en souffrance", "https://www.cb-umoa.org/sites/default/files/2022-01/INSTRUCTION%20N%C2%B0026-11-2016%20RELATIVE%20A%20LA%20COMPTABILISATION%20ET%20A%20L%27EVALUATION%20DES%20ENGAGEMENTS%20EN%20SOUFFRANCE.pdf"],
 ["Dispositif prudentiel de l'UMOA (annexe à la décision du 24/06/2016)", "https://www.bceao.int/sites/default/files/2017-11/_annexe_decision_013_24_06_2016-_bceao-dispositif_prudentiel_de_l_umoa-2016-1.pdf"],
 ["Acte uniforme portant organisation des sûretés (JO OHADA n°22)", "https://www.ohada.org/wp-content/uploads/2016/05/JO_OHADA_Journal_officiel_n_22.pdf"],
 ["Publication de l'AUPSRVE du 17 octobre 2023", "https://www.ohada.com/actualite/7010/publication-au-journal-officiel-de-lohada-de-lacte-uniforme-du-17-octobre-2023-portant-organisation-des-procedures-simplifiees-de-recouvrement-et-des-voies-dexecution.html"],
 ["Rapport annuel 2025 de la Commission bancaire de l'UMOA", "https://www.cb-umoa.org/sites/default/files/2026-09/Rapport_Annuel_Commission%20Bancaire_2025_0.pdf"],
]


# ---------------------------------------------------------------- 0. BASES DE LA BANQUE
BASES = {"id": "bases", "t": "Les bases du métier de banquier", "ic": "🏛️", "lvl": "Débutant",
 "intro": "Le compte, le chèque, la remise de chèque, le virement, les effets de commerce et la carte : ce que tout banquier doit maîtriser avant de parler crédit.",
 "lessons": [
  L("Le compte bancaire", """<p>Tout commence par le <b>compte</b>. Il enregistre les opérations entre la banque et son client : au crédit ce que le client dépose ou reçoit, au débit ce qu'il retire ou paie.</p>
<ul><li><b>Compte courant</b> : compte des professionnels et des entreprises, qui fait passer leurs recettes et leurs dépenses. Il peut devenir débiteur si la banque l'autorise (facilité de caisse, découvert).</li>
<li><b>Compte chèque</b> : compte de dépôt des particuliers.</li>
<li><b>Compte d'épargne</b> (livret) : rémunéré, destiné à mettre de l'argent de côté.</li>
<li><b>Dépôt à terme</b> (DAT) : somme bloquée pour une durée fixée contre un taux convenu. Un DAT peut être nanti en garantie d'un crédit.</li></ul>
<p><b>L'ouverture d'un compte</b> obéit à des règles strictes : identification du client et, pour une entreprise, de ses représentants et de ses bénéficiaires effectifs (statuts, RCCM, pièces d'identité, justificatif d'adresse), vérification que le client n'est pas interdit de chéquier, signature d'une <b>convention de compte</b> qui fixe les conditions et les tarifs, recueil des <b>spécimens de signature</b> et des pouvoirs.</p>
<p>Depuis le 1er octobre 2014, la BCEAO impose aux établissements de crédit de l'UMOA une liste de <b>19 services gratuits</b>, dont l'ouverture et la clôture du compte, le relevé mensuel, les dépôts et retraits d'espèces dans la banque du client, le virement de compte à compte dans la même banque et l'encaissement des chèques tirés sur une banque de l'Union.</p>""", ["compte courant", "DAT", "convention de compte"]),
  L("Le chèque", """<p>Le chèque est un écrit par lequel une personne, le <b>tireur</b>, donne l'ordre à sa banque, le <b>tiré</b>, de payer une somme à une autre personne, le <b>bénéficiaire</b>. Dans l'UEMOA, il est régi par le <b>Règlement n°15/2002/CM/UEMOA</b> relatif aux systèmes de paiement.</p>
<p><b>Six mentions obligatoires</b> (art. 48) : le mot « chèque » dans le texte du titre ; l'ordre pur et simple de payer une somme déterminée ; le nom du tiré ; le lieu de paiement ; la date et le lieu de création ; la signature manuscrite du tireur. Sans l'une d'elles, le titre ne vaut pas comme chèque, sauf pour les lieux, que le texte supplée (art. 49).</p>
<ul><li>Le tiré est forcément un <b>banquier</b> qui détient une provision et a signé une convention de chèque avec le tireur (art. 50).</li>
<li>Si le montant en lettres diffère du montant en chiffres, <b>les lettres l'emportent</b> (art. 56).</li>
<li>Le chèque est <b>payable à vue</b> : toute mention contraire est réputée non écrite, et un chèque postdaté se paie le jour où il est présenté (art. 80).</li>
<li><b>Délais de présentation</b>, à compter de la date d'émission (art. 81) : 8 jours si le chèque est payable au lieu d'émission, 20 jours ailleurs dans le même État, 45 jours dans un autre État de l'Union, 70 jours s'il a été émis hors de l'Union. Passé ces délais, la banque paie quand même si la provision existe (art. 84).</li>
<li>Le tireur ne peut faire <b>opposition</b> qu'en cas de perte, de vol, d'utilisation frauduleuse ou de procédure collective du porteur, et il doit la confirmer par écrit (art. 84). Une opposition pour un litige commercial n'est pas recevable.</li>
<li>Si la provision est insuffisante, le porteur peut exiger un <b>paiement partiel</b> (art. 87).</li>
<li>Le tireur peut demander la <b>certification</b> d'un chèque : la provision est alors bloquée au profit du bénéficiaire (art. 60).</li>
<li>Celui qui remet un chèque en paiement doit justifier de son identité par une pièce officielle avec photographie (art. 61).</li></ul>""", ["chèque", "mentions obligatoires", "opposition"]),
  L("Le chèque sans provision", """<p>Émettre un chèque sans provision suffisante est un <b>incident de paiement</b>. La banque tirée doit alors :</p>
<ol><li>rejeter le chèque et remettre au bénéficiaire une attestation de rejet ;</li>
<li>adresser au titulaire du compte un avertissement lui laissant <b>30 jours pour régulariser</b>, en payant le chèque ou en constituant une provision bloquée à son profit ;</li>
<li>déclarer l'incident à la BCEAO.</li></ol>
<p>Sans régularisation dans le délai, le titulaire est <b>interdit d'émettre des chèques pendant cinq ans</b> (art. 116), sur tous ses comptes et dans toutes ses banques ; il doit restituer ses formules de chèques. Il peut retrouver ce droit plus tôt en payant le chèque et les pénalités prévues par le Règlement.</p>
<p>La BCEAO tient la <b>Centrale des incidents de paiement</b> (CIP-UEMOA), qui recense les comptes, les incidents et les interdictions. La banque la consulte avant de délivrer un chéquier ou d'accorder un crédit.</p>
<p>Pour le chargé d'affaires, des chèques rejetés sur le compte d'un client sont un signal d'alerte majeur : ils annoncent souvent une trésorerie à bout de souffle, bien avant le premier impayé de crédit.</p>""", ["sans provision", "CIP", "interdiction bancaire"]),
  L("La remise de chèque", """<p>Un client qui a reçu un chèque le dépose à sa banque pour encaissement : c'est la <b>remise de chèque</b>. Il remplit un <b>bordereau de remise</b> (numéro de compte, nombre de chèques, montant total) et endosse chaque chèque à l'ordre de sa banque.</p>
<p>Au guichet, on vérifie avant d'accepter :</p>
<ul><li>que les mentions obligatoires sont présentes et que le chèque n'est ni raturé ni surchargé ;</li>
<li>que le bénéficiaire du chèque est bien le titulaire du compte crédité (sinon, il faut un endossement régulier) ;</li>
<li>que le montant en lettres et en chiffres concorde et que le total du bordereau est juste ;</li>
<li>que le délai de présentation n'est pas dépassé et que la date n'est pas manifestement erronée ;</li>
<li>que l'opération est cohérente avec l'activité du client (vigilance LCB-FT).</li></ul>
<p>Le chèque part ensuite en <b>compensation</b> : dans l'UEMOA, le système <b>SICA-UEMOA</b> échange les chèques entre banques et les règle à J+1 ouvré après la présentation. Un chèque tiré sur la même banque se traite en interne.</p>
<p>La banque crédite le compte <b>sous réserve d'encaissement</b> (« sauf bonne fin ») : si le chèque revient impayé, elle <b>contre-passe</b> l'écriture, c'est-à-dire qu'elle débite le montant qu'elle avait crédité. Laisser un client utiliser immédiatement des remises non encaissées revient à lui faire crédit.</p>
<p>Méfie-toi de la <b>cavalerie</b> : des chèques croisés entre comptes amis, remis et tirés en boucle pour créer une trésorerie artificielle. Des remises importantes suivies de rejets répétés doivent t'alerter.</p>""", ["remise de chèque", "compensation", "sauf bonne fin", "cavalerie"]),
  L("Le virement et le prélèvement", """<p>Le <b>virement</b> transfère des fonds d'un compte à un autre sur ordre du <b>donneur d'ordre</b>, au profit d'un <b>bénéficiaire</b> identifié par ses coordonnées bancaires (RIB). Il ne circule pas de papier entre le payeur et le bénéficiaire, ce qui le rend plus sûr que le chèque.</p>
<ul><li><b>Virement interne</b> : entre deux comptes de la même banque. Il fait partie des services gratuits.</li>
<li><b>Virement interbancaire de masse</b> : il passe par <b>SICA-UEMOA</b> et se règle le jour même de la compensation, jusqu'à <b>50 millions de FCFA</b>.</li>
<li><b>Virement de gros montant</b> : au-delà de 50 millions, il passe par <b>STAR-UEMOA</b>, le système de règlement brut en temps réel de la BCEAO, en service depuis le 25 juin 2004. Le paiement est définitif dès son exécution.</li>
<li><b>Virement international</b> : hors de l'Union, via les réseaux de banques correspondantes, avec les formalités de la réglementation des changes.</li>
<li><b>Virement permanent</b> : ordre répété à date fixe (loyer, salaire, épargne).</li></ul>
<p>Le <b>prélèvement</b> fonctionne dans l'autre sens : le créancier (fournisseur d'eau, d'électricité, assureur, banque prêteuse) demande lui-même le paiement, sur la base d'une autorisation que le débiteur a signée. Les avis de prélèvement se règlent à J+1 dans SICA-UEMOA.</p>
<p>Pour un crédit, la <b>domiciliation</b> des salaires ou des recettes et le prélèvement automatique des échéances sur le compte sont des sécurités simples et efficaces.</p>""", ["virement", "SICA-UEMOA", "STAR-UEMOA", "prélèvement"]),
  L("Les effets de commerce et la carte", """<p>Les <b>effets de commerce</b> sont des titres de paiement à échéance, très utilisés entre entreprises :</p>
<ul><li><b>La lettre de change</b> (ou traite) : le <b>tireur</b> (le fournisseur) ordonne au <b>tiré</b> (son client) de payer une somme à une date fixée, à lui-même ou à un bénéficiaire. Quand le tiré signe son <b>acceptation</b>, il s'engage à payer à l'échéance.</li>
<li><b>Le billet à ordre</b> : c'est le débiteur, le <b>souscripteur</b>, qui s'engage lui-même à payer à l'échéance.</li></ul>
<p>Un effet se transmet par <b>endossement</b>. Il peut être garanti par un <b>aval</b>, la signature d'un tiers qui s'engage à payer si le débiteur ne paie pas. S'il n'est pas payé à l'échéance, le porteur fait dresser un <b>protêt</b>, acte qui constate le défaut de paiement. Les effets sont la matière première de l'<b>escompte</b> : la banque avance leur montant avant l'échéance.</p>
<p><b>La carte bancaire</b> permet de retirer des espèces et de payer chez les commerçants. Une carte de débit est débitée au fil des opérations ; une carte de crédit s'adosse à une ligne de crédit. Dans l'Union, l'interopérabilité entre banques est assurée par le GIM-UEMOA. Le retrait au distributeur de sa propre banque et le paiement par carte dans l'UMOA font partie des services gratuits.</p>""", ["lettre de change", "billet à ordre", "aval", "protêt", "carte"]),
 ],
 "quiz": [
  Q("Combien de mentions obligatoires le chèque comporte-t-il selon le Règlement 15/2002/CM/UEMOA ?", ["4", "5", "6", "8"], 2, "Art. 48 : mot chèque, ordre de payer une somme déterminée, nom du tiré, lieu de paiement, date et lieu de création, signature du tireur.", 1),
  Q("Montant en chiffres : 1 500 000 ; en lettres : un million cinquante mille. Que paie la banque ?", ["1 500 000", "1 050 000", "Rien, le chèque est nul", "La moyenne des deux"], 1, "Les lettres l'emportent (art. 56).", 1),
  Q("Un chèque daté du 30 du mois est présenté le 20. La banque :", ["Le refuse jusqu'au 30", "Le paie le jour de la présentation", "Le renvoie au tireur", "Le paie à moitié"], 1, "Le chèque est payable à vue, même postdaté (art. 80).", 2),
  Q("Délai de présentation d'un chèque émis à Abidjan et payable à Abidjan :", ["8 jours", "20 jours", "45 jours", "70 jours"], 0, "8 jours au lieu d'émission, 20 jours ailleurs dans le même État (art. 81).", 2),
  Q("Délai de présentation d'un chèque émis à Abidjan et payable à Dakar :", ["8 jours", "20 jours", "45 jours", "70 jours"], 2, "45 jours pour un chèque payable dans un autre État de l'Union (art. 81).", 2),
  Q("Un client veut faire opposition à un chèque parce que la marchandise livrée est défectueuse. C'est :", ["Possible", "Impossible : l'opposition n'est admise que pour perte, vol, utilisation frauduleuse ou procédure collective du porteur"], 1, "Un litige commercial ne permet pas l'opposition (art. 84).", 3),
  Q("Après un chèque sans provision, le titulaire dispose de combien de jours pour régulariser avant l'interdiction ?", ["8 jours", "15 jours", "30 jours", "90 jours"], 2, "La banque lui adresse un avertissement qui lui laisse 30 jours.", 2),
  Q("Durée de l'interdiction d'émettre des chèques faute de régularisation :", ["1 an", "3 ans", "5 ans", "10 ans"], 2, "Cinq ans (art. 116), sauf levée anticipée après paiement du chèque et des pénalités.", 2),
  Q("Un chèque remis à l'encaissement revient impayé. La banque :", ["Garde la perte", "Contre-passe l'écriture au débit du compte du client", "Poursuit le tireur à la place du client", "Ferme le compte"], 1, "Le crédit avait été fait sauf bonne fin.", 1),
  Q("Un virement interbancaire de 80 millions de FCFA passe par :", ["SICA-UEMOA", "STAR-UEMOA", "Le chèque de banque", "La CIP"], 1, "Au-delà de 50 millions, les virements passent par STAR-UEMOA, en temps réel.", 3),
  Q("Dans une lettre de change, qui s'engage par son acceptation ?", ["Le tireur", "Le tiré", "Le bénéficiaire", "La BCEAO"], 1, "Le tiré accepte et s'engage à payer à l'échéance.", 2),
  Q("Le protêt est :", ["Une garantie donnée par un tiers", "L'acte qui constate le défaut de paiement d'un effet", "Un type de virement", "Un chèque certifié"], 1, "L'aval est la garantie d'un tiers ; le protêt constate l'impayé.", 2),
  Q("Lequel fait partie des 19 services bancaires gratuits imposés par la BCEAO depuis le 1er octobre 2014 ?", ["Les frais de dossier d'un crédit", "Le relevé de compte mensuel", "La caution de marché", "L'escompte"], 1, "Ouverture, relevé mensuel, virement interne, encaissement des chèques de l'Union, notamment.", 2),
  Q("Des remises de chèques importantes entre deux sociétés amies, suivies de rejets répétés, doivent faire penser à :", ["Une bonne activité", "De la cavalerie (chèques croisés)", "Une erreur de la compensation", "Un virement permanent"], 1, "La cavalerie crée une trésorerie artificielle : c'est un risque de fraude et de perte.", 3),
 ]}

GUIDE = {
 "intro": "Le montage d'un dossier de crédit, du premier rendez-vous jusqu'au suivi après décaissement. Chaque étape dit ce qu'il faut faire, les pièces à réunir et les erreurs à éviter.",
 "steps": [
  {"t": "Accueillir la demande et qualifier le besoin", "obj": "Comprendre ce que le client veut vraiment financer.",
   "do": ["Faire raconter l'entreprise, son activité, ses clients et le projet.", "Poser les quatre questions : pourquoi, combien, pour combien de temps, avec quoi remboursera-t-on ?", "Classer le besoin : exploitation, investissement, restructuration ou opération ponctuelle.", "Noter l'ancienneté de la relation, les flux confiés et les incidents connus."],
   "trap": ["Prendre la demande au mot sans chercher le besoin réel.", "Promettre un accord au premier rendez-vous."], "go": ["Leçon : du besoin exprimé au besoin réel", "lesson:adapter:0"]},
  {"t": "Vérifier l'éligibilité et la conformité", "obj": "Écarter tout de suite ce qui ne peut pas passer.",
   "do": ["Identifier l'entreprise, ses dirigeants et ses bénéficiaires effectifs.", "Consulter la Centrale des incidents de paiement et le Bureau d'information sur le crédit.", "Vérifier les fichiers internes (incidents, contentieux) et les listes de sanctions.", "Confronter la demande à la politique de crédit de la banque (secteurs, montants, délégations)."],
   "trap": ["Monter tout le dossier avant de découvrir une interdiction bancaire ou un contentieux."], "go": ["Leçon : le chèque sans provision et la CIP", "lesson:bases:2"]},
  {"t": "Réunir les pièces", "obj": "Avoir un dossier complet avant d'analyser.",
   "do": ["Remettre au client la liste des pièces en une seule fois.", "Cocher les pièces reçues dans la check-list.", "Vérifier que les états financiers sont signés, déposés et, si nécessaire, certifiés."],
   "trap": ["Accepter un « bilan banque » différent du bilan fiscal.", "Laisser une pièce clé « pour plus tard » sans réserve écrite."], "go": ["Ouvrir la check-list des pièces", "check"]},
  {"t": "Visiter l'entreprise", "obj": "Confronter les chiffres à la réalité.",
   "do": ["Voir les locaux, l'outil de production, les stocks, les véhicules.", "Rencontrer si possible le responsable financier ou le comptable.", "Prendre des notes datées et quelques photos avec l'accord du client."],
   "trap": ["Faire la visite après la décision.", "Se contenter du bureau du dirigeant."], "go": ["Leçon : connaître son client", "lesson:metier:1"]},
  {"t": "Analyser les états financiers", "obj": "Mesurer l'activité, la rentabilité, la structure et la trésorerie sur trois ans.",
   "do": ["Faire les contrôles de cohérence.", "Retraiter : comptes courants bloqués, crédit-bail, effets escomptés, non-valeurs.", "Calculer SIG, CAF, FR, BFR, TN et les ratios clés.", "Expliquer chaque évolution importante."],
   "trap": ["Calculer des ratios sur une liasse non vérifiée.", "Recopier les chiffres sans les commenter."], "go": ["S'entraîner au dépouillement", "dep"]},
  {"t": "Construire le montage", "obj": "Proposer le bon produit, au bon montant, sur la bonne durée.",
   "do": ["Choisir le produit adapté au besoin.", "Fixer le montant à partir du besoin chiffré, moins l'apport.", "Caler la durée, le différé et l'échéancier sur la vie du bien et sur les rentrées du client.", "Fixer le prix et vérifier que le TEG reste sous le taux de l'usure."],
   "trap": ["Financer de l'investissement avec un découvert.", "Imposer des échéances mensuelles à une activité saisonnière."], "go": ["Calculer le TEG", "tool:teg"]},
  {"t": "Mesurer la capacité de remboursement", "obj": "Prouver que le crédit se rembourse avec l'activité.",
   "do": ["Projeter la CAF avec le nouveau crédit.", "Calculer la couverture des échéances et le ratio dettes financières sur CAF.", "Tester un scénario dégradé : baisse de 15 à 20 % du chiffre d'affaires, retard d'encaissement."],
   "trap": ["Ne raisonner que sur le prévisionnel du client."], "go": ["Calculer la capacité d'emprunt", "tool:cap"]},
  {"t": "Choisir et évaluer les garanties", "obj": "Limiter la perte si tout va mal.",
   "do": ["Choisir des garanties cohérentes avec le crédit (gage du bien financé, nantissement du marché, hypothèque, caution).", "Évaluer en valeur de réalisation, après décote, et vérifier le rang.", "Prévoir les formalités : mention manuscrite, inscription au RCCM, inscription au livre foncier, assurances."],
   "trap": ["Prêter sur la garantie au lieu de prêter sur la capacité.", "Accepter un terrain sans titre foncier en hypothèque."], "go": ["Calculer la couverture des garanties", "tool:gar"]},
  {"t": "Rédiger la note de crédit", "obj": "Convaincre le comité en deux minutes de lecture.",
   "do": ["Commencer par une synthèse d'une demi-page.", "Suivre le plan type et relier chaque chiffre à une conclusion.", "Lister les risques et ce qui les atténue.", "Terminer par un avis motivé et des conditions précises."],
   "trap": ["Une note descriptive sans avis.", "Des conditions floues comme « garanties d'usage »."], "go": ["Ouvrir le modèle de note", "tpl"]},
  {"t": "Passer en comité et mettre en place", "obj": "Obtenir la décision et la transformer en crédit bien sécurisé.",
   "do": ["Anticiper les questions du comité et préparer les réponses chiffrées.", "Notifier par écrit la décision et les conditions au client.", "Lever les conditions suspensives, signer les contrats, prendre et inscrire les garanties.", "Décaisser sur justificatifs, de préférence au fournisseur."],
   "trap": ["Décaisser avant l'inscription des garanties.", "Oublier de paramétrer les dates de renouvellement des inscriptions."], "go": ["Leçon : mise en place et décaissement", "lesson:dossier:3"]},
  {"t": "Suivre le crédit", "obj": "Voir venir les difficultés avant l'impayé.",
   "do": ["Suivre les mouvements du compte, les échéances et les covenants.", "Faire la revue annuelle avec les nouveaux états financiers.", "Appeler le client le jour même du premier retard."],
   "trap": ["Attendre 90 jours pour réagir."], "go": ["Leçon : les signaux d'alerte", "lesson:suivi:0"]},
 ],
 "checklist": [
  ["Juridique", ["Statuts à jour", "Extrait RCCM récent", "Procès-verbal de nomination des dirigeants et pouvoirs", "Pièces d'identité des dirigeants", "Identification des bénéficiaires effectifs", "Déclaration fiscale d'existence"]],
  ["Financier", ["États financiers des 3 derniers exercices avec notes annexes", "Attestation de dépôt des états financiers", "Rapport du commissaire aux comptes (si obligatoire)", "Situation intermédiaire récente", "Relevés bancaires de toutes les banques sur 6 à 12 mois", "État des engagements dans les autres banques", "Balance âgée des clients et des fournisseurs"]],
  ["Projet", ["Demande écrite du client", "Devis ou factures pro forma", "Contrats, marchés ou bons de commande", "Prévisionnel et plan de trésorerie", "Étude de faisabilité (gros investissement)"]],
  ["Fiscal et social", ["Attestation de régularité fiscale", "Attestation CNPS"]],
  ["Garanties", ["Titre foncier et état foncier récent", "Rapport d'expertise du bien", "Cartes grises ou factures du matériel", "Accord écrit des cautions et justificatifs de leur patrimoine", "Polices d'assurance"]],
  ["Contrôles banque", ["Consultation de la Centrale des incidents de paiement", "Consultation du Bureau d'information sur le crédit", "Vérification des fichiers internes et des listes de sanctions", "Compte rendu de visite"]],
 ],
 "template": """NOTE DE CRÉDIT

1. SYNTHÈSE
Client : 
Demande : (produit, montant, durée, différé)
Objet : 
Avis : FAVORABLE / FAVORABLE SOUS CONDITIONS / DÉFAVORABLE
Conditions essentielles : 

2. PRÉSENTATION DU CLIENT
Historique, forme juridique, capital, actionnariat :
Dirigeants et bénéficiaires effectifs :
Activité, produits, marché, principaux clients et fournisseurs :
Relation bancaire : ancienneté, flux confiés, encours, incidents, rentabilité :

3. OBJET ET BESOIN
Ce qui est financé et pourquoi ce montage :
Plan de financement (coût du projet, apport, crédit) :

4. ANALYSE FINANCIÈRE (3 exercices)
Activité et rentabilité (CA, VA, EBE, résultat net, CAF) :
Structure (fonds propres, autonomie, endettement) :
Équilibre et trésorerie (FR, BFR, TN, délais clients et fournisseurs) :
Retraitements effectués :

5. CAPACITÉ DE REMBOURSEMENT
Échéances projetées avec le nouveau crédit :
Couverture des échéances par la CAF / dettes financières sur CAF :
Scénario dégradé :

6. GARANTIES
Nature, valeur, décote, rang, formalités, assurances :
Taux de couverture :

7. RISQUES ET ATTÉNUANTS
Principaux risques :
Ce qui protège la banque :

8. CONFORMITÉ ET RÉGLEMENTATION
Identification du client et des bénéficiaires effectifs :
Consultation CIP et BIC :
Respect de la division des risques et des limites internes :
TEG et taux de l'usure :

9. AVIS MOTIVÉ ET CONDITIONS
Avis :
Conditions suspensives (avant décaissement) :
Conditions de fonctionnement :
Engagements du client (covenants) :
"""}

GLOSS_PLUS = [
 ["Aval", "Engagement d'un tiers de payer un effet de commerce si le débiteur ne paie pas."],
 ["Billet à ordre", "Effet par lequel le débiteur (souscripteur) s'engage à payer une somme à une échéance."],
 ["Chèque", "Ordre écrit du tireur à sa banque (le tiré) de payer une somme à vue (Règlement 15/2002/CM/UEMOA)."],
 ["CIP-UEMOA", "Centrale des incidents de paiement de la BCEAO : recense les incidents et les interdictions d'émettre des chèques."],
 ["Contre-passation", "Annulation au débit d'une écriture créditée sauf bonne fin, quand le chèque ou l'effet revient impayé."],
 ["Endossement", "Signature au dos d'un chèque ou d'un effet qui le transmet à une autre personne."],
 ["Lettre de change", "Effet par lequel le tireur ordonne au tiré de payer une somme à une échéance ; le tiré s'engage en l'acceptant."],
 ["Prélèvement", "Paiement demandé par le créancier sur la base d'une autorisation signée par le débiteur."],
 ["Protêt", "Acte qui constate le défaut de paiement d'un effet de commerce."],
 ["Remise de chèque", "Dépôt d'un chèque reçu sur son compte pour encaissement, avec un bordereau, crédité sauf bonne fin."],
 ["SICA-UEMOA", "Système de compensation des paiements de masse : chèques, effets, prélèvements et virements jusqu'à 50 millions de FCFA."],
 ["STAR-UEMOA", "Système de règlement brut en temps réel de la BCEAO, pour les virements de gros montants (plus de 50 millions de FCFA)."],
 ["Virement", "Transfert de fonds d'un compte à un autre sur ordre du donneur d'ordre."],
]

LEVELS = ["Débutant", "Intermédiaire", "Confirmé", "Expert"]


def main():
    for st in GUIDE["steps"]:
        assert st["go"][1].split(":")[0] in ("lesson","check","dep","tool","tpl"), st["t"]
    # contrôle de cohérence du contenu
    for m in M:
        for i, q in enumerate(m["quiz"]):
            assert 0 <= q["a"] < len(q["o"]), (m["id"], i)
            assert q["n"] in (1, 2, 3, 4), (m["id"], i)
    ids = [m["id"] for m in M]
    for c in CASES:
        assert c["mod"] in ids, c["id"]
    for x in EXERCISES:
        a = sum(v for _, v in x["bilan"]["actif"]); p = sum(v for _, v in x["bilan"]["passif"])
        assert a == p, (x["id"], a, p)
        rn = sum(v for _, v in x["cr"])
        rnb = dict(x["bilan"]["passif"])["Résultat net"]
        assert rn == rnb, (x["id"], rn, rnb)
    M.insert(0, BASES)
    import sys; sys.path.insert(0, os.path.dirname(__file__))
    from credere_plus import EXT, GLOSS2, GMAP
    for m in M:
        ext = EXT[m["id"]]
        assert len(ext) == len(m["lessons"]), (m["id"], len(ext), len(m["lessons"]))
        for l, e in zip(m["lessons"], ext):
            assert 0 <= e["c"]["a"] < len(e["c"]["o"]), (m["id"], l["t"])
            l.update(e)
    from credere_pme import NEW, CASES2, GLOSS3, check
    check()
    for after, nm in NEW:
        M.insert([m["id"] for m in M].index(after) + 1, nm)
    CASES.extend(CASES2)
    GLOSS2.extend(GLOSS3)
    # 1.4.0 : progression du plus simple au plus difficile
    ORDER = ["bases", "metier", "etats", "prospection", "types", "diagnostic", "analyse", "depouil", "adapter",
             "garanties", "dossier", "notation", "suivi", "pilotage", "conformite", "prudentiel", "recouvrement"]
    LV = {"bases": "Débutant", "metier": "Débutant", "etats": "Débutant", "prospection": "Débutant", "types": "Intermédiaire",
          "diagnostic": "Intermédiaire", "analyse": "Intermédiaire", "depouil": "Intermédiaire", "adapter": "Confirmé",
          "garanties": "Confirmé", "dossier": "Confirmé", "notation": "Confirmé", "suivi": "Confirmé", "pilotage": "Confirmé",
          "conformite": "Confirmé", "prudentiel": "Expert", "recouvrement": "Expert"}
    LORDER = {"bases": [0, 1, 3, 4, 2, 5], "types": [0, 3, 1, 2], "diagnostic": [0, 2, 3, 1]}
    byid = {m["id"]: m for m in M}
    assert sorted(ORDER) == sorted(byid), "ordre incomplet"
    M[:] = [byid[i] for i in ORDER]
    LORD = {}
    for m in M:
        m["lvl"] = LV[m["id"]]
        o = LORDER.get(m["id"])
        if o:
            assert sorted(o) == list(range(len(m["lessons"]))), m["id"]
            m["lessons"] = [m["lessons"][k] for k in o]
            LORD[m["id"]] = o
    for st in GUIDE["steps"]:
        g = st["go"][1].split(":")
        if g[0] == "lesson" and g[1] in LORD:
            st["go"][1] = "lesson:%s:%d" % (g[1], LORD[g[1]].index(int(g[2])))
    GLOSS.extend(GLOSS_PLUS)
    G = [[g[0], g[1], GMAP.get(g[0], "")] for g in GLOSS] + GLOSS2
    seen = set(); GL = []
    for g in G:
        if g[0].lower() in seen: continue
        seen.add(g[0].lower()); GL.append(g)
    ids = [m["id"] for m in M]
    assert all((not g[2]) or g[2] in ids for g in GL)
    GL.sort(key=lambda g: g[0].lower()); GLOSS[:] = GL
    # mots d'un module plus avancé utilisés dans une leçon : définis en tête de leçon
    import re as _re
    pos = {m["id"]: i for i, m in enumerate(M)}
    GT = [g for g in GLOSS if g[2] and len(g[0]) >= 3 and "(" not in g[0]]
    npre = 0
    for m in M:
        for l in m["lessons"]:
            t = _re.sub(r"<[^>]+>", " ", l["h"]).lower()
            pre = [[g[0], g[1]] for g in GT if pos[g[2]] > pos[m["id"]] and _re.search(r"(?<![\w])" + _re.escape(g[0].lower()) + r"(?![\w])", t)]
            if pre: l["pre"] = pre; npre += len(pre)
    print("mots définis en tête de leçon :", npre)
    from credere_deep import apply as deep_apply, FICHES
    nd = deep_apply(M, GLOSS); GLOSS.sort(key=lambda g: g[0].lower())
    print("leçons approfondies :", nd)
    out = {"u": UPDATED, "lordv": "1.4.0", "lord": LORD, "fiches": FICHES, "guide": GUIDE, "levels": LEVELS, "mods": M, "cases": CASES, "ex": EXERCISES, "gloss": GLOSS, "refs": REFS}
    d = os.path.join(os.path.dirname(__file__), "..", "credere", "data")
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "content.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    nq = sum(len(m["quiz"]) for m in M); nl = sum(len(m["lessons"]) for m in M)
    print(f"{len(M)} modules, {nl} leçons, {nq} questions, {len(CASES)} cas, {len(EXERCISES)} exercices")


if __name__ == "__main__":
    main()
