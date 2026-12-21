# -*- coding: utf-8 -*-
"""CREDERE 1.5.3 : approfondissements, bloc 4 (prospection, diagnostic, notation, pilotage, conformité).
Exemples fictifs."""

DEEP4 = {
# ------------------------------------------------------------------ PROSPECTION
("prospection", "Cibler avant de prospecter"): """
<h4>1. Construire sa fiche de ciblage, colonne par colonne</h4>
<p>Nom de l'entreprise, activité, quartier, taille estimée (employés, véhicules, points de vente), dirigeant et téléphone, source du contact, besoin supposé, priorité (A, B, C), date et résultat du dernier contact, prochaine action.</p>
<h4>2. Noter la priorité</h4>
<ul><li><b>A</b> : activité visible et stable, besoin probable, recommandée par un client.</li>
<li><b>B</b> : activité réelle mais besoin incertain.</li>
<li><b>C</b> : informations trop faibles ou secteur peu prioritaire.</li></ul>
<p>On commence par les A, toujours.</p>
<h4>3. Le pipeline, en pratique</h4>
<p>Chaque prospect avance d'étape en étape : contacté, rendez-vous fait, pièces reçues, dossier monté, présenté au comité, accordé, client équipé. Le lundi matin, tu regardes ce qui est bloqué à chaque étape et tu fixes l'action de la semaine.</p>
<h4>4. Exemple</h4>
<p>Awa a 30 prospects à Treichville. Elle en classe 8 en A (dont 5 recommandés par un grossiste client), 12 en B, 10 en C. Elle appelle les 8 A cette semaine, obtient 5 rendez-vous et deux dossiers dans le mois.</p>
<h4>5. L'erreur fréquente</h4>
<p>Prospecter seulement les entreprises qui demandent du crédit. Les meilleures cibles sont souvent celles qui ont des flux importants et n'ont encore rien demandé.</p>
""",
("prospection", "Prospecter par téléphone, sur le terrain et par message"): """
<h4>1. Préparer une séance d'appels</h4>
<ol><li>Choisir 10 à 15 prospects de priorité A.</li>
<li>Noter pour chacun une phrase d'accroche (qui t'a recommandé, ce que tu sais de son activité).</li>
<li>Bloquer une heure sans interruption, à un moment où les dirigeants répondent (souvent tôt le matin).</li>
<li>Noter le résultat de chaque appel tout de suite.</li></ol>
<h4>2. Après l'appel</h4>
<p>Envoie dans l'heure un court message de confirmation : date, heure, lieu, ton nom et ton numéro. Un rendez-vous confirmé par écrit est beaucoup moins souvent annulé.</p>
<h4>3. La tournée de terrain</h4>
<p>Prépare un itinéraire dans une même zone, avec tes cartes de visite et une présentation d'une page. Sur place, demande le responsable, présente-toi, observe l'activité et repars avec un nom, un numéro et une prochaine étape.</p>
<h4>4. Message type (fictif)</h4>
<p>« Bonjour Monsieur Ouattara, Serge Bamba, chargé d'affaires PME. Merci pour notre échange de ce matin. Je confirme notre rendez-vous jeudi à 10 h à votre atelier de Koumassi. Je vous présenterai en 20 minutes nos solutions pour financer vos stocks. Bonne journée. »</p>
<h4>5. Ce qu'on ne fait pas</h4>
<p>Envoyer une brochure de dix pages au premier contact, insister après deux refus clairs, ou annoncer un taux sans connaître le dossier.</p>
""",
("prospection", "Réussir le premier rendez-vous"): """
<h4>1. La fiche de préparation (à remplir avant de partir)</h4>
<ul><li>Ce que je sais déjà de l'entreprise.</li>
<li>Mes trois hypothèses de besoin.</li>
<li>Mes dix questions ouvertes.</li>
<li>Mon objectif concret pour ce rendez-vous.</li>
<li>Les documents que j'apporte.</li></ul>
<h4>2. Pendant l'entretien : écouter avec méthode</h4>
<p>Prends des notes en trois colonnes : <b>faits</b> (chiffres, noms, délais), <b>besoins</b> exprimés ou devinés, <b>points à vérifier</b>. Reformule toutes les dix minutes pour vérifier que tu as bien compris.</p>
<h4>3. Conclure</h4>
<p>Résume ce que tu as compris, donne la liste écrite des pièces à fournir avec une date, fixe le prochain rendez-vous. Le soir, envoie un message de remerciement qui reprend la liste.</p>
<h4>4. Exemple de liste remise</h4>
<p>Statuts et extrait RCCM, DFE, états financiers 2023 à 2025 avec preuve de dépôt, relevés bancaires des 12 derniers mois dans toutes les banques, liste des cinq premiers clients et fournisseurs, devis de l'équipement.</p>
<h4>5. L'indicateur de réussite</h4>
<p>Un bon premier rendez-vous se termine avec un deuxième rendez-vous daté et une liste de pièces acceptée. Sans cela, le contact meurt dans les semaines qui suivent.</p>
""",
("prospection", "Argumenter, traiter les objections et négocier"): """
<h4>1. Préparer ses arguments, produit par produit</h4>
<p>Pour chaque produit que tu proposes, écris une phrase « bénéfice » adaptée au client. Exemple pour une avance sur factures : « Vous êtes payé dès que vous livrez, sans attendre les 60 jours de vos clients. »</p>
<h4>2. La méthode face à une objection</h4>
<ol><li><b>Écouter</b> jusqu'au bout sans couper.</li>
<li><b>Reformuler</b> : « Si je comprends bien, c'est le montant des frais qui vous gêne ? »</li>
<li><b>Répondre</b> avec un fait ou un chiffre.</li>
<li><b>Vérifier</b> : « Est-ce que cela répond à votre question ? »</li></ol>
<h4>3. Calculer le coût total devant le client</h4>
<p>Prends le simulateur TEG de l'appli : saisis le montant, la durée, le taux, les frais et l'assurance. Montre le coût total en francs. Un client comprend « 895 000 FCFA sur un an » mieux que « 11 % ».</p>
<h4>4. Préparer sa négociation</h4>
<p>Avant le rendez-vous, écris : ce que tu peux accorder seul, ce qui demande un accord, et ce que tu demandes en échange (domiciliation, paiement des salaires, garantie). Ne cède jamais sur une condition de sécurité du dossier.</p>
<h4>5. Le piège</h4>
<p>S'aligner sur l'offre d'une autre banque sans l'avoir vue. Demande-la : souvent, l'écart vient d'une garantie que l'autre banque exige ou de frais cachés.</p>
""",
("prospection", "Vendre une offre globale"): """
<h4>1. Faire le point d'équipement d'un client</h4>
<p>Liste les familles de produits : compte, moyens de paiement, banque à distance, encaissements, financements, international, assurances, placements. Coche ce que le client a déjà chez toi et ce qu'il a ailleurs.</p>
<h4>2. Repérer les besoins non couverts</h4>
<ul><li>Il paie ses salaires en espèces : paiement groupé par virement.</li>
<li>Il encaisse beaucoup par Mobile Money : collecte et rapatriement sur son compte.</li>
<li>Il importe : crédit documentaire ou transferts.</li>
<li>Il a une trésorerie qui dort en fin d'année : dépôt à terme.</li>
<li>Il dépend d'un seul dirigeant : assurance homme clé ou décès-invalidité.</li></ul>
<h4>3. Proposer au bon moment</h4>
<p>À l'ouverture du compte, à la mise en place d'un crédit, à la revue annuelle. Jamais pendant une relance d'impayé.</p>
<h4>4. Exemple</h4>
<p>Une clinique privée a un crédit d'équipement chez toi mais encaisse ses patients et ses assurances dans une autre banque. En proposant un terminal de paiement et la domiciliation des remboursements des assureurs, tu gagnes des flux qui te montrent l'activité réelle et sécurisent le crédit.</p>
""",
# ------------------------------------------------------------------ DIAGNOSTIC
("diagnostic", "La visite de diagnostic"): """
<h4>1. La grille d'observation à remplir sur place</h4>
<p>Pour chaque élément, note ce que tu vois et une appréciation (bon, moyen, faible) : local, stock, machines, véhicules, personnel présent, clients présents, tenue des registres, voisinage. Ajoute les chiffres donnés par le dirigeant.</p>
<h4>2. Les questions qui vérifient les chiffres</h4>
<ul><li>« Combien de clients aujourd'hui ? » puis compare avec ce que tu observes pendant une heure.</li>
<li>« Combien de sacs vendez-vous par jour ? » puis compare avec le stock et les achats.</li>
<li>« Combien de jours de stock gardez-vous ? » puis regarde le magasin.</li></ul>
<h4>3. Le compte rendu, en cinq rubriques</h4>
<ol><li>Date, lieu, personnes rencontrées.</li>
<li>Ce qui a été vu.</li>
<li>Les chiffres recueillis.</li>
<li>Les écarts avec les documents.</li>
<li>Les points à vérifier et la suite.</li></ol>
<h4>4. Exemple</h4>
<p>Visite d'une quincaillerie à Yopougon : magasin propre, stock varié, 6 employés présents sur 8 déclarés (2 en livraison, vérifié), 15 clients en une heure, cahier de caisse tenu chaque jour. Écart : le stock paraît plus faible que celui du bilan. À vérifier avec l'inventaire de fin d'année.</p>
""",
("diagnostic", "Évaluer le dirigeant et sa gestion"): """
<h4>1. Préparer l'entretien avec le dirigeant</h4>
<p>Prévois des questions par axe : parcours (« Comment avez-vous appris le métier ? »), engagements (« Avez-vous déjà eu des retards de paiement ? Pourquoi ? »), gestion (« Quelle est votre marge sur vos trois produits principaux ? »), situation personnelle (« Avez-vous d'autres crédits à titre personnel ? »), vision (« Où sera l'entreprise dans trois ans ? »).</p>
<h4>2. Vérifier ce qu'il dit</h4>
<ul><li>Références : deux fournisseurs et, si possible, un client important.</li>
<li>CIP et BIC, avec son accord, pour ses incidents et ses crédits.</li>
<li>Cohérence entre ses chiffres et les relevés bancaires.</li></ul>
<h4>3. Mesurer la séparation entre l'entreprise et la famille</h4>
<p>Regarde sur les relevés les retraits en espèces réguliers, les virements vers des comptes personnels, les dépenses sans lien avec l'activité. Additionne-les sur l'année et compare au résultat.</p>
<h4>4. Prévoir la continuité</h4>
<p>Qui signe en son absence ? Qui connaît les clients et les fournisseurs ? Un adjoint identifié, des procurations bancaires claires et une assurance décès-invalidité réduisent fortement le risque.</p>
<h4>5. Exemple</h4>
<p>Une gérante de pressing donne des chiffres précis, ses fournisseurs la décrivent comme ponctuelle, mais ses retraits personnels représentent 90 % du résultat. Le dossier passe, avec une condition : un plafond de prélèvements pendant la durée du crédit.</p>
""",
("diagnostic", "La logique de trésorerie par secteur"): """
<h4>1. Dessiner le cycle d'un client</h4>
<p>Trace une ligne du temps : jour où il paie ses fournisseurs, durée de transformation ou de stockage, jour où il livre, jour où son client paie. L'écart entre le premier paiement et le dernier encaissement, c'est ce qu'il faut financer.</p>
<h4>2. Trois cycles ivoiriens typiques (chiffres fictifs)</h4>
<ul><li><b>Collecte d'anacarde</b> : achats concentrés de février à mai, payés comptant aux producteurs ; vente à l'exportateur ensuite. Besoin : crédit de campagne de quelques mois, garanti par le stock en magasin contrôlé.</li>
<li><b>Transport urbain</b> : recettes chaque jour, souvent en espèces ; grosses dépenses de pièces et de pneus irrégulières. Besoin : renouvellement des véhicules et petite ligne pour l'entretien.</li>
<li><b>BTP sur marché public</b> : avance de démarrage, puis décomptes payés plusieurs mois après les travaux, et retenue de garantie. Besoin : avance sur marché, cautions.</li></ul>
<h4>3. Comparer avec le secteur</h4>
<p>Interroge d'autres clients du même secteur, lis les rapports professionnels, note les délais habituels. Un client très différent de ses concurrents doit expliquer pourquoi.</p>
<h4>4. Le piège</h4>
<p>Appliquer à tous les clients le même découvert « standard ». Un crédit qui ne suit pas le cycle se rembourse mal, même chez un bon client.</p>
""",
("diagnostic", "Reconstituer l'activité quand les comptes sont faibles"): """
<h4>1. Le tableau de reconstitution, étape par étape</h4>
<ol><li><b>Relevés bancaires</b> : additionne les crédits de chaque mois, puis retire les apports du dirigeant, les prêts reçus, les virements entre comptes et les chèques revenus impayés.</li>
<li><b>Mobile Money</b> : fais imprimer le relevé du compte marchand ; ne garde que les encaissements clients.</li>
<li><b>Achats</b> : additionne les factures des fournisseurs et applique la formule CA = achats ÷ (1 − taux de marge).</li>
<li><b>Capacité</b> : capacité maximale × taux d'utilisation réaliste.</li>
<li><b>Comparaison</b> : retiens le chiffre le plus prudent parmi ceux qui se confirment.</li></ol>
<h4>2. Trouver le bon taux de marge</h4>
<p>Demande au dirigeant ses prix d'achat et de vente sur ses trois produits principaux, vérifie avec ses factures et avec un autre commerçant du secteur. Attention : une marge de 25 % du prix de vente n'est pas la même chose qu'un coefficient de 25 % sur le prix d'achat.</p>
<h4>3. Exemple complet</h4>
<p>Relevés : 4,0 M de crédits mensuels dont 0,5 M d'apports du gérant, soit 3,5 M de ventes. Mobile Money : 1,2 M. Achats : 3,9 M avec 20 % de marge sur prix de vente, soit 4,9 M de CA. Flux : 4,7 M. Les deux sources se confirment à 4 % près : on retient 4,7 M par mois.</p>
<h4>4. Dans la note</h4>
<p>Présente le tableau complet, le chiffre retenu et la mention « chiffre d'affaires reconstitué, comptes non probants ».</p>
""",
# ------------------------------------------------------------------ NOTATION
("notation", "Familles de risques et matrice"): """
<h4>1. Remplir la matrice, ligne par ligne</h4>
<ol><li>Nomme le risque concrètement : pas « risque commercial » mais « 70 % du CA avec la société X ».</li>
<li>Note la probabilité : faible, moyenne, forte, en t'appuyant sur ce que tu as vu.</li>
<li>Note l'impact : que deviendrait le remboursement si ce risque arrivait ?</li>
<li>Écris la parade : condition, garantie, assurance, suivi.</li>
<li>Vérifie que chaque parade figure bien dans les conditions de la décision.</li></ol>
<h4>2. Les parades les plus utiles</h4>
<ul><li>Domiciliation des recettes : le remboursement passe par la banque.</li>
<li>Cession ou nantissement des créances sur le gros client.</li>
<li>Assurances : décès-invalidité, multirisque, bris de machine, flotte.</li>
<li>Échéances calées sur la saison.</li>
<li>Covenants simples : transmettre une situation tous les trimestres, ne pas distribuer de dividendes au-delà d'un seuil.</li></ul>
<h4>3. Exemple</h4>
<p>Pour une imprimerie qui dépend à 60 % d'un ministère, la matrice fait ressortir le risque de retard de paiement public (probabilité forte, impact fort). Parade : nantissement des marchés, domiciliation des paiements et ligne de trésorerie limitée au montant des factures visées.</p>
""",
("notation", "La grille de notation interne"): """
<h4>1. Noter chaque critère, avec des repères</h4>
<p>Exemple pour la structure financière : 5 si l'autonomie dépasse 40 %, 4 entre 30 et 40 %, 3 entre 20 et 30 %, 2 entre 10 et 20 %, 1 en dessous. Chaque banque a ses repères : l'important est que tous les chargés d'affaires notent de la même façon.</p>
<h4>2. Calculer pas à pas</h4>
<ol><li>Note chaque critère sur 5.</li>
<li>Multiplie par son poids.</li>
<li>Additionne : c'est la note finale.</li>
<li>Lis la classe correspondante.</li></ol>
<h4>3. Utiliser la note</h4>
<ul><li>Classe A : décision plus rapide, conditions standard.</li>
<li>Classe B : conditions standard, suivi normal.</li>
<li>Classe C : garanties renforcées, suivi rapproché, montant prudent.</li>
<li>Classe D : refus ou restructuration.</li></ul>
<p>Et surtout : le critère le plus faible devient le plan d'action. Trésorerie notée 2 : objectif de réduction des délais clients et suivi mensuel.</p>
<h4>4. Garder un regard critique</h4>
<p>Si la note te paraît contredire ce que tu as vu, écris-le dans la note de crédit. La grille sert à homogénéiser, pas à remplacer ton jugement.</p>
""",
("notation", "Concentration, entreprises liées et double regard"): """
<h4>1. Repérer un groupe</h4>
<p>Questions à poser : le dirigeant ou les associés ont-ils d'autres sociétés ? Ces sociétés se vendent-elles des biens, se prêtent-elles de l'argent, partagent-elles des locaux ou des salariés ? Une société garantit-elle les dettes d'une autre ? Si oui, on les traite comme un seul risque.</p>
<h4>2. Faire l'organigramme</h4>
<p>Dessine les sociétés, les pourcentages de détention et les flux entre elles. Additionne les encours de toutes les sociétés du groupe dans ta banque, et si possible dans les autres (BIC).</p>
<h4>3. Accepter le double regard</h4>
<p>L'analyste risque te pose des questions qui te paraissent parfois gênantes. C'est son rôle. Réponds par écrit, avec des faits. Si vous restez en désaccord, le comité tranche avec les deux avis.</p>
<h4>4. Exemple</h4>
<p>Trois SARL d'un même dirigeant : une quincaillerie (120 M), une société de BTP (180 M), une SCI qui loue l'immeuble de la quincaillerie (90 M). La demande de 150 M du BTP porte le groupe à 540 M. Le comité examine le groupe entier et demande les comptes des trois sociétés.</p>
""",
("notation", "Présenter en comité et annoncer la décision"): """
<h4>1. Préparer sa présentation</h4>
<ol><li>Relis la note et prépare une fiche d'une page avec les chiffres clés.</li>
<li>Entraîne-toi à présenter en 5 à 7 minutes, chronomètre en main.</li>
<li>Prépare la réponse aux trois questions les plus probables.</li>
<li>Apporte les pièces sensibles (expertise, contrat principal, relevés).</li></ol>
<h4>2. Pendant le comité</h4>
<p>Commence par la demande et ta recommandation, puis les forces, les faiblesses et leurs parades. Si tu ne connais pas une réponse, dis-le et engage-toi à la donner.</p>
<h4>3. Après le comité</h4>
<ul><li>Note la décision exacte et les conditions.</li>
<li>Appelle le client le jour même.</li>
<li>Envoie la notification écrite.</li>
<li>Prépare la liste des conditions à lever avant le déblocage.</li></ul>
<h4>4. Annoncer un accord sous conditions</h4>
<p>« Le comité a donné son accord pour 42 M sur 4 ans. Deux conditions : verser votre apport de 10 M et domicilier 70 % de vos ventes chez nous. Dès que l'apport est sur le compte, nous signons. »</p>
""",
("notation", "Les questions du comité"): """
<h4>1. Ta fiche anti-questions</h4>
<p>Avant chaque comité, réponds en une ligne à ces questions :</p>
<ul><li>Depuis quand le client est-il chez nous, et comment s'est-il comporté ?</li>
<li>D'où viennent les chiffres : comptes certifiés, déposés, reconstitués ?</li>
<li>Qu'as-tu vu à la visite ?</li>
<li>Qui sont les trois premiers clients et que pèsent-ils ?</li>
<li>Quel est le DSCR, normal et en scénario dégradé ?</li>
<li>Les garanties sont-elles libres, inscrites, assurées ? Quelle couverture après décote ?</li>
<li>Quel est l'encours total sur le groupe ?</li>
<li>Que ferons-nous au premier signe de difficulté ?</li></ul>
<h4>2. Exemple de réponses courtes</h4>
<p>« Client depuis 2021, aucun incident. Comptes 2025 déposés aux impôts, non certifiés ; chiffre d'affaires confirmé par les relevés à 6 % près. Premier client : 28 % du CA. DSCR 1,4, 1,15 avec 15 % de ventes en moins. Hypothèque de premier rang, couverture 85 %. »</p>
<h4>3. Après chaque comité</h4>
<p>Note les questions qu'on t'a posées et que tu n'avais pas prévues. Ta fiche s'enrichit à chaque dossier.</p>
""",
# ------------------------------------------------------------------ PILOTAGE
("pilotage", "La mise en place et le déblocage des fonds"): """
<h4>1. La check-list de mise en place</h4>
<p>Avant de demander le déblocage, coche : décision écrite reçue ; contrat signé par les bonnes personnes ; garanties signées et inscrites (bordereaux au dossier) ; assurances avec la banque bénéficiaire ; apport versé ; conditions particulières levées ; échéancier remis au client ; contrôle du back-office fait.</p>
<h4>2. Choisir le mode de déblocage</h4>
<ul><li>Équipement : virement au fournisseur contre facture définitive.</li>
<li>Construction ou aménagement : tranches sur constat d'avancement, avec photos et attestation.</li>
<li>Stock : tirages au fur et à mesure des achats justifiés.</li></ul>
<h4>3. La visite à 30 jours</h4>
<p>Vérifie que le bien est livré, installé et utilisé. Prends une photo, relève le numéro de série, mets à jour le dossier de garantie.</p>
<h4>4. Exemple</h4>
<p>Pour un crédit de 25 M destiné à une chambre froide, le chargé d'affaires vire 25 M au fournisseur à la livraison, visite trois semaines plus tard, constate l'installation et relève le numéro de série pour l'acte de gage.</p>
""",
("pilotage", "Détecter tôt avec une grille d'alerte"): """
<h4>1. Mettre en place la routine</h4>
<ol><li>Chaque matin : liste des échéances impayées et des dépassements.</li>
<li>Chaque semaine : grille d'alerte sur les clients qui ont bougé.</li>
<li>Chaque mois : revue des clients en orange et en rouge avec ta hiérarchie.</li></ol>
<h4>2. Remplir la grille pour un client</h4>
<p>Coche chaque signal observé, additionne les points, lis le niveau. Note la date et l'action décidée. La grille n'a de valeur que si l'action suit.</p>
<h4>3. Les actions par niveau</h4>
<ul><li>Vert : suivi normal.</li>
<li>Orange : appel et visite dans la semaine, plan d'action écrit.</li>
<li>Rouge : comité de suivi, mesures conservatoires possibles, restructuration ou recouvrement.</li></ul>
<h4>4. Exemple</h4>
<p>Un grossiste passe de 2 à 7 points en un mois (découvert saturé deux mois, chèque rejeté, documents en retard). Visite : il a perdu un contrat de distribution. Plan : réduction progressive du découvert, avance sur factures de ses autres clients, point mensuel.</p>
""",
("pilotage", "Fidéliser et faire grandir les bons clients"): """
<h4>1. Construire son calendrier de contacts</h4>
<p>Classe tes clients selon leur valeur : stratégiques, importants, courants. Fixe pour chaque classe une fréquence de visites et d'appels, et inscris-la dans ton agenda pour l'année.</p>
<h4>2. Les gestes qui comptent</h4>
<ul><li>Répondre dans la journée, même pour dire « je reviens vers vous jeudi ».</li>
<li>Prévenir avant un changement (nouvelles conditions, nouveau chargé d'affaires).</li>
<li>Partager une information utile sur son secteur.</li>
<li>Féliciter pour une réussite (nouveau marché, nouvelle agence).</li></ul>
<h4>3. Traiter une réclamation en cinq étapes</h4>
<ol><li>Écouter sans se défendre.</li><li>Reconnaître ce qui ne va pas.</li><li>Corriger vite.</li><li>Rendre compte au client.</li><li>Vérifier qu'il est satisfait une semaine après.</li></ol>
<h4>4. Exemple</h4>
<p>Un client attend depuis trois semaines le renouvellement de sa ligne. Tu le reçois, reconnais le retard, obtiens la décision en cinq jours et fixes un rendez-vous trimestriel. Il te recommande ensuite un confrère.</p>
""",
("pilotage", "Le tableau de bord et la rentabilité du portefeuille"): """
<h4>1. Construire son tableau de bord</h4>
<p>Une ligne par indicateur, avec l'objectif, le réalisé du mois, l'écart et un commentaire. Exemple : nouveaux clients (objectif 3, réalisé 2), encours de crédit, dépôts, impayés de plus de 30 jours, dossiers en alerte, délai moyen de réponse.</p>
<h4>2. Lire les écarts</h4>
<p>Un écart négatif demande une explication et une action. Un indicateur de risque qui se dégrade passe avant un objectif commercial non atteint.</p>
<h4>3. Calculer la contribution de son portefeuille</h4>
<p>Marge d'intérêts + commissions − charges imputées − coût du risque. Exemple fictif : 96 + 38 − 52 − 41 = 41 M. Réduire de moitié le coût du risque ajouterait 20 M, soit l'équivalent de dizaines de nouveaux clients moyens.</p>
<h4>4. Les rituels</h4>
<p>Le quotidien (impayés), l'hebdomadaire (pipeline, planning), le mensuel (tableau de bord complet), le trimestriel (clients en alerte), l'annuel (bilan et objectifs).</p>
""",
("pilotage", "Organiser son temps et son énergie"): """
<h4>1. Faire son bilan d'une semaine</h4>
<p>Note chaque soir, pendant une semaine, le temps passé en visites, analyse, suivi, prospection, administratif, réunions. Compare avec une répartition cible. Le plus souvent, le terrain et la prospection sont trop faibles.</p>
<h4>2. Protéger les créneaux importants</h4>
<p>Bloque dans l'agenda deux demi-journées de terrain et une heure de prospection par semaine, comme de vrais rendez-vous.</p>
<h4>3. Les gains de temps concrets</h4>
<ul><li>Modèles de note, de liste de pièces, de messages.</li>
<li>Appels regroupés en début de matinée.</li>
<li>Visites regroupées par quartier.</li>
<li>Pièces collectées par l'assistant.</li></ul>
<h4>4. Tenir dans la durée</h4>
<p>Le métier met sous pression : objectifs, impayés, clients exigeants. Garder du sommeil, des pauses et parler tôt à son responsable d'une surcharge fait partie du professionnalisme.</p>
""",
# ------------------------------------------------------------------ CONFORMITE
("conformite", "Connaître son client (KYC) et lutter contre le blanchiment"): """
<h4>1. Le dossier KYC d'une entreprise, étape par étape</h4>
<ol><li>Identifier la société : statuts, extrait RCCM, DFE.</li>
<li>Identifier ses représentants : pièces d'identité, pouvoirs.</li>
<li>Identifier les bénéficiaires effectifs : remonter jusqu'aux personnes physiques qui détiennent plus de 25 % ou contrôlent l'entreprise.</li>
<li>Comprendre l'activité et le fonctionnement attendu du compte : montants, fréquence, pays.</li>
<li>Vérifier les listes de sanctions et le statut de personne politiquement exposée.</li>
<li>Classer le client par niveau de risque et fixer la fréquence de mise à jour.</li></ol>
<h4>2. Surveiller dans la durée</h4>
<p>Compare les opérations au profil attendu. Un commerce de quartier qui reçoit soudain des virements de l'étranger, une entreprise qui rembourse un gros crédit en espèces par des tiers : ce sont des écarts à documenter.</p>
<h4>3. Face à un doute</h4>
<p>Tu notes les faits (dates, montants, personnes), tu transmets à la conformité selon la procédure, et tu continues à servir le client normalement, sans jamais lui dire qu'un signalement est en cours. C'est la conformité qui décide de déclarer à la CENTIF.</p>
""",
("conformite", "Déontologie : tenir bon quand c'est difficile"): """
<h4>1. Des situations concrètes et la bonne conduite</h4>
<ul><li><b>Un client t'offre un cadeau de valeur</b> : tu refuses poliment et tu en informes ta hiérarchie selon la politique de la banque.</li>
<li><b>Un proche demande un crédit dans ton portefeuille</b> : tu déclares le lien et un collègue traite le dossier.</li>
<li><b>Ton supérieur te demande d'oublier une pièce manquante</b> : tu demandes une instruction écrite et tu fais figurer la réserve dans le dossier.</li>
<li><b>Un ami te demande des nouvelles d'un client</b> : tu ne dis rien, même en privé.</li></ul>
<h4>2. Le secret professionnel au quotidien</h4>
<p>Pas de dossier client sur une messagerie personnelle, pas de photo de document sur ton téléphone personnel, pas de discussion de dossier dans un lieu public, écran verrouillé quand tu t'absentes.</p>
<h4>3. Quand tu as fait une erreur</h4>
<p>Tu la signales tout de suite à ton responsable, avec ce qui s'est passé et ce que tu proposes pour corriger. Une erreur cachée découverte plus tard coûte beaucoup plus cher, à la banque et à toi.</p>
""",
("conformite", "Construire sa carrière"): """
<h4>1. Ton plan sur trois ans, à écrire</h4>
<p>Une page : le poste visé dans trois ans, les compétences qui manquent, les formations à suivre, les résultats à obtenir chaque année, les personnes qui peuvent t'aider.</p>
<h4>2. Les compétences à développer</h4>
<ul><li>Technique : analyse financière avancée, droit des sûretés, réglementation BCEAO.</li>
<li>Commerciale : négociation, développement de portefeuille.</li>
<li>Personnelle : rédaction, prise de parole en comité, gestion du temps, management.</li></ul>
<h4>3. Tenir son carnet de réussites</h4>
<p>Chaque fin de mois : dossiers montés et accordés, montants, clients conquis, impayés évités, retours positifs. À l'entretien annuel, ces faits parlent pour toi.</p>
<h4>4. Préparer un entretien</h4>
<p>Prépare deux dossiers que tu peux raconter (un accordé, un refusé), entraîne-toi à lire un bilan en dix minutes, et prépare ta réponse à « Quand faut-il dire non à un client ? ».</p>
""",
}
