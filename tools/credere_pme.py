# -*- coding: utf-8 -*-
"""CREDERE 1.3.0 : modules ajoutés à partir des formations « Le Chargé d'Affaires PME »
(livre et 50 ressources), réécrits et adaptés au cadre UMOA / OHADA / BCEAO.
Aucun passage n'est recopié : les notions sont reformulées, les exemples et les noms sont inventés.
Chaque module : leçons (h), approfondissement (x), à retenir (r), contrôle (c), quiz.
Textes vérifiés le 21 décembre 2026 : Ordonnance n° 2023-875 du 23 novembre 2023 (LBC/FT/FP, Côte d'Ivoire),
Loi uniforme UMOA relative à la LBC/FT/FP (version de mars 2023), Instruction BCEAO 026-11-2016."""


def Q(q, o, a, e, n=1):
    return {"q": q, "o": o, "a": a, "e": e, "n": n}


def L(t, h, x, r, c, s=None):
    return {"t": t, "h": h, "k": [], "x": x, "r": r, "c": {"q": c[0], "o": c[1], "a": c[2], "e": c[3]}, "s": s}


# =============================================================== PROSPECTION
PROSPECTION = {"id": "prospection", "t": "Conquérir et convaincre les PME", "ic": "🧭", "lvl": "Débutant",
 "intro": "Choisir les bonnes cibles, décrocher un rendez-vous, comprendre le vrai besoin du dirigeant et présenter une offre sans forcer.",
 "lessons": [
  L("Cibler avant de prospecter", """<p>Un chargé d'affaires qui appelle tout le monde perd son temps et celui de sa banque. Avant de décrocher le téléphone, il choisit ses cibles. Une PME intéressante coche la plupart de ces cases :</p>
<ul><li><b>Une activité réelle et stable</b> : au moins deux ou trois ans d'existence, des clients identifiables, un local, du personnel.</li>
<li><b>Des flux à capter</b> : ventes, achats, salaires, paiements Mobile Money. Ce sont eux qui feront vivre le compte et qui serviront à rembourser.</li>
<li><b>Un besoin probable</b> : stock à financer, équipement à renouveler, marché à exécuter, cautions à émettre.</li>
<li><b>Un secteur que la banque accepte</b> : chaque établissement a une politique de crédit qui privilégie certains secteurs et en écarte d'autres.</li>
<li><b>Un dirigeant joignable et de bonne réputation</b> : sans lui, rien ne se fait dans une PME.</li></ul>
<p><b>Où trouver les noms ?</b> Les clients actuels (leurs fournisseurs et leurs clients sont souvent des PME), les registres et annuaires professionnels, les chambres consulaires, les fédérations de métier, les attributaires de marchés publics, les zones d'activité, les foires et salons, les réseaux sociaux professionnels. La meilleure source reste la recommandation d'un client satisfait.</p>
<p>Chaque cible va dans un <b>fichier de prospection</b> : nom, activité, taille estimée, dirigeant, source, besoin supposé, date du prochain contact. Ce fichier devient le <b>pipeline</b> : prospects, premiers rendez-vous, dossiers en montage, dossiers en comité, clients équipés.</p>""",
  """<p><b>Exemple.</b> Koffi, chargé d'affaires à Yopougon, part d'un client existant, une quincaillerie. Il lui demande la liste de ses cinq plus gros fournisseurs et de ses dix plus gros clients professionnels. Il en retient six : trois artisans du bâtiment qui achètent régulièrement, deux grossistes et un transporteur. Il note pour chacun le besoin probable : préfinancement de chantiers pour les artisans, stock pour les grossistes, renouvellement de camion pour le transporteur.</p>
<p><b>Le pipeline en chiffres.</b> Sur 40 entreprises contactées dans un trimestre, Koffi obtient 14 rendez-vous, monte 6 dossiers et en voit 4 accordés. Son taux de transformation global est de 10 %. S'il veut 8 nouveaux clients financés par trimestre, il sait qu'il doit contacter environ 80 entreprises ou mieux cibler pour améliorer ses taux.</p>
<p><b>Segmenter le portefeuille existant.</b> Croise deux axes : la valeur du client pour la banque (flux, produit net bancaire, potentiel) et son niveau de risque. Les clients de forte valeur et de risque faible méritent des visites fréquentes et une offre complète ; ceux à risque élevé demandent un suivi rapproché, quelle que soit leur valeur.</p>""",
  ["Cibler d'abord : activité réelle, flux à capter, besoin probable, secteur accepté, dirigeant fiable.", "La recommandation d'un client satisfait est la meilleure source de prospects.", "Le pipeline se suit par étapes et par taux de transformation.", "La segmentation valeur × risque décide de la fréquence des contacts."],
  ("Quelle source de prospects donne en général le meilleur taux de transformation ?", ["Un annuaire acheté", "La recommandation d'un client satisfait", "Un appel au hasard dans une zone industrielle", "Une publicité sur la radio"], 1, "Le prospect recommandé arrive avec la confiance du client qui l'envoie.")),
  L("Prospecter par téléphone, sur le terrain et par message", """<p>Quatre canaux se complètent : le <b>téléphone</b> pour obtenir un rendez-vous, la <b>visite de terrain</b> pour voir l'activité, la <b>messagerie</b> (WhatsApp, courriel) pour compléter un contact, et la <b>recommandation</b> qu'on sollicite en priorité.</p>
<h4>L'appel en cinq temps</h4>
<ol><li><b>Se présenter</b> en une phrase : nom, fonction, banque.</li>
<li><b>Dire pourquoi on appelle</b> : une recommandation, une connaissance du secteur, une actualité de l'entreprise.</li>
<li><b>Poser une question ouverte</b> sur la façon dont l'entreprise se finance aujourd'hui.</li>
<li><b>Proposer un rendez-vous précis</b>, avec deux créneaux au choix.</li>
<li><b>Confirmer</b> la date, l'heure et le lieu, puis remercier.</li></ol>
<p>L'appel dure deux à trois minutes. Le but n'est pas de vendre un crédit au téléphone, c'est d'obtenir un rendez-vous.</p>
<h4>Le message écrit</h4>
<p>Quatre à six lignes : qui tu es, pourquoi tu écris, ce que la banque peut apporter, une demande précise (un appel ou un rendez-vous). Pas de pièce jointe lourde au premier contact.</p>
<h4>Les refus</h4>
<p>Beaucoup diront non ou ne répondront pas. On n'insiste pas lourdement, on laisse la porte ouverte en proposant de rappeler dans quelques mois, et on cherche la cause : mauvais moment, mauvaise cible ou mauvaise approche. Et jamais de promesse d'accord : un client à qui on a annoncé un « oui » et qui reçoit un refus devient un adversaire.</p>""",
  """<p><b>Script fictif.</b> « Bonjour Madame Yao, Serge Bamba, chargé d'affaires PME à la banque. M. Touré, votre fournisseur d'emballages, m'a dit que vous ouvrez un deuxième point de vente à Cocody. J'accompagne des commerces comme le vôtre sur le financement des stocks et de l'aménagement. Aujourd'hui, comment financez-vous vos achats ? (…) Je peux passer vingt minutes mardi à 9 h ou jeudi à 16 h, qu'est-ce qui vous arrange ? Parfait, jeudi 16 h à votre boutique de Marcory. Merci, à jeudi. »</p>
<p><b>Répondre aux objections à la prise de rendez-vous.</b></p>
<ul><li>« J'ai déjà une banque » : « Je ne vous demande pas d'en changer, juste vingt minutes pour vous présenter ce qui peut compléter. »</li>
<li>« Je n'ai pas le temps » : « Je viens à l'heure qui vous arrange, même tôt le matin. »</li>
<li>« Vos taux sont chers » : « Le coût dépend du produit et des garanties. Regardons votre besoin, je vous donnerai un coût total précis. »</li>
<li>« Je n'ai pas besoin de crédit » : « Tant mieux. Beaucoup de nos clients viennent d'abord pour leurs encaissements et leurs paiements. »</li></ul>
<p><b>Le terrain.</b> Une demi-journée bien préparée permet de passer dans une dizaine d'entreprises d'une même zone. Parle au décideur, observe avant de parler financement, et note le soir même : nom, activité, besoin, prochaine action.</p>""",
  ["Le téléphone sert à obtenir un rendez-vous, pas à vendre un crédit.", "Appel en cinq temps : se présenter, motiver, questionner, proposer deux créneaux, confirmer.", "Un message de prospection tient en quatre à six lignes.", "Ne jamais promettre un accord."],
  ("Quel est l'objectif d'un appel de prospection ?", ["Faire signer une demande de crédit", "Obtenir un rendez-vous", "Connaître le chiffre d'affaires exact", "Annoncer le taux"], 1, "On vend le rendez-vous ; le besoin se comprend sur place.")),
  L("Réussir le premier rendez-vous", """<p>Au premier rendez-vous, on ne vend pas. On cherche à <b>comprendre l'entreprise</b>, à gagner la confiance du dirigeant et à identifier un besoin réel.</p>
<h4>Se préparer (30 minutes)</h4>
<ul><li>Chercher ce qui est public sur l'entreprise : site, réseaux sociaux, avis, annonces, marchés obtenus.</li>
<li>Formuler <b>trois hypothèses de besoin</b> : stock, équipement, trésorerie, cautions.</li>
<li>Préparer une dizaine de <b>questions ouvertes</b>.</li>
<li>Fixer un objectif concret : obtenir une visite de l'atelier, les relevés des six derniers mois, les derniers états financiers.</li></ul>
<h4>Le déroulé en 45 minutes</h4>
<p>Accueil et cadrage (5 min), découverte de l'histoire, du métier, des clients et des concurrents (15 min), besoins et financements actuels (10 min), pistes de solutions sans chiffre promis (8 min), conclusion avec les pièces à fournir et une prochaine étape datée (7 min).</p>
<h4>Écouter</h4>
<p>Vise à peu près 70 % d'écoute. Note les faits (chiffres, noms, délais), les émotions et les sujets évités. Reformule pour vérifier : « Si je comprends bien, vos clients paient à 60 jours et vos fournisseurs veulent être payés comptant ? »</p>
<p><b>Cinq erreurs fréquentes</b> : parler plus que le client, commencer par le catalogue, enchaîner les questions fermées, ne pas visiter les locaux, repartir sans prochaine étape datée.</p>""",
  """<p><b>Cas fictif.</b> M. Diomandé, qui transforme du manioc en attiéké à Dabou, demande « un crédit de 25 millions pour une machine ». Awa, chargée d'affaires, visite l'atelier avant de parler montant. Elle découvre que la machine actuelle tourne à moitié de sa capacité, que 65 % des ventes partent chez un seul grossiste qui paie à 45 jours et que le manioc s'achète comptant au moment de la récolte. Le problème n'est pas la machine, c'est la trésorerie de campagne.</p>
<p>Elle propose d'étudier une ligne de crédit de campagne d'environ 10 millions sur six mois, remboursée par les ventes, avec domiciliation des paiements du grossiste. Elle repart avec une liste de pièces (relevés de 12 mois, liste des clients, factures d'achat) et un second rendez-vous fixé dix jours plus tard.</p>
<p><b>Les questions qui font parler</b> : « Comment avez-vous démarré ? », « Qui sont vos trois plus gros clients et comment vous paient-ils ? », « Vos fournisseurs vous font-ils crédit ? », « Quel est le mois le plus difficile pour votre trésorerie ? », « Si vous aviez les fonds demain, que feriez-vous d'abord ? »</p>""",
  ["Le premier rendez-vous sert à comprendre, pas à vendre.", "Trois hypothèses, dix questions ouvertes, un objectif.", "70 % d'écoute, reformulation régulière.", "On repart toujours avec une prochaine étape datée et une liste de pièces."],
  ("Un dirigeant demande d'emblée « 25 millions pour une machine ». Que fais-tu d'abord ?", ["Tu prépares la demande de 25 millions", "Tu visites l'atelier et tu questionnes le cycle d'exploitation", "Tu refuses, le montant est trop élevé", "Tu proposes un découvert équivalent"], 1, "La demande exprimée n'est pas toujours le besoin réel : on le découvre sur place.")),
  L("Argumenter, traiter les objections et négocier", """<p>Une présentation efficace suit quatre temps : le <b>besoin</b> (ce qui pose problème), la <b>solution</b> (le produit), le <b>bénéfice</b> (ce que cela change pour le dirigeant) et la <b>preuve</b> (pourquoi nous croire). Le dirigeant achète un bénéfice, pas une caractéristique : « vous pourrez accepter les grosses commandes sans tendre votre trésorerie » parle mieux que « ligne de crédit renouvelable ».</p>
<h4>Une objection est une demande d'information</h4>
<p>Méthode : écouter jusqu'au bout, reformuler, répondre, vérifier que la réponse convient. Derrière « c'est trop cher » se cache souvent un coût mal compris ; derrière « vos garanties sont lourdes », la peur de perdre un bien ; derrière « je dois réfléchir », un doute qu'il faut faire dire.</p>
<h4>Négocier sans brader</h4>
<ul><li>Connaître ses marges avant d'entrer : ce que tu peux accorder seul, ce qui relève du comité.</li>
<li>Ne jamais céder sans contrepartie : une commission réduite contre la domiciliation des flux, une durée plus longue contre une garantie supplémentaire.</li>
<li>Ne jamais négocier la sécurité : un dossier fragile ne devient pas solide avec un taux plus élevé.</li>
<li>Écrire ce qui a été convenu.</li></ul>
<h4>Le coût total, en francs</h4>
<p>Le dirigeant doit voir le coût global : intérêts, frais de dossier, assurances, commissions, frais de garantie. Dans l'UMOA, ce coût s'exprime par le <b>taux effectif global</b>, qui ne peut dépasser le taux d'usure (14 % pour les banques depuis le 1er juin 2026).</p>""",
  """<p><b>Comparer deux offres (chiffres fictifs).</b> Un commerçant hésite pour 12 millions sur 12 mois, remboursés en mensualités constantes de capital.</p>
<table><tr><th></th><th>Offre A</th><th>Offre B</th></tr>
<tr><td>Taux nominal</td><td>11 %</td><td>9,5 %</td></tr>
<tr><td>Frais de dossier</td><td>1 % soit 120 000</td><td>3 % soit 360 000</td></tr>
<tr><td>Assurance</td><td>60 000</td><td>150 000</td></tr>
<tr><td>Intérêts (capital moyen 6,5 M)</td><td>≈ 715 000</td><td>≈ 617 500</td></tr>
<tr><td><b>Coût total</b></td><td><b>≈ 895 000</b></td><td><b>≈ 1 127 500</b></td></tr></table>
<p>Le capital moyen restant dû vaut à peu près 12 M × 13 ÷ 24 = 6,5 M. L'offre A affiche le taux le plus élevé et coûte pourtant environ 230 000 FCFA de moins. Le client qui ne regarde que le taux se trompe.</p>
<p><b>Répondre à « la banque d'à côté fait mieux »</b> : demande l'offre concurrente, compare le coût total, les délais, la souplesse et le service. Si l'écart vient d'une garantie que l'autre banque n'exige pas, explique pourquoi la tienne en a besoin plutôt que de t'aligner.</p>""",
  ["Besoin, solution, bénéfice, preuve.", "Une objection est une demande d'information.", "Toute concession a une contrepartie ; la sécurité du dossier ne se négocie pas.", "Présenter le coût total en francs CFA, TEG compris."],
  ("Deux offres : 9,5 % avec 360 000 de frais et 150 000 d'assurance, ou 11 % avec 180 000 de frais et d'assurance. Sur 12 M et 12 mois, laquelle regarder de plus près ?", ["La première, son taux est plus bas", "Il faut comparer le coût total, pas seulement le taux", "La seconde, toujours", "Aucune, les frais sont interdits"], 1, "Seul le coût total, ou le TEG, permet de comparer.")),
  L("Vendre une offre globale", """<p>Une PME n'a pas besoin que de crédit. Elle encaisse, paie ses fournisseurs et ses salaires, importe parfois, protège ses biens, place ses excédents. Chaque besoin couvert par la banque renforce la relation, apporte des flux et donc de l'information pour le suivi du risque.</p>
<h4>Les familles de produits</h4>
<ul><li><b>Comptes et moyens de paiement</b> : compte courant, cartes, chéquier, virements, prélèvements.</li>
<li><b>Banque à distance</b> : consultation et virements en ligne, paiement groupé des salaires.</li>
<li><b>Encaissements</b> : terminaux de paiement, collecte Mobile Money, remises de chèques.</li>
<li><b>Financements</b> : court terme, moyen terme, crédit-bail, engagements par signature.</li>
<li><b>International</b> : crédit documentaire, remise documentaire, transferts.</li>
<li><b>Assurances et prévoyance</b> : décès-invalidité du dirigeant, multirisque, flotte.</li>
<li><b>Placements</b> : dépôts à terme, comptes d'épargne pour la trésorerie excédentaire.</li></ul>
<p><b>La vente croisée responsable</b> part d'un besoin observé, jamais d'un objectif commercial à remplir. On propose au bon moment (ouverture de compte, mise en place d'un crédit, revue annuelle), on explique le coût et on accepte un refus. Un produit imposé dans un dossier de crédit sans lien avec le besoin abîme la confiance.</p>
<p>On mesure l'équipement d'un client par le <b>nombre de familles de produits</b> qu'il utilise. Un client équipé reste plus longtemps et donne une meilleure visibilité sur son activité.</p>""",
  """<p><b>Une relation qui se construit (fictif).</b> La SARL Lagune Froid, installateur de climatisation, ouvre un compte pour un crédit de stock. À la mise en place, Serge propose le paiement des 14 salaires par virement groupé : la gérante gagne une demi-journée par mois. Six mois plus tard, elle obtient un marché d'équipement d'un hôtel : caution de bonne exécution et avance sur marché. À la revue annuelle, Serge remarque 18 M qui dorment sur le compte en fin d'année et propose un dépôt à terme de trois mois.</p>
<p>En un an, le client est passé de deux familles de produits à six. Pour la banque, les flux sont mieux connus et le risque est mieux suivi. Pour la cliente, tout est au même endroit.</p>
<p><b>Ce qu'il ne faut pas faire</b> : conditionner un crédit à la souscription d'une assurance-vie sans rapport avec le prêt, ou placer un produit d'épargne à un client dont la trésorerie est déjà tendue.</p>""",
  ["Une PME a des besoins de comptes, paiements, encaissements, financements, international, assurance et placement.", "Chaque produit utile apporte des flux et de l'information.", "Vente croisée responsable : un besoin observé, au bon moment, coût expliqué.", "On mesure l'équipement par le nombre de familles de produits utilisées."],
  ("Quel est le meilleur moment pour proposer le paiement des salaires par virement groupé ?", ["Pendant une relance d'impayé", "À la mise en place d'un crédit ou à l'ouverture du compte", "Jamais, ce n'est pas un produit rentable", "Au comité de crédit"], 1, "On propose quand la relation s'ouvre ou s'élargit, pas dans un moment de tension.")),
 ],
 "quiz": [
  Q("Quel critère rend une PME peu intéressante comme cible, même si son secteur est accepté ?", ["Elle a trois ans d'existence", "Son dirigeant est injoignable et sa réputation mauvaise", "Elle paie ses salaires", "Elle a un local"], 1, "Dans une PME, le dirigeant porte presque tout le risque.", 1),
  Q("Dans un appel de prospection, après la question ouverte, tu :", ["Annonces le taux", "Proposes deux créneaux de rendez-vous", "Demandes les états financiers", "Raccroches si la réponse est vague"], 1, "Deux créneaux précis facilitent le « oui ».", 1),
  Q("Tu contactes 60 entreprises, tu obtiens 18 rendez-vous et 6 crédits accordés. Ton taux de transformation global est de :", ["30 %", "10 %", "33 %", "6 %"], 1, "6 ÷ 60 = 10 %.", 2),
  Q("Au premier rendez-vous, la part d'écoute recommandée est d'environ :", ["30 %", "50 %", "70 %", "100 %"], 2, "On écoute beaucoup plus qu'on ne parle.", 1),
  Q("« Je dois réfléchir » signifie le plus souvent :", ["Un refus définitif", "Un doute qu'il faut faire préciser", "Un accord", "Que le taux est trop bas"], 1, "On demande ce qui retient le dirigeant.", 2),
  Q("Le client exige une baisse de commission. Quelle réponse est la plus professionnelle ?", ["Accepter pour garder le client", "Accepter contre la domiciliation de ses encaissements", "Refuser toute discussion", "Promettre une baisse après le comité"], 1, "Pas de concession sans contrepartie.", 2),
  Q("Le coût total d'un crédit pour l'emprunteur s'exprime dans l'UMOA par :", ["Le taux directeur", "Le taux effectif global (TEG)", "Le taux de marge", "Le taux de couverture"], 1, "Le TEG inclut intérêts, frais, commissions et assurances, et doit rester sous le taux d'usure.", 2),
  Q("Dans une matrice valeur × risque, un client de forte valeur et de risque élevé demande :", ["Moins de visites", "Un suivi rapproché malgré sa valeur", "Une hausse de ses lignes", "Aucune action"], 1, "La valeur ne dispense jamais du suivi du risque.", 3),
  Q("Quelle pratique abîme la relation commerciale ?", ["Proposer un dépôt à terme sur une trésorerie excédentaire", "Imposer une assurance sans lien avec le crédit", "Proposer la banque en ligne", "Proposer une caution de marché pour un marché obtenu"], 1, "La vente croisée doit répondre à un besoin réel.", 2),
 ]}

# =============================================================== DIAGNOSTIC
DIAGNOSTIC = {"id": "diagnostic", "t": "Diagnostic de terrain de la PME", "ic": "🔦", "lvl": "Intermédiaire",
 "intro": "Visiter l'entreprise, reconstituer son activité quand les comptes sont faibles, évaluer le dirigeant et comprendre la logique de trésorerie de son secteur.",
 "lessons": [
  L("La visite de diagnostic", """<p>Une liasse peut être parfaite et ne rien dire de la réalité. La <b>visite</b> croise les documents avec ce qu'on voit. Sur un dossier de crédit, c'est la première source de preuve, pas une formalité.</p>
<h4>Ce que l'on observe</h4>
<ul><li><b>Le local</b> : propreté, rangement, état. Il dit l'organisation du dirigeant.</li>
<li><b>Le stock</b> : niveau, rotation, poussière, dates de péremption. Un stock qui dort annonce des pertes.</li>
<li><b>Les machines et véhicules</b> : âge, état, taux d'utilisation. Ils disent le besoin d'investissement et la valeur des garanties.</li>
<li><b>Le personnel</b> : nombre réel de présents, ambiance. Il confirme ou non la masse salariale déclarée.</li>
<li><b>Les clients présents</b> et la façon dont ils paient.</li>
<li><b>Les registres</b> : cahier de caisse, factures, bons de livraison, classeurs.</li>
<li><b>Le voisinage</b> : la réputation se lit aussi chez les voisins et les fournisseurs.</li></ul>
<h4>Le déroulé</h4>
<p>Annoncer la visite sans détailler ce qu'on veut voir, commencer par un tour guidé par le dirigeant, demander à voir le stock, la caisse et quelques factures récentes, poser des questions chiffrées (ventes par jour, panier moyen, délais clients, principaux fournisseurs), photographier si c'est autorisé, puis rédiger le <b>compte rendu dans les 24 heures</b>. Ce compte rendu servira au comité, à l'analyste et à ton successeur.</p>""",
  """<p><b>Cas fictif.</b> Sur le papier, la SARL Bon Grain, négoce de riz, affiche une croissance de 30 %. À la visite, Marc compte le stock du magasin : environ 900 sacs, alors que le bilan en suppose plus de 3 000. Le dirigeant explique qu'une partie est « chez un partenaire ». Marc demande à voir ce second entrepôt : il n'existe pas. Le stock du bilan était gonflé, donc le résultat aussi.</p>
<p>Le dossier ne s'arrête pas forcément là, mais la note de présentation corrige le stock, recalcule la marge et signale un doute sur la sincérité des comptes. Sans visite, le comité aurait décidé sur des chiffres faux.</p>
<p><b>Les questions chiffrées utiles</b> : « Combien de clients par jour ? », « Quel montant moyen par vente ? », « Combien de jours de stock gardez-vous ? », « Qui sont vos trois premiers fournisseurs et à quel délai les payez-vous ? ». Les réponses permettent un premier calcul de vraisemblance du chiffre d'affaires.</p>""",
  ["La visite confirme ou corrige les documents.", "On regarde local, stock, équipements, personnel, clients, registres, voisinage.", "Questions chiffrées pour tester la vraisemblance des chiffres.", "Compte rendu écrit dans les 24 heures."],
  ("Le bilan suppose 3 000 sacs en stock, tu en comptes 900. Que fais-tu ?", ["Tu retiens le bilan, il est signé", "Tu demandes des explications et tu corriges le stock dans ton analyse", "Tu fermes le dossier sans rien dire", "Tu augmentes le montant demandé"], 1, "Ce qu'on voit prime sur ce qui est écrit ; l'écart doit être expliqué et retraité.")),
  L("Reconstituer l'activité quand les comptes sont faibles", """<p>Beaucoup de PME n'ont pas de comptes fiables. Le chargé d'affaires reconstitue alors l'activité par plusieurs sources indépendantes : c'est la <b>triangulation</b>. Si trois méthodes donnent des ordres de grandeur proches, l'estimation est crédible ; si elles divergent, il faut comprendre pourquoi.</p>
<h4>Les cinq méthodes</h4>
<ul><li><b>Flux bancaires</b> : total des crédits du compte sur 6 à 12 mois, après avoir retiré les apports, prêts reçus et virements internes.</li>
<li><b>Flux Mobile Money</b> : relevé du compte marchand ; vérifier qu'il s'agit bien de ventes.</li>
<li><b>Achats et marge</b> : chiffre d'affaires ≈ achats ÷ (1 − taux de marge sur prix de vente).</li>
<li><b>Capacité</b> : capacité maximale × taux d'utilisation réaliste (véhicules × rotations × tarif, couverts × service × panier).</li>
<li><b>Observation</b> : comptage des clients sur une période courte, extrapolé avec prudence.</li></ul>
<h4>Les contrôles de cohérence</h4>
<p>Stock et achats, effectif et chiffre d'affaires, factures d'électricité ou de carburant et activité, loyer et chiffre d'affaires, évolution dans le temps : une activité qui bondit juste avant la demande de crédit doit être expliquée.</p>
<p><b>Règle d'or</b> : on ne retient pas un chiffre d'affaires qui ne s'appuie pas sur au moins <b>deux sources indépendantes</b>, et on retient l'estimation prudente. Une estimation sur parole se signale comme telle dans la note.</p>""",
  """<p><b>Cas fictif : la boutique de Mme Kouamé.</b> Pas de comptabilité. Le chargé d'affaires réunit :</p>
<ul><li>relevés bancaires : 3,6 M de crédits par mois en moyenne ;</li>
<li>compte marchand Mobile Money : 2,1 M par mois ;</li>
<li>factures du grossiste : 4,8 M d'achats par mois ;</li>
<li>marge moyenne : 20 % du prix de vente, confirmée par deux commerçants voisins.</li></ul>
<p>Par les achats : 4,8 ÷ 0,80 = 6,0 M par mois. Par les flux : 3,6 + 2,1 = 5,7 M, sans compter les espèces non déposées. L'écart est d'environ 5 % : les deux sources se confirment. On retient 5,7 M par mois, soit environ 68 M par an, et une marge brute d'environ 1,14 M par mois.</p>
<p><b>Par la capacité.</b> Un transporteur a 4 minibus, 2 rotations par jour, 26 jours par mois, 12 000 FCFA par rotation : 4 × 2 × 26 × 12 000 = 2 496 000 FCFA par mois au maximum. Si ses versements bancaires ne font que 1,5 M, on demande où va le reste : espèces, dette informelle, dépenses personnelles. Une condition fréquente du crédit sera alors la <b>domiciliation des recettes</b> à la banque.</p>""",
  ["Trianguler : flux bancaires, Mobile Money, achats et marge, capacité, observation.", "CA ≈ achats ÷ (1 − marge sur prix de vente).", "Deux sources indépendantes au minimum, estimation prudente.", "Des flux faibles en banque justifient une domiciliation des recettes."],
  ("Achats mensuels 4,2 M, marge de 30 % du prix de vente. Chiffre d'affaires mensuel estimé ?", ["5,46 M", "6,0 M", "4,2 M", "12,6 M"], 1, "4,2 ÷ (1 − 0,30) = 4,2 ÷ 0,70 = 6,0 M.")),
  L("Évaluer le dirigeant et sa gestion", """<p>Dans une PME, le dirigeant décide de tout : achats, prix, embauches, trésorerie, parfois même la comptabilité. C'est le premier facteur de réussite et le premier facteur de risque. On l'évalue sur six axes.</p>
<ul><li><b>Expérience</b> : années dans le métier, réussites passées. Méfiance devant les changements de métier fréquents.</li>
<li><b>Moralité</b> : engagements tenus, références concordantes de fournisseurs et d'autres banques, consultation du Bureau d'information sur le crédit et de la centrale des incidents de paiement.</li>
<li><b>Compétences de gestion</b> : connaît-il ses chiffres de tête ? Suit-il sa trésorerie ? Un dirigeant incapable de donner un ordre de grandeur de ses ventes est un signal.</li>
<li><b>Engagement</b> : apport personnel, garanties personnelles, présence quotidienne.</li>
<li><b>Situation personnelle</b> : patrimoine, dettes, charges familiales.</li>
<li><b>Vision</b> : des projets cohérents avec les moyens, pas des plans qui changent à chaque rendez-vous.</li></ul>
<h4>Séparer l'entreprise et la famille</h4>
<p>Le dirigeant puise parfois dans la caisse pour une cérémonie, la scolarité, l'aide aux proches. On ne l'interdit pas, on le <b>mesure</b> : « Combien prélevez-vous chaque mois pour vos besoins personnels ? ». Si les prélèvements dépassent durablement le bénéfice, l'entreprise s'appauvrit.</p>
<h4>Gouvernance et succession</h4>
<p>Qui décide en l'absence du dirigeant ? Existe-t-il un adjoint formé ? Que deviennent l'entreprise et le crédit en cas de décès ? Sans réponse, on renforce : assurance décès-invalidité, caution d'un associé, adjoint identifié.</p>""",
  """<p><b>Notation fictive d'un dirigeant.</b> M. Kacou dirige une imprimerie depuis 11 ans.</p>
<table><tr><th>Axe</th><th>Constat</th><th>/5</th></tr>
<tr><td>Expérience</td><td>11 ans dans l'imprimerie, ancien chef d'atelier</td><td>5</td></tr>
<tr><td>Moralité</td><td>Deux fournisseurs confirment des paiements réguliers, aucun incident</td><td>4</td></tr>
<tr><td>Gestion</td><td>Connaît son chiffre d'affaires, ignore sa marge par produit</td><td>3</td></tr>
<tr><td>Engagement</td><td>Apport de 20 %, caution personnelle</td><td>4</td></tr>
<tr><td>Situation perso.</td><td>Maison familiale, crédit immobilier en cours</td><td>3</td></tr>
<tr><td>Vision</td><td>Projet d'impression grand format cohérent avec ses clients</td><td>4</td></tr></table>
<p>Moyenne 3,8 sur 5. Le point faible est le suivi des marges : on peut demander un tableau mensuel simple des ventes et des coûts par famille de produits pendant la durée du crédit.</p>
<p><b>Prélèvements.</b> Résultat annuel de 9 M, prélèvements personnels de 1 M par mois : 12 M sortent pour 9 M gagnés. Les fonds propres fondent de 3 M par an. À dire au dirigeant et à écrire dans la note.</p>""",
  ["Le dirigeant est le premier facteur de réussite et de risque.", "Six axes : expérience, moralité, gestion, engagement, situation personnelle, vision.", "Mesurer les prélèvements personnels et les comparer au résultat.", "Prévoir la continuité : adjoint, assurance décès-invalidité, caution."],
  ("Résultat annuel 6 M, prélèvements personnels 750 000 par mois. Conclusion ?", ["L'entreprise se renforce", "Les prélèvements (9 M) dépassent le résultat : les fonds propres diminuent", "Aucune incidence", "Le crédit doit être doublé"], 1, "750 000 × 12 = 9 M, soit 3 M de plus que le résultat.")),
  L("La logique de trésorerie par secteur", """<p>Chaque secteur a sa façon de gagner et de perdre de l'argent. Comprendre ce cycle permet de proposer le bon crédit et de repérer les anomalies.</p>
<ul><li><b>Commerce de détail et de gros</b> : marge faible, rotation rapide. Le besoin est le stock et parfois le crédit accordé aux revendeurs. Risque : stock qui ne tourne plus, guerre des prix.</li>
<li><b>Transport</b> : recettes quotidiennes, souvent en espèces ; charges lourdes en carburant, pièces et entretien. Le besoin est le renouvellement des véhicules. Risque : accident, panne longue, chauffeurs qui ne reversent pas tout.</li>
<li><b>BTP et prestataires de l'État</b> : avance de démarrage, décomptes payés avec retard, retenue de garantie. Le besoin est le préfinancement et les cautions. Risque : retards de paiement publics, chantier mal estimé.</li>
<li><b>Agriculture et agro-industrie</b> : achats concentrés à la récolte, ventes étalées. Le besoin est le crédit de campagne. Risque : prix mondiaux, climat, qualité, stockage.</li>
<li><b>Services</b> (cabinets, informatique, santé privée) : peu de stock, des créances clients, beaucoup de salaires. Le besoin est la trésorerie et l'équipement. Risque : dépendance à quelques clients ou au savoir-faire du dirigeant.</li>
<li><b>Industrie et transformation</b> : machines coûteuses, stocks de matières et de produits finis. Le besoin est l'investissement et le fonds de roulement. Risque : panne, énergie, concurrence importée.</li></ul>
<p>Une même question guide l'analyse : <b>combien de jours s'écoulent entre le moment où l'entreprise paie et celui où elle encaisse ?</b> Plus ce délai est long, plus le besoin de fonds de roulement est lourd.</p>""",
  """<p><b>Deux entreprises, deux crédits (fictif).</b> Un grossiste en boissons achète comptant et vend à des maquis qui paient à 15 jours ; il garde 20 jours de stock. Son cycle dure environ 35 jours : une ligne de court terme renouvelable correspond à son besoin.</p>
<p>Une entreprise de BTP exécute un marché de 400 M payé par décomptes mensuels, réglés en moyenne à 90 jours, avec 5 % de retenue de garantie. Elle avance salaires et matériaux pendant trois mois avant d'encaisser. Son besoin se finance par une avance sur marché avec nantissement du marché et domiciliation des paiements, plus des cautions (avance de démarrage, bonne exécution, retenue de garantie).</p>
<p><b>Une alerte de cohérence</b> : un commerçant qui annonce un stock de 120 jours dans un secteur où ses concurrents tournent à 30 jours a soit un stock mort, soit un chiffre faux.</p>""",
  ["Chaque secteur a son cycle : payer d'abord, encaisser ensuite.", "Commerce : stock ; transport : renouvellement ; BTP : préfinancement et cautions ; agro : campagne ; services : créances et salaires.", "Comparer les délais du client à ceux de son secteur.", "Le bon crédit épouse le cycle du secteur."],
  ("Quel financement correspond le mieux à une coopérative qui achète le cacao à la récolte et vend en trois mois ?", ["Crédit à moyen terme sur 5 ans", "Crédit de campagne remboursé par les ventes", "Crédit-bail", "Prêt immobilier"], 1, "Le crédit de campagne finance un stock saisonnier et se dénoue avec les ventes.")),
 ],
 "quiz": [
  Q("Dans quel délai rédige-t-on le compte rendu de visite ?", ["Dans le mois", "Dans les 24 heures", "Avant le comité seulement", "Ce n'est pas utile"], 1, "Les détails s'oublient vite ; le compte rendu sert au comité et au successeur.", 1),
  Q("Pour retenir un chiffre d'affaires reconstitué, il faut au minimum :", ["La parole du dirigeant", "Deux sources indépendantes", "Une attestation du fournisseur", "Un bilan certifié"], 1, "La triangulation exige au moins deux sources qui se confirment.", 2),
  Q("Achats mensuels 3 M, marge de 25 % du prix de vente. CA mensuel ?", ["3,75 M", "4,0 M", "2,25 M", "12 M"], 1, "3 ÷ 0,75 = 4 M.", 2),
  Q("3 taxis, 22 jours, 25 000 FCFA de recette par jour et par taxi. Recette mensuelle maximale ?", ["550 000", "1 650 000", "75 000", "16 500 000"], 1, "3 × 22 × 25 000 = 1 650 000 FCFA.", 2),
  Q("Les flux sur le compte ne représentent que 40 % de l'activité reconstituée. Condition logique ?", ["Augmenter le taux", "Exiger la domiciliation des recettes", "Refuser l'ouverture de compte", "Supprimer les garanties"], 1, "La domiciliation donne visibilité et source de remboursement.", 2),
  Q("Quel signal sur le dirigeant est un signal d'alerte ?", ["Il connaît ses ventes de tête", "Il ne sait pas donner l'ordre de grandeur de son chiffre d'affaires", "Il apporte 25 % du projet", "Il a 15 ans d'expérience"], 1, "Ne pas connaître ses chiffres révèle une gestion faible.", 1),
  Q("Pour une entreprise de BTP sur marché public, le besoin typique est :", ["Un crédit de campagne", "Un préfinancement de marché et des cautions", "Un crédit immobilier", "Un dépôt à terme"], 1, "Le BTP avance les dépenses et attend les décomptes.", 2),
  Q("Un commerçant de pièces détachées affiche 150 jours de stock, ses concurrents 40. Hypothèse prioritaire ?", ["Il est très prudent", "Stock dormant ou chiffres faux", "Il vend plus que les autres", "Aucune"], 1, "Un écart fort avec le secteur doit être expliqué.", 3),
  Q("La visite montre 6 salariés présents, la liasse en déclare 25. Que fais-tu ?", ["Tu ignores, c'est un jour creux", "Tu demandes les bulletins ou les déclarations sociales et tu fais expliquer l'écart", "Tu doubles le crédit", "Tu acceptes la liasse"], 1, "On croise avec les déclarations sociales avant de conclure.", 3),
 ]}

# =============================================================== NOTATION
NOTATION = {"id": "notation", "t": "Noter, mitiger et défendre le risque", "ic": "🧮", "lvl": "Confirmé",
 "intro": "Classer les risques d'un dossier, utiliser une grille de notation, respecter les limites de concentration, présenter en comité et annoncer une décision.",
 "lessons": [
  L("Familles de risques et matrice", """<p>Avant de décider, on nomme les risques. Les familles classiques d'un dossier PME :</p>
<ul><li><b>Crédit</b> : l'entreprise ne rembourse pas (baisse d'activité, mauvaise gestion).</li>
<li><b>Dirigeant</b> : maladie, décès, départ, comportement, prélèvements excessifs.</li>
<li><b>Commercial</b> : dépendance à un client ou à un fournisseur.</li>
<li><b>Sectoriel</b> : prix, réglementation, concurrence qui frappent tout le secteur.</li>
<li><b>Opérationnel</b> : panne, incendie, vol, fraude interne.</li>
<li><b>Projet</b> : retards, surcoûts, gains surestimés.</li>
<li><b>Garantie</b> : bien surévalué, titre contesté, matériel invendable.</li>
<li><b>Concentration</b> : trop d'encours sur un client, un groupe ou un secteur.</li></ul>
<p><b>La matrice</b> : pour chaque risque, on note la <b>probabilité</b> (faible, moyenne, forte) et l'<b>impact</b> (faible, moyen, fort), puis on cherche une <b>mesure d'atténuation</b>. Un risque fort et probable sans atténuation possible doit faire réfléchir à la structure du crédit ou à la décision elle-même.</p>
<p>Les atténuations usuelles : assurance (décès-invalidité, multirisque, bris de machine), domiciliation des recettes, cession ou nantissement de créances, échéances calées sur la saison, déblocage au fournisseur, covenants simples (ratio à respecter, information trimestrielle).</p>""",
  """<p><b>Matrice fictive d'un dossier de transport frigorifique.</b></p>
<table><tr><th>Risque</th><th>Prob.</th><th>Impact</th><th>Atténuation</th></tr>
<tr><td>70 % du CA avec un seul client</td><td>Moyenne</td><td>Fort</td><td>Cession des créances de ce client, démarchage d'autres clients</td></tr>
<tr><td>Panne du groupe froid</td><td>Moyenne</td><td>Moyen</td><td>Contrat de maintenance, assurance bris de machine</td></tr>
<tr><td>Décès du gérant</td><td>Faible</td><td>Fort</td><td>Assurance décès-invalidité, associé caution</td></tr>
<tr><td>Accident</td><td>Moyenne</td><td>Fort</td><td>Assurance tous risques avec délégation au profit de la banque</td></tr></table>
<p>Le comité ne demande pas un dossier sans risque. Il veut voir que chaque risque important a été vu et qu'une réponse existe.</p>""",
  ["Nommer les risques par famille.", "Probabilité × impact, puis atténuation.", "Assurances, domiciliation, cession de créances, échéances saisonnières, covenants.", "Un risque fort et probable sans réponse remet en cause la structure ou la décision."],
  ("Un client réalise 80 % de son CA avec un seul acheteur solide. Atténuation la plus directe ?", ["Augmenter le taux", "Cession ou nantissement des créances sur cet acheteur, avec paiement domicilié", "Allonger la durée", "Aucune"], 1, "On sécurise le flux qui rembourse.")),
  L("La grille de notation interne", """<p>Une grille de notation transforme l'analyse en note. Elle rend les décisions comparables d'un chargé d'affaires à l'autre et d'un dossier à l'autre. Chaque banque a la sienne ; le principe est toujours le même : des <b>critères pondérés</b>, une <b>note</b> par critère, une <b>note finale</b> et une <b>classe de risque</b>.</p>
<p>Exemple de grille (les poids sont indicatifs) :</p>
<table><tr><th>Critère</th><th>Poids</th></tr>
<tr><td>Dirigeant</td><td>20 %</td></tr><tr><td>Activité et marché</td><td>15 %</td></tr>
<tr><td>Rentabilité</td><td>15 %</td></tr><tr><td>Structure financière</td><td>15 %</td></tr>
<tr><td>Trésorerie et BFR</td><td>15 %</td></tr><tr><td>Capacité de remboursement</td><td>10 %</td></tr>
<tr><td>Garanties</td><td>10 %</td></tr></table>
<p>Classes possibles : A (4 et plus, risque faible), B (3 à 3,99, acceptable), C (2 à 2,99, élevé, garanties et suivi renforcés), D (moins de 2, refus ou restructuration).</p>
<p><b>La note éclaire, elle ne décide pas.</b> Une bonne note avec un dirigeant dont tu doutes doit t'alerter ; une note moyenne peut cacher un bon projet. Surtout, la note montre <b>où agir</b> : le critère le plus faible devient le cœur des conditions.</p>
<p>Ne confonds pas cette note interne avec la classification réglementaire des créances (saines, sensibles, douteuses) de l'Instruction BCEAO 026-11-2016, qui dépend des impayés et de la situation constatée.</p>""",
  """<p><b>Calcul fictif : SARL Atlantique Pêche.</b></p>
<table><tr><th>Critère</th><th>Poids</th><th>/5</th><th>Pondéré</th></tr>
<tr><td>Dirigeant</td><td>20 %</td><td>4</td><td>0,80</td></tr>
<tr><td>Activité et marché</td><td>15 %</td><td>3</td><td>0,45</td></tr>
<tr><td>Rentabilité</td><td>15 %</td><td>4</td><td>0,60</td></tr>
<tr><td>Structure financière</td><td>15 %</td><td>2</td><td>0,30</td></tr>
<tr><td>Trésorerie et BFR</td><td>15 %</td><td>3</td><td>0,45</td></tr>
<tr><td>Capacité de remboursement</td><td>10 %</td><td>4</td><td>0,40</td></tr>
<tr><td>Garanties</td><td>10 %</td><td>3</td><td>0,30</td></tr>
<tr><td><b>Total</b></td><td>100 %</td><td></td><td><b>3,30</b></td></tr></table>
<p>Classe B. Le point faible est la structure financière (fonds propres minces). Les conditions en découlent : apport porté à 30 %, mise en réserve des bénéfices pendant la durée du crédit (convention avec les associés), blocage des comptes courants d'associés.</p>""",
  ["Critères pondérés, note par critère, note finale, classe.", "La note rend les décisions comparables.", "Le critère le plus faible dicte les conditions.", "La note ne remplace pas le jugement, ni la classification réglementaire BCEAO."],
  ("Notes : dirigeant 3 (20 %), activité 4 (15 %), rentabilité 3 (15 %), structure 3 (15 %), trésorerie 2 (15 %), capacité 3 (10 %), garanties 4 (10 %). Note finale ?", ["3,10", "3,05", "3,20", "2,85"], 0, "0,60 + 0,60 + 0,45 + 0,45 + 0,30 + 0,30 + 0,40 = 3,10, soit la classe B.")),
  L("Concentration, entreprises liées et double regard", """<p><b>Les entreprises liées</b> forment souvent un seul risque. Trois sociétés détenues par le même dirigeant, qui se prêtent de l'argent ou partagent les mêmes clients, tomberont ensemble. On additionne donc leurs encours pour apprécier l'exposition.</p>
<p>La réglementation UMOA encadre cela : la <b>norme de division des risques</b> limite l'exposition de la banque sur un même bénéficiaire ou un groupe lié à <b>25 % de ses fonds propres de base (T1)</b>, et les prêts aux <b>personnes apparentées</b> (dirigeants, actionnaires importants, administrateurs et leurs proches) sont plafonnés à <b>20 % des fonds propres effectifs</b>. À cela s'ajoutent les plafonds internes de chaque établissement, par client, par groupe et par secteur.</p>
<p><b>Le principe des quatre yeux</b> : l'analyse du risque est indépendante de la relation commerciale. Le chargé d'affaires présente ; un analyste ou la direction des risques donne un avis. C'est une protection pour la banque et pour toi. Un avis contraire n'est pas une attaque : c'est une seconde lecture.</p>
<p><b>Les délégations</b> : chaque niveau (agence, direction régionale, comité de crédit, conseil) décide jusqu'à un montant. Découper un crédit en plusieurs petits pour rester sous ton seuil de délégation est une faute grave.</p>""",
  """<p><b>Cas fictif.</b> M. Assi détient trois sociétés : une SARL de quincaillerie (encours 120 M), une SARL de BTP (encours 180 M) et une SCI qui loue un immeuble à la quincaillerie (encours 90 M). La SARL de BTP demande 150 M supplémentaires. Pris seul, le dossier paraît moyen. Pris en groupe, l'exposition passerait de 390 M à 540 M sur un même dirigeant, et la SCI dépend des loyers de la quincaillerie.</p>
<p>Le chargé d'affaires présente le <b>groupe</b> : organigramme des participations, flux entre sociétés, encours consolidés, garanties croisées. Si la banque a, par exemple, 8 Md de fonds propres de base, la limite réglementaire serait de 2 Md : on en est loin, mais le plafond interne par groupe peut être plus bas, et la concentration sur le secteur du bâtiment compte aussi.</p>""",
  ["Les entreprises liées se consolident en un seul risque.", "Division des risques UMOA : 25 % des fonds propres de base par bénéficiaire ou groupe.", "Prêts aux apparentés : 20 % des fonds propres effectifs.", "Quatre yeux et délégations : on ne fractionne jamais un crédit pour rester sous son seuil."],
  ("Pourquoi additionner les encours de trois sociétés du même dirigeant ?", ["Pour gonfler le pipeline", "Parce qu'elles forment souvent un seul risque", "C'est interdit", "Pour réduire les garanties"], 1, "Les difficultés de l'une se propagent aux autres.")),
  L("Présenter en comité et annoncer la décision", """<p>Le comité dispose de peu de temps par dossier. Prépare une présentation de <b>5 à 7 minutes</b> :</p>
<ol><li>La demande en une phrase : qui, combien, pour quoi, sur quelle durée.</li>
<li>L'entreprise et son dirigeant en trois lignes.</li>
<li><b>Trois forces et trois faiblesses</b>, sans cacher les faiblesses.</li>
<li>La capacité de remboursement, avec un scénario de stress.</li>
<li>Les garanties et leur valeur après décote.</li>
<li>Ta recommandation nette et les conditions.</li></ol>
<p>Anticipe les questions : d'où viennent les chiffres ? que se passe-t-il si le premier client part ? le dirigeant a-t-il d'autres dettes ? qui a vu les garanties ?</p>
<h4>Les issues possibles</h4>
<p><b>Accord</b> tel que présenté ; <b>accord sous conditions</b> (apport, garantie, domiciliation, montant réduit) ; <b>ajournement</b> pour complément d'information ; <b>refus</b>.</p>
<h4>Annoncer un refus</h4>
<p>On l'annonce soi-même, de vive voix de préférence, vite et sans se cacher derrière le comité. On donne une raison compréhensible, on dit ce qui pourrait changer la décision et on garde la relation : un refus bien expliqué aujourd'hui peut devenir un bon dossier dans un an. On confirme ensuite par écrit, de façon sobre et factuelle.</p>""",
  """<p><b>Exemple de recommandation (fictif).</b> « Avis favorable à un crédit moyen terme de 42 M sur 48 mois pour l'achat de deux fours, sous conditions : apport de 10 M versé avant déblocage, déblocage direct au fournisseur sur facture, nantissement du matériel, assurance multirisque avec délégation, domiciliation de 70 % des ventes. DSCR de 1,6 en scénario de base et de 1,25 avec une baisse de 15 % des ventes. »</p>
<p><b>Annonce d'un refus (fictif).</b> « Madame Ouattara, le comité n'a pas retenu la demande telle qu'elle était présentée. Le point bloquant est la capacité de remboursement : avec les échéances de votre crédit actuel, l'entreprise n'aurait plus de marge en cas de mauvaise saison. Si nous réduisons le montant à 15 M ou si vous apportez 8 M de plus, je peux représenter le dossier. Voulez-vous que nous regardions cela ensemble jeudi ? »</p>""",
  ["5 à 7 minutes : demande, entreprise, 3 forces, 3 faiblesses, remboursement, garanties, recommandation.", "Accord, accord sous conditions, ajournement ou refus.", "Un refus s'annonce soi-même, vite, avec une raison et une piste.", "Les questions du comité s'anticipent."],
  ("Comment présenter les faiblesses d'un dossier au comité ?", ["Les taire pour obtenir l'accord", "Les exposer avec la réponse prévue pour chacune", "Les mentionner seulement si on te pose la question", "Les mettre en annexe"], 1, "Un comité fait confiance à un chargé d'affaires qui montre les risques et leurs parades.")),
  L("Les questions du comité", """<p>Les comités posent presque toujours les mêmes questions. Un dossier solide y répond avant qu'on les pose.</p>
<h4>Sur le client et le dirigeant</h4>
<p>Depuis quand le connaissons-nous ? Comment s'est-il comporté avec ses engagements passés ? Que disent le Bureau d'information sur le crédit et la centrale des incidents de paiement ? Qui décide si le dirigeant est absent ?</p>
<h4>Sur l'activité</h4>
<p>Quels sont les trois premiers clients et leur poids ? La saisonnalité ? Que font les concurrents ? Qu'est-ce qui a été vu à la visite ?</p>
<h4>Sur les chiffres</h4>
<p>Les comptes sont-ils certifiés ou reconstitués ? Quels retraitements as-tu faits ? Pourquoi le chiffre d'affaires ou le BFR a-t-il bougé ? Le résultat est-il conforme aux flux constatés sur le compte ?</p>
<h4>Sur le projet et le remboursement</h4>
<p>Le crédit finance-t-il le bon besoin ? La durée correspond-elle à la durée de vie du bien ? Quel est le DSCR, et que devient-il si les ventes baissent ou si les prix augmentent ?</p>
<h4>Sur les garanties et le risque</h4>
<p>Les garanties existent-elles, sont-elles libres de charges, inscrites, assurées ? Quelle valeur après décote ? Quel encours total sur le groupe ?</p>
<h4>Sur la décision et le suivi</h4>
<p>Quelles conditions avant le déblocage ? Quels indicateurs suivrons-nous, à quelle fréquence ? Que ferons-nous au premier signe de difficulté ?</p>""",
  """<p><b>Entraînement.</b> Pour ton prochain dossier, écris une ligne de réponse à chacune des six familles de questions avant d'entrer en comité. Si une ligne reste vide, c'est là que le comité attaquera.</p>
<p><b>Exemple de réponse courte (fictif).</b> « Les comptes 2025 ne sont pas certifiés. J'ai reconstitué le chiffre d'affaires par les flux bancaires (182 M) et par les achats et la marge (190 M). J'ai retenu 182 M. Le résultat déclaré est cohérent avec la CAF tirée des flux à 10 % près. »</p>
<p>Un dossier qui répond à ces questions en une page permet au comité de passer son temps sur la décision plutôt que sur la recherche d'informations.</p>""",
  ["Six familles : client, activité, chiffres, projet, garanties, suivi.", "Répondre par écrit avant le comité.", "Toujours dire d'où viennent les chiffres.", "Préparer un scénario de stress et les conditions de déblocage."],
  ("Le comité demande « le résultat est-il cohérent avec les flux ? ». Que prépares-tu ?", ["Rien, c'est le rôle de l'analyste", "Un rapprochement entre la CAF déclarée et les flux constatés sur le compte", "Le taux proposé", "La liste des produits vendus"], 1, "Le rapprochement chiffres/flux est un contrôle clé de sincérité.")),
 ],
 "quiz": [
  Q("Un risque de probabilité forte et d'impact fort, sans atténuation possible, conduit à :", ["Accorder quand même", "Revoir la structure du crédit ou la décision", "Augmenter le taux", "Ignorer"], 1, "On ne présente pas un risque majeur sans réponse.", 3),
  Q("La division des risques UMOA limite l'exposition sur un même groupe à :", ["10 % des fonds propres effectifs", "25 % des fonds propres de base (T1)", "50 % du capital", "100 % des dépôts"], 1, "La norme est de 25 % des fonds propres de base.", 3),
  Q("Les prêts aux personnes apparentées sont plafonnés à :", ["5 % du total bilan", "20 % des fonds propres effectifs", "25 % du T1", "Il n'y a pas de limite"], 1, "Plafond de 20 % des fonds propres effectifs.", 4),
  Q("Une grille donne 3,6 mais tu doutes fortement de la moralité du dirigeant. Que fais-tu ?", ["Tu suis la note, elle est bonne", "Tu exposes ton doute : la note éclaire, elle ne décide pas", "Tu modifies la note pour qu'elle baisse sans le dire", "Tu caches le doute"], 1, "Le jugement reste au chargé d'affaires et au comité.", 3),
  Q("Fractionner une demande de 90 M en trois crédits de 30 M pour rester dans sa délégation est :", ["Une astuce acceptée", "Une faute grave", "Obligatoire au-delà de 50 M", "Sans conséquence"], 1, "C'est contourner le circuit de décision.", 2),
  Q("Combien de temps viser pour présenter un dossier en comité ?", ["30 secondes", "5 à 7 minutes", "Une heure", "Le temps qu'il faut"], 1, "Court et structuré.", 1),
  Q("Quelle issue correspond à « oui si l'apport passe à 25 % » ?", ["Accord", "Accord sous conditions", "Ajournement", "Refus"], 1, "La décision est positive, sous condition.", 1),
  Q("La note interne d'un client et sa classification réglementaire BCEAO :", ["Sont la même chose", "Sont distinctes : la classification dépend notamment des impayés constatés", "La note remplace la classification", "La classification n'existe pas"], 1, "L'Instruction 026-11-2016 classe les créances selon des critères objectifs.", 4),
  Q("Le principe des quatre yeux signifie :", ["Deux chargés d'affaires par client", "Une analyse du risque indépendante de la relation commerciale", "Deux visites par an", "Deux garanties par crédit"], 1, "Une seconde lecture indépendante réduit les erreurs.", 2),
 ]}

# =============================================================== PILOTAGE
PILOTAGE = {"id": "pilotage", "t": "Débloquer, surveiller et piloter son portefeuille", "ic": "📈", "lvl": "Confirmé",
 "intro": "Sécuriser le déblocage, détecter les difficultés avant l'impayé, fidéliser les bons clients, piloter son activité et organiser son temps.",
 "lessons": [
  L("La mise en place et le déblocage des fonds", """<p>Le moment le plus risqué d'un crédit, c'est le déblocage : une fois l'argent sorti, la banque n'a plus de levier. Un crédit n'est vraiment accordé que lorsque <b>toutes les conditions</b> du comité sont remplies.</p>
<h4>La liste de contrôle avant déblocage</h4>
<ul><li>Contrat de prêt signé par les personnes habilitées, conforme à la décision du comité.</li>
<li>Garanties effectivement constituées : actes signés, inscriptions faites au RCCM ou à la conservation foncière, cautions signées avec la mention requise.</li>
<li>Assurances souscrites avec délégation ou désignation de la banque comme bénéficiaire.</li>
<li>Apport du client versé et vérifié sur le compte.</li>
<li>Conditions particulières levées : domiciliation, pièces manquantes, covenants.</li>
<li>Double contrôle par le back-office ou le service des engagements.</li></ul>
<h4>Contrôler l'usage des fonds</h4>
<p>Quand c'est possible, on paie <b>directement le fournisseur</b> sur facture ou pro forma, plutôt que de créditer le compte du client. Pour un crédit de travaux, on débloque par tranches sur l'avancement constaté.</p>
<h4>Après le déblocage</h4>
<p>Une visite de contrôle dans le mois vérifie que le bien a été acheté et installé. On rappelle au client ses obligations (échéances, informations à transmettre, assurance) et on l'invite à prévenir <b>avant</b> une échéance difficile, pas après.</p>""",
  """<p><b>Cas fictif d'un déblocage mal contrôlé.</b> Une entreprise de menuiserie obtient 30 M pour une machine à commande numérique. Le chargé d'affaires crédite le compte du client « pour aller plus vite ». Le dirigeant solde d'abord un découvert dans une autre banque et des dettes fournisseurs, puis achète une machine d'occasion à 12 M. La production attendue n'arrive pas, la garantie vaut moins que prévu, et le premier impayé tombe au quatrième mois.</p>
<p>Avec un virement direct au fournisseur sur facture et une visite à J+30, la machine prévue aurait été livrée, le nantissement aurait porté sur un bien de valeur et le détournement aurait été impossible.</p>
<p><b>Réflexe</b> : si une condition manque le jour où le client presse, on ne débloque pas. On dit clairement ce qui manque et qui doit le fournir.</p>""",
  ["Pas de déblocage avant que toutes les conditions soient remplies.", "Garanties constituées et inscrites, assurances déléguées, apport vérifié.", "Paiement direct au fournisseur ou par tranches.", "Visite de contrôle dans le mois suivant."],
  ("Le client te presse : l'hypothèque n'est pas encore inscrite mais l'acte est signé. Tu débloques ?", ["Oui, l'acte suffit", "Non, la garantie n'est constituée qu'après inscription ; tu attends ou tu obtiens l'accord écrit du niveau compétent", "Oui, mais à moitié", "Oui si le client promet"], 1, "Sans inscription, l'hypothèque n'est pas opposable aux tiers.")),
  L("Détecter tôt avec une grille d'alerte", """<p>Un impayé est rarement une surprise : il est précédé de signaux. Les repérer trois mois plus tôt change tout.</p>
<h4>Trois sources de signaux</h4>
<ul><li><b>Financiers et bancaires</b> : baisse des flux créditeurs, découvert utilisé en permanence près du plafond, chèques ou prélèvements rejetés, retards d'échéance même courts.</li>
<li><b>Comportementaux</b> : dirigeant difficile à joindre, rendez-vous reportés, documents qui n'arrivent pas, explications changeantes.</li>
<li><b>Externes</b> : perte d'un gros client, conflit social, départ d'un associé, fournisseurs qui se plaignent, saisies d'autres créanciers.</li></ul>
<h4>Une grille à points</h4>
<p>On donne un poids à chaque signal (par exemple 3 pour un retard de plus de 5 jours, un rejet de chèque, une baisse des flux de plus de 20 % sur trois mois ou la perte d'un client majeur ; 2 pour un dirigeant injoignable ou un découvert saturé pendant deux mois ; 1 pour un retard de documents). On additionne :</p>
<ul><li><b>0 à 3, vert</b> : suivi normal.</li>
<li><b>4 à 7, orange</b> : appel du dirigeant dans la semaine, visite, plan d'action.</li>
<li><b>8 et plus, rouge</b> : comité de suivi, mesures conservatoires, restructuration ou recouvrement.</li></ul>
<p>Les seuils sont indicatifs : chaque banque fixe les siens. L'essentiel est de <b>compter</b> plutôt que de ressentir, et d'<b>agir</b> selon le niveau. Chaque matin, le tableau des échéances (du jour, de la semaine, impayés en cours avec date de contact et promesse) complète la grille.</p>""",
  """<p><b>Cas fictif : l'atelier de confection.</b> Le crédit tourne normalement depuis neuf mois. En un trimestre, Marc note : flux créditeurs en baisse de 35 % (3 points), un chèque fournisseur rejeté (3), la gérante reporte deux rendez-vous (2). Total : 8 points, niveau rouge, sans aucune échéance impayée.</p>
<p>Il se déplace. La gérante a perdu un contrat d'uniformes avec une école privée. Ils construisent un plan : prospection de deux nouveaux établissements, report de deux échéances sur la durée restante avec accord du comité, point mensuel. Dix mois plus tard, l'activité est revenue et le crédit continue normalement.</p>
<p>Sans la grille, le premier impayé serait arrivé deux mois plus tard, suivi d'autres, et le dossier aurait fini en douteux, avec provisions et contentieux.</p>""",
  ["Les impayés sont précédés de signaux financiers, comportementaux et externes.", "Grille à points : vert, orange, rouge, avec une action par niveau.", "Tableau des échéances consulté chaque matin.", "Agir avant le premier impayé."],
  ("Retard de 7 jours (3), dirigeant injoignable (2), documents en retard (1). Niveau ?", ["Vert", "Orange : contact sous 7 jours, visite, plan d'action", "Rouge", "Aucun"], 1, "3 + 2 + 1 = 6 points, entre 4 et 7.")),
  L("Fidéliser et faire grandir les bons clients", """<p>Garder un bon client coûte bien moins cher que d'en conquérir un nouveau. Un client qui part ne prévient pas : il transfère peu à peu ses flux ailleurs.</p>
<h4>Les leviers de fidélisation</h4>
<ul><li><b>Le contact régulier</b> : un calendrier de visites et d'appels selon la valeur du client, pas seulement quand il y a un problème.</li>
<li><b>La réactivité</b> : répondre vite, tenir les délais annoncés.</li>
<li><b>Le conseil</b> : partager une information utile sur son secteur, l'alerter sur un risque, l'aider à anticiper un besoin.</li>
<li><b>La reconnaissance</b> : remercier, se souvenir des étapes importantes de l'entreprise.</li>
<li><b>La simplicité</b> : moins de papiers, des procédures claires, un interlocuteur stable.</li></ul>
<h4>Repérer le risque de départ</h4>
<p>Baisse des flux sans baisse d'activité, demandes de relevés pour « une autre banque », plaintes répétées, silence inhabituel. On appelle, on visite, on demande franchement ce qui ne va pas.</p>
<h4>Traiter une réclamation</h4>
<p>Écouter sans se défendre, reconnaître le problème, corriger vite, rendre compte au client, puis vérifier qu'il est satisfait. Une réclamation bien traitée renforce souvent la relation.</p>
<h4>Faire grandir</h4>
<p>Accompagner l'investissement, l'export, un nouveau site, et demander des recommandations à un client satisfait.</p>""",
  """<p><b>Cas fictif.</b> Le gérant d'une clinique vétérinaire, client depuis six ans, se plaint : trois semaines pour un simple renouvellement de découvert, des pièces demandées deux fois. Ses flux ont baissé de moitié en trois mois. Sandrine, qui reprend le portefeuille, le rencontre, reconnaît les erreurs, obtient le renouvellement en cinq jours et lui propose un rendez-vous trimestriel fixe.</p>
<p>Six mois plus tard, les flux sont revenus et le gérant présente à Sandrine un confrère qui veut ouvrir une seconde clinique.</p>
<p><b>Calendrier type (indicatif)</b> : clients stratégiques, une visite par trimestre et un appel par mois ; clients courants, une visite par an et un appel par trimestre ; plus la revue annuelle de chaque dossier de crédit.</p>""",
  ["Fidéliser coûte moins cher que conquérir.", "Contact, réactivité, conseil, reconnaissance, simplicité.", "Une baisse de flux sans baisse d'activité annonce un départ.", "Une réclamation bien traitée renforce la relation."],
  ("Les flux d'un bon client baissent de 40 % alors que son activité est stable. Interprétation probable ?", ["Il est en faillite", "Il transfère ses flux vers une autre banque", "Rien à signaler", "Il a remboursé son crédit"], 1, "Il faut l'appeler et comprendre ce qui ne va pas.")),
  L("Le tableau de bord et la rentabilité du portefeuille", """<p>Piloter, c'est mesurer ce qui compte, pas tout ce qui se mesure. Dix à douze indicateurs suffisent, répartis en quatre familles.</p>
<ul><li><b>Développement</b> : nouveaux clients, rendez-vous, pipeline pondéré (montant de chaque dossier × probabilité d'aboutir), taux de transformation.</li>
<li><b>Portefeuille</b> : encours de crédits, dépôts, flux confiés, taux d'équipement.</li>
<li><b>Risque</b> : impayés, taux de créances en souffrance, coût du risque, dossiers en alerte orange ou rouge.</li>
<li><b>Qualité</b> : délai de réponse aux demandes, réclamations, revues annuelles à jour.</li></ul>
<h4>La rentabilité, pas seulement le volume</h4>
<p>Un portefeuille rapporte de la <b>marge d'intérêts</b> (intérêts reçus moins coût de la ressource) et des <b>commissions</b>. Il coûte des <b>charges</b> (une part des frais de l'agence) et surtout le <b>coût du risque</b> (provisions et pertes). Un seul crédit perdu peut effacer la marge de dizaines de bons dossiers.</p>
<h4>Les rituels</h4>
<p>Chaque jour, les échéances et les impayés ; chaque semaine, le pipeline et le planning ; chaque mois, le tableau de bord complet et un plan d'action ; chaque trimestre, la revue des clients en alerte ; chaque année, le bilan et les objectifs.</p>""",
  """<p><b>Rentabilité annuelle fictive d'un portefeuille.</b></p>
<table><tr><th>Élément</th><th>M FCFA</th></tr>
<tr><td>Marge d'intérêts (encours moyen 2,4 Md)</td><td>+ 96</td></tr>
<tr><td>Commissions (tenue de compte, cautions, monétique)</td><td>+ 38</td></tr>
<tr><td>Charges imputées</td><td>− 52</td></tr>
<tr><td>Coût du risque (provisions nettes)</td><td>− 41</td></tr>
<tr><td><b>Contribution</b></td><td><b>+ 41</b></td></tr></table>
<p>Le coût du risque absorbe près d'un tiers du produit. Réduire de moitié les provisions apporterait plus que dix nouveaux clients moyens. C'est pourquoi la détection précoce est aussi un sujet commercial.</p>
<p><b>Pipeline pondéré</b> : dossier A 50 M à 80 %, dossier B 120 M à 30 %, dossier C 30 M à 50 % : 40 + 36 + 15 = 91 M attendus.</p>""",
  ["Dix à douze indicateurs : développement, portefeuille, risque, qualité.", "Pipeline pondéré = montant × probabilité.", "Mesurer la contribution nette, coût du risque compris.", "Rituels quotidiens, hebdomadaires, mensuels, trimestriels, annuels."],
  ("Pipeline : 80 M à 50 % et 40 M à 25 %. Montant pondéré ?", ["120 M", "50 M", "30 M", "60 M"], 1, "40 + 10 = 50 M.")),
  L("Organiser son temps et son énergie", """<p>Le métier est une course permanente contre l'urgence : un client qui appelle, un rapport demandé pour hier, un impayé à traiter. Sans organisation, l'urgent mange tout, et l'important (prospecter, visiter, suivre) disparaît.</p>
<h4>Une répartition de référence</h4>
<p>À titre indicatif : environ un tiers du temps sur le terrain (visites, rendez-vous), un cinquième à l'analyse et au montage, une part au suivi et au recouvrement, une part à la prospection, le reste à l'administratif et aux réunions. Chacun ajuste, mais si le terrain tombe sous 20 %, le portefeuille se dégrade sans qu'on le voie.</p>
<h4>Urgent et important</h4>
<p>L'important non urgent (prospecter, revoir les dossiers, se former) prévient les crises : il se protège dans l'agenda, en créneaux fixes. L'urgent non important se délègue ou se regroupe.</p>
<h4>Les gains de temps</h4>
<ul><li>Standardiser : modèles de notes, listes de pièces, messages types.</li>
<li>Grouper : les appels, les visites par zone, la saisie.</li>
<li>Préparer : chaque rendez-vous avec son objectif.</li>
<li>Déléguer ce qui peut l'être à l'assistant ou au back-office.</li>
<li>Dire non, poliment, à ce qui ne relève pas de toi.</li></ul>
<h4>L'énergie</h4>
<p>Le stress des objectifs et des impayés est réel. Sommeil, pauses, sport, et le droit de demander de l'aide à son responsable font partie du travail.</p>""",
  """<p><b>Une semaine type (indicative).</b></p>
<table><tr><th>Jour</th><th>Matin</th><th>Après-midi</th></tr>
<tr><td>Lundi</td><td>Échéances, impayés, planning</td><td>Montage de dossiers</td></tr>
<tr><td>Mardi</td><td>Visites clients (zone 1)</td><td>Visites clients (zone 1)</td></tr>
<tr><td>Mercredi</td><td>Prospection téléphonique</td><td>Rendez-vous prospects</td></tr>
<tr><td>Jeudi</td><td>Visites clients (zone 2)</td><td>Comité, notes, suivi</td></tr>
<tr><td>Vendredi</td><td>Recouvrement, relances</td><td>Tableau de bord, formation</td></tr></table>
<p><b>Cas fictif.</b> Yannick passe ses journées à répondre aux urgences et n'a fait que deux visites en un mois. Il bloque mardi et jeudi pour le terrain, groupe ses appels de 8 h à 9 h, utilise des modèles pour ses notes et confie la collecte des pièces à son assistante. Un trimestre plus tard, il fait douze visites par mois et deux de ses clients en alerte ont été repérés avant l'impayé.</p>""",
  ["Protéger l'important non urgent dans l'agenda.", "Garder une forte part de terrain.", "Standardiser, grouper, préparer, déléguer, dire non.", "Gérer son énergie fait partie du métier."],
  ("Quelle tâche est importante mais rarement urgente ?", ["Répondre à un appel de réclamation", "La revue annuelle des dossiers et la prospection", "Un impayé de ce matin", "Un rapport demandé pour midi"], 1, "Elle prévient les crises, donc on la planifie.")),
 ],
 "quiz": [
  Q("Le moyen le plus sûr de contrôler l'usage d'un crédit d'équipement :", ["Créditer le compte du client", "Payer directement le fournisseur sur facture", "Donner un chèque au dirigeant", "Remettre des espèces"], 1, "Le paiement direct garantit que le bien est acheté.", 1),
  Q("Dans quel délai faire la première visite après déblocage ?", ["Dans le mois", "Au bout d'un an", "Seulement en cas d'impayé", "Jamais"], 0, "On vérifie vite que le projet est réalisé.", 1),
  Q("Grille d'alerte : 9 points. Action attendue ?", ["Suivi normal", "Appel dans la semaine", "Comité de suivi et mesures conservatoires", "Augmentation de la ligne"], 2, "8 points et plus : niveau rouge.", 2),
  Q("Le premier signe que tu dois traiter avant tout impayé :", ["Une hausse des flux", "Une baisse durable des flux créditeurs", "Un client qui paie en avance", "Un nouveau compte ouvert"], 1, "La baisse des flux annonce souvent une baisse d'activité ou un départ.", 2),
  Q("Pourquoi le coût du risque est-il décisif dans la rentabilité d'un portefeuille ?", ["Il est toujours nul", "Une seule perte peut effacer la marge de nombreux bons dossiers", "Il augmente les commissions", "Il ne concerne que la direction"], 1, "Provisions et pertes pèsent lourd.", 3),
  Q("Une réclamation bien traitée commence par :", ["Se justifier", "Écouter et reconnaître le problème", "Transférer au siège", "Proposer un crédit"], 1, "On écoute sans se défendre.", 1),
  Q("Pipeline : 60 M à 50 %, 100 M à 20 %, 20 M à 100 %. Montant pondéré ?", ["180 M", "70 M", "50 M", "90 M"], 1, "30 + 20 + 20 = 70 M.", 2),
  Q("Le client presse pour un déblocage, l'assurance n'est pas encore souscrite. Tu :", ["Débloques, l'assurance suivra", "Attends que l'assurance soit souscrite avec la banque bénéficiaire", "Débloques la moitié", "Annules le crédit"], 1, "Une condition du comité non levée bloque le déblocage.", 3),
 ]}

# =============================================================== CONFORMITE
CONFORMITE = {"id": "conformite", "t": "Conformité, déontologie et carrière", "ic": "🔐", "lvl": "Expert",
 "intro": "Connaître son client et lutter contre le blanchiment, tenir bon face aux pressions, protéger le secret et construire sa carrière.",
 "lessons": [
  L("Connaître son client (KYC) et lutter contre le blanchiment", """<p>Le chargé d'affaires est en première ligne de la lutte contre le blanchiment de capitaux, le financement du terrorisme et de la prolifération (LBC/FT/FP). Dans l'UMOA, le cadre repose sur la <b>loi uniforme</b> relative à la LBC/FT/FP (révisée en 2023) transposée dans chaque État ; en Côte d'Ivoire, c'est l'<b>ordonnance n° 2023-875 du 23 novembre 2023</b>. La cellule nationale de traitement des informations financières (<b>CENTIF</b>) reçoit les déclarations de soupçon.</p>
<h4>Ce que cela veut dire au quotidien</h4>
<ul><li><b>Identifier</b> le client, ses représentants et ses <b>bénéficiaires effectifs</b> : les personnes physiques qui, en dernier ressort, possèdent ou contrôlent l'entreprise. Le texte ivoirien vise notamment celles qui détiennent plus de 25 % du capital ou des droits de vote.</li>
<li><b>Comprendre</b> l'activité, l'origine des fonds et le fonctionnement attendu du compte.</li>
<li><b>Mettre à jour</b> le dossier client régulièrement, et plus souvent pour les clients à risque élevé (personnes politiquement exposées, secteurs sensibles, pays à risque).</li>
<li><b>Surveiller</b> les opérations qui ne collent pas avec ce que l'on sait du client.</li>
<li><b>Conserver</b> les pièces selon la procédure de l'établissement.</li></ul>
<h4>Les signaux qui doivent alerter</h4>
<p>Dépôts d'espèces importants sans lien avec l'activité, fractionnement d'opérations, fonds venant de tiers sans explication, remboursement anticipé brutal d'un crédit par une source inconnue, montage de sociétés écrans, refus de dire qui est derrière l'entreprise.</p>
<h4>Face à un soupçon</h4>
<p>Documenter les faits, alerter sans délai le responsable de la conformité selon la procédure interne, et surtout <b>ne jamais prévenir le client</b> : l'informer qu'un soupçon existe est interdit. C'est la conformité, et non le chargé d'affaires, qui décide de la déclaration à la CENTIF.</p>""",
  """<p><b>Cas fictif : un crédit remboursé trop vite.</b> Une SARL de négoce obtient 60 M sur 36 mois. Au troisième mois, 58 M arrivent en espèces en plusieurs dépôts de la même semaine, faits par des personnes différentes, et le dirigeant demande à solder le crédit. Il explique qu'un « partenaire » l'aide. Aucun contrat, aucune facture.</p>
<p>Le bon réflexe : ne rien promettre, ne rien commenter devant le client, noter les dates, montants et déposants, et transmettre à la conformité le jour même. Le chargé d'affaires continue à traiter le client normalement. La conformité analyse et décide de la suite.</p>
<p><b>Contre-exemple.</b> Dire au client « attention, ce genre de dépôt peut être déclaré » serait une faute grave, et peut aider un blanchisseur à effacer ses traces.</p>""",
  ["Identifier client, représentants et bénéficiaires effectifs.", "Comprendre l'origine des fonds et le fonctionnement attendu du compte.", "Face à un soupçon : documenter, alerter la conformité, ne jamais prévenir le client.", "En Côte d'Ivoire : ordonnance n° 2023-875 du 23 novembre 2023 ; déclarations à la CENTIF."],
  ("Tu suspectes une opération de blanchiment. Que fais-tu ?", ["Tu préviens le client pour qu'il s'explique", "Tu documentes et tu alertes la conformité, sans informer le client", "Tu bloques le compte de ta propre initiative et tu l'annonces au client", "Tu n'as rien à faire"], 1, "La procédure interne fait foi ; prévenir le client est interdit.")),
  L("Déontologie : tenir bon quand c'est difficile", """<p>Quatre principes guident le chargé d'affaires : <b>intégrité</b> (on ne triche ni avec les chiffres ni avec les règles), <b>loyauté</b> (envers la banque et envers le client), <b>confidentialité</b> (le secret professionnel) et <b>impartialité</b> (on décide sur des faits, pas sur des relations).</p>
<h4>Le secret professionnel</h4>
<p>Tout ce que tu apprends sur un client (comptes, projets, difficultés) reste à la banque. On n'en parle pas à un autre client, à un ami, à la famille, ni sur les réseaux sociaux. On n'envoie pas de données de clients sur une messagerie personnelle. Les exceptions (justice, autorités de contrôle, CENTIF) passent par les canaux prévus.</p>
<h4>Les conflits d'intérêts</h4>
<p>Un parent qui demande un crédit, un ami associé d'une entreprise cliente, un intérêt personnel dans un projet : on <b>déclare</b> la situation et on laisse un collègue traiter le dossier.</p>
<h4>Cadeaux, commissions et pressions</h4>
<p>On refuse toute commission et tout cadeau de valeur. Un petit présent symbolique se gère selon la politique de la banque, en toute transparence. Face à une pression (un notable, un supérieur, un client influent), on s'appuie sur la procédure et on garde une trace écrite.</p>
<h4>Les erreurs</h4>
<p>Une erreur signalée tôt se corrige. Une erreur cachée devient une faute.</p>""",
  """<p><b>Cas fictif : la pression d'un notable.</b> Un élu local appelle Ruth pour « accélérer » le crédit d'une entreprise d'un proche, alors que les états financiers ne sont pas fournis. Il laisse entendre que son appui « compte pour la banque ».</p>
<p>Ruth reste polie : elle explique que le dossier suit la procédure, que la décision appartient au comité et qu'il manque les états financiers. Elle informe son responsable par écrit le jour même, avec l'heure et l'objet de l'appel. Le dossier est traité comme les autres.</p>
<p><b>Autre situation.</b> Un client propose une « enveloppe » pour la rapidité. Ruth refuse clairement, sans scandale, et en rend compte à sa hiérarchie selon la procédure. Accepter ferait d'elle l'otage du client pour toute la durée du crédit.</p>""",
  ["Intégrité, loyauté, confidentialité, impartialité.", "Le secret professionnel couvre tout ce qu'on apprend sur le client.", "Déclarer tout conflit d'intérêts et se retirer du dossier.", "Refuser commissions et cadeaux de valeur ; tracer les pressions par écrit."],
  ("Ton cousin sollicite un crédit dans ton portefeuille. Que fais-tu ?", ["Tu le traites, tu le connais bien", "Tu déclares le conflit d'intérêts et tu laisses un collègue traiter", "Tu refuses sans explication", "Tu le traites sans le dire"], 1, "Le conflit d'intérêts se déclare et le dossier passe à un collègue.")),
  L("Construire sa carrière", """<p>Une carrière de chargé d'affaires se construit sur trois piliers : la <b>compétence</b> (analyse, droit des sûretés, réglementation), les <b>résultats chiffrés</b> (portefeuille développé, risques maîtrisés) et la <b>réputation</b> (fiabilité auprès des clients, du comité et des collègues).</p>
<h4>Un parcours fréquent</h4>
<p>Conseiller ou chargé de clientèle de particuliers, puis de professionnels, puis chargé d'affaires PME, puis chargé d'affaires grandes entreprises ou responsable d'un centre d'affaires, avec des passerelles vers l'analyse de crédit, le risque, le recouvrement ou la conformité. Chaque étape demande de nouvelles compétences : lecture des états financiers, montage complexe, négociation, management.</p>
<h4>Le plan sur trois ans</h4>
<p>Année 1 : maîtriser les fondamentaux et tenir son portefeuille sans incident. Année 2 : développer, prendre des dossiers plus complexes, se former (certifications bancaires, finance d'entreprise). Année 3 : viser le poste suivant, former un junior, porter un projet.</p>
<h4>Le carnet de réussites</h4>
<p>Note chaque mois tes résultats concrets : dossiers montés, montants, clients conquis, impayés évités, retours positifs. C'est la matière de ton entretien annuel et de ton CV.</p>
<h4>Préparer un entretien</h4>
<p>On t'interrogera sur ta motivation, une étude de cas (lire un bilan, proposer un crédit), une mise en situation (annoncer un refus, gérer un impayé) et des questions de risque (quand dire non ?).</p>""",
  """<p><b>Les habitudes des bons chargés d'affaires</b> (synthèse) : ils visitent beaucoup, ils écrivent court et clair, ils connaissent les chiffres de leurs clients, ils disent non quand il faut, ils préviennent tôt leur hiérarchie d'un problème, ils tiennent leurs délais, ils se forment en continu, ils respectent le secret, ils partagent ce qu'ils savent et ils gardent la trace de leurs résultats.</p>
<p><b>Exemple de ligne de carnet (fictif)</b> : « Mars : 4 dossiers montés pour 210 M, 3 accordés ; impayé de la SARL Delta traité en 18 jours par report d'échéance ; client recommandé par la clinique du Plateau ouvert avec 35 M de flux mensuels. »</p>
<p><b>Question classique d'entretien</b> : « Racontez un dossier que vous avez refusé. » On attend les faits, le raisonnement, la façon d'annoncer la décision et ce qu'est devenue la relation.</p>""",
  ["Compétence, résultats chiffrés, réputation.", "Un plan à trois ans avec des objectifs précis.", "Un carnet de réussites tenu chaque mois.", "Préparer motivation, étude de cas, mise en situation et questions de risque."],
  ("Quel outil t'aide le plus à préparer ton entretien annuel ?", ["Un carnet de réussites tenu à jour", "Ta mémoire", "Le classement de l'agence", "Le nombre d'heures passées au bureau"], 0, "Des faits chiffrés, notés au fil de l'eau.")),
 ],
 "quiz": [
  Q("Un bénéficiaire effectif est :", ["Le comptable de l'entreprise", "La personne physique qui possède ou contrôle l'entreprise en dernier ressort", "Le banquier", "Le premier client"], 1, "On remonte jusqu'à la personne physique qui contrôle.", 2),
  Q("En Côte d'Ivoire, le texte LBC/FT/FP en vigueur est :", ["La loi n° 2016-992 seule, inchangée", "L'ordonnance n° 2023-875 du 23 novembre 2023", "Le règlement 15/2002", "L'AUS de 2010"], 1, "L'ordonnance de 2023 transpose la loi uniforme révisée.", 4),
  Q("Qui décide de transmettre une déclaration de soupçon à la CENTIF ?", ["Le chargé d'affaires seul", "La fonction conformité selon la procédure", "Le client", "Le comité de crédit"], 1, "Le chargé d'affaires alerte, la conformité analyse et déclare.", 3),
  Q("Un client te propose une commission pour accélérer son dossier. Tu :", ["Acceptes si le dossier est bon", "Refuses et en rends compte selon la procédure", "Acceptes un petit montant", "Demandes le double"], 1, "Toute commission personnelle est à refuser.", 1),
  Q("Parler des difficultés d'un client à un autre client pour le mettre en garde :", ["Est un service rendu", "Viole le secret professionnel", "Est permis entre commerçants", "Est obligatoire"], 1, "Le secret couvre tout ce qu'on apprend sur le client.", 1),
  Q("Quel signal doit alerter en matière de blanchiment ?", ["Un client qui paie ses salaires par virement", "Des dépôts d'espèces fractionnés sans lien avec l'activité", "Un dépôt à terme", "Une remise de chèques clients"], 1, "Le fractionnement sans justification est un signal classique.", 2),
  Q("Tu as commis une erreur sur une garantie. Que fais-tu ?", ["Tu la caches", "Tu la signales tout de suite pour la corriger", "Tu attends l'audit", "Tu accuses le back-office"], 1, "Une erreur signalée tôt se corrige.", 1),
  Q("Un associé détient 30 % d'une SARL cliente. Dans le cadre ivoirien, est-il bénéficiaire effectif ?", ["Non, il faut 50 %", "Oui, il dépasse 25 % du capital", "Non, seuls les gérants le sont", "Uniquement s'il est salarié"], 1, "Le seuil visé est plus de 25 % du capital ou des droits de vote.", 3),
 ]}


NEW = [("metier", PROSPECTION), ("prospection", DIAGNOSTIC), ("dossier", NOTATION), ("suivi", PILOTAGE), ("recouvrement", CONFORMITE)]

CASES2 = [
 {"id": "c6", "t": "Boutique Kouamé : un CA sans comptabilité", "lvl": "Intermédiaire", "mod": "diagnostic",
  "ctx": "<p>Mme Kouamé tient une boutique d'alimentation générale depuis 7 ans à Abobo. Elle demande 8 M pour acheter un stock d'avance avant les fêtes. Aucune comptabilité. Pièces réunies : relevés bancaires (3,1 M de crédits par mois en moyenne, dont 400 000 de tontine reversée chaque mois), relevé marchand Mobile Money (1,6 M par mois), factures du grossiste (4,4 M d'achats par mois), marge déclarée de 18 % du prix de vente, confirmée par un confrère. Loyer 250 000, trois vendeurs payés 90 000 chacun, électricité 60 000. Prélèvements personnels déclarés : 500 000 par mois.</p>",
  "qs": ["Reconstitue le chiffre d'affaires mensuel par deux méthodes et retiens un chiffre.", "Estime l'excédent mensuel disponible.", "Le besoin de 8 M est-il cohérent ? Quel crédit proposes-tu ?", "Quelles conditions poses-tu ?"],
  "sol": "<p><b>CA</b> : par les flux, 3,1 − 0,4 (la tontine n'est pas une vente) + 1,6 = 4,3 M. Par les achats : 4,4 ÷ 0,82 ≈ 5,37 M. L'écart (environ 20 %) s'explique en partie par les ventes en espèces non déposées, mais on retient la valeur prudente : 4,3 M par mois, environ 52 M par an.</p><p><b>Excédent</b> : marge brute 4,3 × 18 % ≈ 774 000 ; charges 250 000 + 270 000 + 60 000 = 580 000 ; reste ≈ 194 000 avant prélèvements. Avec 500 000 de prélèvements, la boutique s'appauvrit de plus de 300 000 par mois : point à discuter franchement avec la cliente.</p><p><b>Besoin</b> : 8 M de stock représente près de deux mois d'achats, ce qui est plausible pour la saison des fêtes si les ventes suivent. Un crédit de campagne court (3 à 4 mois), dimensionné prudemment (par exemple 5 à 6 M), remboursé par les ventes de fin d'année, est plus adapté qu'un crédit long.</p><p><b>Conditions</b> : domiciliation du compte marchand Mobile Money, déblocage au grossiste sur facture, engagement écrit sur des prélèvements plafonnés pendant le crédit, caution personnelle, point mensuel des ventes.</p>"},
 {"id": "c7", "t": "Le portefeuille hérité de Fanta", "lvl": "Expert", "mod": "pilotage",
  "ctx": "<p>Fanta reprend un portefeuille PME de 1,8 Md d'encours. Elle découvre : 9 dossiers avec impayés de 1 à 30 jours (210 M), 4 dossiers de 31 à 90 jours (160 M), 3 dossiers en douteux dont un ancien de 18 mois (140 M), 11 dossiers jamais revus depuis deux ans, aucune grille d'alerte tenue. Sa direction lui demande de ramener les impayés de plus de 30 jours sous 5 % de l'encours en six mois, sans arrêter le développement.</p>",
  "qs": ["Comment cartographies-tu le portefeuille ?", "Quel plan d'action par catégorie ?", "Quel objectif chiffré poses-tu pour les impayés de plus de 30 jours ?", "Comment communiques-tu avec ta hiérarchie et les clients ?"],
  "sol": "<p><b>Cartographie</b> : un tableau par client (encours, retard, garanties, dernière visite, cause supposée, niveau d'alerte), puis des catégories : sains à revoir, retards courts, retards de 31 à 90 jours, douteux. On consolide les entreprises liées.</p><p><b>Plan</b> : retards courts, appels et visites sous 15 jours avec date de paiement écrite ; 31 à 90 jours, visite, analyse de la cause, restructuration si l'entreprise est viable et le dirigeant s'engage, sinon mise en demeure ; douteux, transfert ou travail avec le contentieux, réalisation des garanties ; dossiers jamais revus, revue annuelle complète en trois mois, en commençant par les plus gros encours.</p><p><b>Objectif</b> : aujourd'hui, plus de 30 jours = 160 + 140 = 300 M, soit 16,7 % de 1,8 Md. Pour passer sous 5 %, il faut descendre sous 90 M : traiter au moins 210 M (régularisation, restructuration saine, sortie du portefeuille par le contentieux). Rappel BCEAO : une créance restructurée ne redevient saine qu'après une période d'observation, elle ne disparaît pas des statistiques du jour au lendemain.</p><p><b>Communication</b> : une note de situation à la direction dès le premier mois, avec la cartographie et le plan ; un point mensuel ; avec les clients, un ton ferme et constructif, sans promesse hors procédure. Elle garde deux demi-journées par semaine pour la prospection afin de ne pas arrêter le développement.</p>"},
]

GLOSS3 = [
 ["Pipeline", "Liste des affaires en cours, de la prospection à l'accord, suivie par étape et par probabilité d'aboutir.", "prospection"],
 ["Pipeline pondéré", "Somme des montants des dossiers en cours multipliés par leur probabilité d'aboutir.", "pilotage"],
 ["Taux de transformation", "Part des contacts ou des rendez-vous qui aboutissent à un client équipé ou à un crédit accordé.", "prospection"],
 ["Vente croisée", "Proposition à un client existant d'autres produits répondant à ses besoins réels (paiements, assurances, placements).", "prospection"],
 ["Taux d'équipement", "Nombre moyen de familles de produits utilisées par un client.", "pilotage"],
 ["Triangulation", "Reconstitution d'un chiffre (souvent le chiffre d'affaires) par plusieurs sources indépendantes qui se confirment.", "diagnostic"],
 ["Compte marchand", "Compte Mobile Money d'un commerçant qui reçoit les paiements de ses clients.", "diagnostic"],
 ["Prélèvements personnels", "Sommes que le dirigeant retire de l'entreprise pour ses besoins privés ; à comparer au résultat.", "diagnostic"],
 ["Matrice des risques", "Tableau qui note chaque risque d'un dossier selon sa probabilité et son impact, avec la mesure d'atténuation.", "notation"],
 ["Grille de notation", "Outil interne qui pondère des critères (dirigeant, rentabilité, structure, garanties…) pour donner une note et une classe de risque.", "notation"],
 ["Entreprises liées", "Sociétés contrôlées par les mêmes personnes ou dépendantes entre elles, traitées comme un seul risque.", "notation"],
 ["Principe des quatre yeux", "Séparation entre la personne qui présente un dossier et celle qui donne l'avis de risque.", "notation"],
 ["Délégation de crédit", "Montant jusqu'auquel un niveau hiérarchique peut décider seul d'un crédit.", "notation"],
 ["Grille d'alerte précoce", "Liste de signaux pondérés dont le total déclenche une action (vert, orange, rouge) avant l'impayé.", "pilotage"],
 ["Coût du risque", "Dotations aux provisions et pertes sur créances, nettes des reprises, sur une période.", "pilotage"],
 ["Bénéficiaire effectif", "Personne physique qui, en dernier ressort, possède ou contrôle un client ; en Côte d'Ivoire, notamment au-delà de 25 % du capital ou des droits de vote.", "conformite"],
 ["CENTIF", "Cellule nationale de traitement des informations financières, qui reçoit les déclarations de soupçon.", "conformite"],
 ["Déclaration de soupçon", "Signalement à la CENTIF d'opérations pouvant provenir du blanchiment ou financer le terrorisme ; le client ne doit jamais en être informé.", "conformite"],
 ["LBC/FT/FP", "Lutte contre le blanchiment de capitaux, le financement du terrorisme et de la prolifération des armes de destruction massive.", "conformite"],
 ["Conflit d'intérêts", "Situation où un intérêt personnel peut influencer une décision professionnelle ; il se déclare.", "conformite"],
 ["Carnet de réussites", "Relevé mensuel de ses résultats concrets, utile pour l'entretien annuel et la carrière.", "conformite"],
]


def check():
    for _, m in NEW:
        for i, q in enumerate(m["quiz"]):
            assert 0 <= q["a"] < len(q["o"]) and q["n"] in (1, 2, 3, 4), (m["id"], i)
        for l in m["lessons"]:
            assert 0 <= l["c"]["a"] < len(l["c"]["o"]), (m["id"], l["t"])
