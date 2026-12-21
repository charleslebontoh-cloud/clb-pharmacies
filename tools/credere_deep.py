# -*- coding: utf-8 -*-
"""CREDERE 1.5.0 : approfondissements « Pour bien comprendre » (bloc 1 : modules 1 à 3) et fiches des sigles.
Faits vérifiés le 21 décembre 2026 : servicepublic.gouv.ci (identifiant unique IDU, attestation de régularité de
situation fiscale), liste des pièces du CEPICI pour une SARL (coûts RCCM, CNPS, IDU), DGI (DFE).
Exemples chiffrés fictifs."""

DEEP = {
# ------------------------------------------------------------------ BASES
("bases", "Le compte bancaire"): """
<h4>1. Le compte, pas à pas</h4>
<p>Un compte est un tableau à deux colonnes tenu par la banque au nom du client. La colonne <b>crédit</b> reçoit ce qui entre (versement d'espèces, virement reçu, chèque encaissé). La colonne <b>débit</b> reçoit ce qui sort (retrait, chèque payé, prélèvement). Le <b>solde</b> est la différence. Quand le solde est positif, le compte est <b>créditeur</b> : le client a de l'argent à la banque. Quand il est négatif, il est <b>débiteur</b> : c'est la banque qui avance de l'argent au client.</p>
<p><b>Attention au vocabulaire</b> : vu de la banque, un compte créditeur est une dette (la banque doit cet argent au client) et un compte débiteur est une créance (le client doit cet argent à la banque). C'est pourquoi les dépôts figurent au passif du bilan d'une banque et les crédits à son actif.</p>
<h4>2. Découvert et facilité de caisse</h4>
<ul><li>La <b>facilité de caisse</b> est un débit autorisé de quelques jours, par exemple pour payer les salaires le 30 en attendant les encaissements du 5.</li>
<li>Le <b>découvert</b> est un débit autorisé plus long, souvent renouvelé chaque année, pour un besoin de trésorerie plus durable.</li></ul>
<p>Les deux sont de vrais crédits : ils s'analysent comme un prêt, avec un plafond, un taux et une date de fin.</p>
<h4>3. Ouvrir le compte d'une entreprise ivoirienne : les pièces et ce qu'on vérifie</h4>
<ul><li><b>Les statuts</b> : forme (SARL, SA, SAS…), capital, associés, objet social, qui peut engager la société. On vérifie que l'activité réelle correspond à l'objet social.</li>
<li><b>L'extrait du RCCM</b> (Registre du Commerce et du Crédit Mobilier), délivré par le greffe du tribunal de commerce : il prouve que la société existe, donne son numéro d'immatriculation, son siège et ses dirigeants. Les banques demandent en général un extrait récent.</li>
<li><b>La DFE</b> (Déclaration Fiscale d'Existence), délivrée par la Direction Générale des Impôts : elle prouve que l'entreprise est connue des impôts et indique son numéro de compte contribuable et son régime d'imposition.</li>
<li><b>Les pièces d'identité</b> du gérant et des personnes qui détiennent ou contrôlent la société (les bénéficiaires effectifs).</li>
<li><b>Le justificatif du siège</b> : bail ou titre de propriété, plan de localisation.</li></ul>
<p>Depuis la mise en place de l'<b>identifiant unique (IDU)</b> attribué à la création au guichet unique du CEPICI, un seul numéro remplace le numéro du registre de commerce, le compte contribuable, l'immatriculation CNPS et le code importateur. Sur les documents anciens, tu trouveras encore les numéros séparés.</p>
<h4>4. Les pièges fréquents</h4>
<ul><li>Un extrait RCCM où le gérant n'est plus le même que celui qui signe : demande le procès-verbal de nomination.</li>
<li>Une adresse de siège qui n'existe pas à la visite : signal de société de façade.</li>
<li>Un associé « prête-nom » : la personne qui décide vraiment n'apparaît nulle part. On remonte jusqu'à elle.</li></ul>
""",
("bases", "Le chèque"): """
<h4>1. Les trois personnes du chèque</h4>
<p>Le <b>tireur</b> signe le chèque : c'est le titulaire du compte. Le <b>tiré</b> est la banque qui paie. Le <b>bénéficiaire</b> reçoit l'argent. Exemple : la SARL Kanga (tireur) remet à son fournisseur Bâtir Plus (bénéficiaire) un chèque tiré sur sa banque (tiré).</p>
<h4>2. Les six mentions, une par une</h4>
<ol><li>Le mot <b>« chèque »</b> dans le texte.</li><li>L'<b>ordre pur et simple de payer</b> une somme déterminée (« Payez contre ce chèque… »), sans condition.</li><li>Le <b>nom du tiré</b>, la banque.</li><li>Le <b>lieu de paiement</b>.</li><li>La <b>date et le lieu de création</b>.</li><li>La <b>signature</b> du tireur.</li></ol>
<p>Si l'une manque, le titre ne vaut pas chèque (Règlement n° 15/2002/CM/UEMOA). Le nom du bénéficiaire n'est pas obligatoire : un chèque peut être « au porteur », mais c'est dangereux en cas de perte.</p>
<h4>3. Ce que vérifie le guichet avant de payer</h4>
<ul><li>Montant en lettres et en chiffres : en cas de différence, <b>les lettres l'emportent</b>.</li><li>Signature conforme au spécimen déposé.</li><li>Pas de rature ni de surcharge.</li><li>Provision suffisante et compte non bloqué.</li><li>Opposition éventuelle.</li></ul>
<h4>4. Les délais de présentation</h4>
<p>Le chèque est payable à vue, même s'il porte une date future. Il doit être présenté dans un délai qui dépend des lieux : <b>8 jours</b> s'il est émis et payable dans le même État, plus long entre États de l'UEMOA ou depuis l'extérieur (20, 45 ou 70 jours). Passé ce délai, la banque peut encore payer si la provision existe, mais le porteur perd certains recours.</p>
<h4>5. L'opposition</h4>
<p>On ne peut faire opposition que pour des causes limitées : <b>perte, vol, utilisation frauduleuse</b> ou procédure collective du porteur. Un client qui fait opposition « parce que la marchandise ne lui plaît pas » commet une faute.</p>
""",
("bases", "La remise de chèque"): """
<h4>1. Le circuit complet d'une remise</h4>
<ol><li>Le client remplit un <b>bordereau de remise</b> : nombre de chèques, montant de chacun, total.</li>
<li>Le guichet contrôle chaque chèque (mentions, endossement au dos par le bénéficiaire, cohérence avec le bordereau).</li>
<li>Les chèques tirés sur une autre banque partent en <b>compensation</b> : c'est le système interbancaire SICA-UEMOA qui échange les chèques entre banques et calcule ce que chacune doit aux autres. Le règlement d'un chèque intervient en principe le jour ouvré suivant.</li>
<li>Le compte du client est crédité, souvent <b>« sauf bonne fin »</b> : si le chèque revient impayé, la banque reprend la somme.</li></ol>
<h4>2. La contre-passation</h4>
<p>Contre-passer, c'est annuler une écriture par une écriture inverse. Si le chèque de 1 200 000 FCFA revient sans provision, la banque débite 1 200 000 FCFA du compte de son client et lui rend le chèque avec le motif du rejet.</p>
<h4>3. Date de valeur et disponibilité</h4>
<p>La date d'opération est le jour où la banque enregistre la remise. La date de valeur est celle à partir de laquelle l'argent compte pour le calcul des intérêts. Pour un client à découvert, quelques jours d'écart sur de grosses remises changent le montant des agios.</p>
<h4>4. Pourquoi le chargé d'affaires s'y intéresse</h4>
<ul><li>Les remises montrent l'activité réelle : un client qui annonce 50 millions de ventes par mois et remet 8 millions de chèques doit expliquer où passe le reste.</li>
<li>Des chèques impayés à répétition sur les remises révèlent des clients fragiles chez ton client.</li>
<li>Laisser tirer sur des remises non encore encaissées revient à accorder un crédit sans analyse.</li></ul>
""",
("bases", "Le virement et le prélèvement"): """
<h4>1. Le virement, étape par étape</h4>
<p>Le donneur d'ordre demande à sa banque de transférer une somme vers le compte d'un bénéficiaire. Il doit donner le <b>RIB</b> (relevé d'identité bancaire) du bénéficiaire : code banque, code guichet, numéro de compte et clé. La banque débite son client et transmet l'ordre.</p>
<ul><li>Si les deux comptes sont dans la même banque, c'est un virement interne, immédiat.</li>
<li>Entre deux banques de l'UEMOA, les virements de montant courant passent par <b>SICA-UEMOA</b> ; les gros montants et les opérations urgentes passent par <b>STAR-UEMOA</b>, le système de règlement brut en temps réel de la BCEAO, où chaque ordre est réglé un par un, immédiatement.</li></ul>
<h4>2. Le virement permanent et le paiement des salaires</h4>
<p>Une entreprise peut programmer des virements réguliers (loyer, échéance) ou envoyer un fichier de paie : la banque crédite tous les salariés en une fois. Pour le chargé d'affaires, une PME qui paie ses salaires chez lui donne une image fidèle de sa masse salariale.</p>
<h4>3. Le prélèvement</h4>
<p>C'est l'inverse : le créancier (une compagnie d'électricité, un assureur, la banque elle-même pour une échéance de prêt) vient chercher l'argent sur le compte du débiteur, avec son autorisation écrite. Un prélèvement rejeté pour défaut de provision est un signal d'alerte au même titre qu'un chèque impayé.</p>
<h4>4. Les fraudes à connaître</h4>
<p>La plus courante : un faux message « du fournisseur » annonce un changement de RIB. Le client vire sur le compte d'un escroc. Règle : un changement de coordonnées bancaires se confirme toujours par un appel à un numéro déjà connu, jamais à celui indiqué dans le message.</p>
""",
("bases", "Le chèque sans provision"): """
<h4>1. Qu'est-ce que la provision ?</h4>
<p>La provision est l'argent disponible sur le compte du tireur au moment où le chèque est présenté : solde créditeur ou découvert autorisé non utilisé. Si elle manque, la banque refuse de payer : le chèque est <b>rejeté</b>.</p>
<h4>2. Ce qui se passe ensuite</h4>
<ol><li>La banque remet au bénéficiaire un <b>certificat de non-paiement</b> (ou attestation de rejet), qui lui permet d'agir contre le tireur.</li>
<li>Elle adresse au tireur une <b>lettre d'injonction</b> : il doit régulariser, en approvisionnant son compte ou en payant directement le bénéficiaire.</li>
<li>Il dispose de <b>30 jours</b>. S'il régularise, l'incident est clos.</li>
<li>Sinon, il est <b>interdit d'émettre des chèques pendant cinq ans</b> dans toutes les banques, et doit restituer ses chéquiers.</li></ol>
<h4>3. La CIP, centrale des incidents</h4>
<p>La BCEAO tient la <b>Centrale des Incidents de Paiement (CIP)</b>, qui recense les incidents sur chèques, effets et cartes, et les interdictions bancaires dans toute l'UEMOA. Les banques la consultent avant de délivrer un chéquier et avant d'accorder un crédit.</p>
<h4>4. Lecture du chargé d'affaires</h4>
<p>Un incident isolé et vite régularisé peut s'expliquer (retard d'un encaissement). Des incidents répétés, ou une interdiction, signalent une trésorerie très tendue ou un dirigeant peu fiable. Dans les deux cas, on le note dans le dossier et on demande des explications.</p>
""",
("bases", "Les effets de commerce et la carte"): """
<h4>1. La lettre de change (ou traite)</h4>
<p>C'est un ordre écrit donné par un créancier, le <b>tireur</b> (le fournisseur), à son débiteur, le <b>tiré</b> (le client), de payer une somme à une date fixée, à lui-même ou à un tiers. Le client qui signe la traite l'<b>accepte</b> : il s'engage à payer à l'échéance. Exemple : un grossiste livre pour 6 millions de riz à un détaillant et tire une traite à 60 jours.</p>
<h4>2. Le billet à ordre</h4>
<p>Ici c'est le débiteur lui-même qui promet par écrit de payer une somme à une date donnée. Il est souvent utilisé pour matérialiser un crédit : le client souscrit un billet à ordre au profit de la banque.</p>
<h4>3. Pourquoi les effets intéressent la banque : l'escompte</h4>
<p>Le fournisseur qui détient une traite acceptée à 60 jours peut la remettre à sa banque avant l'échéance. La banque lui avance le montant, moins des intérêts et commissions : c'est l'<b>escompte</b>. À l'échéance, la banque se fait payer par le client du fournisseur. Si celui-ci ne paie pas, la banque se retourne contre son client. L'analyse porte donc aussi sur la qualité des débiteurs.</p>
<h4>4. La carte bancaire</h4>
<p>Carte de retrait, carte de paiement, carte de crédit : la différence tient à ce qu'elle permet et au moment du débit (immédiat ou différé). Dans l'UEMOA, le <b>GIM-UEMOA</b> (Groupement Interbancaire Monétique) permet d'utiliser une carte dans les distributeurs et terminaux de toutes les banques membres. Pour une entreprise, la carte sert aux dépenses de fonctionnement ; pour un commerçant, le <b>terminal de paiement</b> fait entrer des recettes sur le compte, utiles au suivi de son activité.</p>
""",
# ------------------------------------------------------------------ METIER
("metier", "Rôle et missions"): """
<h4>1. Une journée type</h4>
<p>Le matin : lecture des impayés et des dépassements de la veille, appels aux clients concernés. Ensuite : rendez-vous chez un client ou un prospect, visite d'un atelier, d'un dépôt, d'un chantier. L'après-midi : analyse des dossiers, rédaction des notes de crédit, réponses aux demandes (attestations, cautions, conditions). Avant de partir : mise à jour du suivi des dossiers et du pipeline.</p>
<h4>2. Les interlocuteurs internes</h4>
<ul><li><b>L'analyste ou la direction des risques</b> : donne un avis indépendant sur chaque crédit.</li>
<li><b>Le comité de crédit</b> : décide, selon les montants.</li>
<li><b>Le service juridique</b> : rédige les contrats et les actes de garantie.</li>
<li><b>Le back-office des engagements</b> : vérifie les conditions avant de débloquer les fonds.</li>
<li><b>Le recouvrement et le contentieux</b> : prennent le relais quand un dossier se dégrade.</li>
<li><b>La conformité</b> : contrôle la connaissance du client et la lutte contre le blanchiment.</li></ul>
<h4>3. Les objectifs et leur piège</h4>
<p>Le chargé d'affaires a des objectifs : nouveaux clients, encours de crédit, dépôts, commissions. Le piège est de « faire du volume » avec des crédits mal analysés. Un seul gros dossier qui tourne mal peut coûter plus que tout ce que le portefeuille rapporte en un an. Un bon chargé d'affaires est jugé sur la croissance <b>et</b> sur la qualité de ses risques.</p>
<h4>4. Exemple</h4>
<p>Koffi gère 60 PME à Abidjan. En un an, il ouvre 12 comptes et fait accorder 900 millions de crédits. Mais deux dossiers mal suivis passent en douteux pour 150 millions. Sa direction regarde ces deux dossiers autant que les 12 nouveaux clients.</p>
""",
("metier", "Connaître son client"): """
<h4>1. Les 5 C expliqués simplement</h4>
<ul><li><b>Character, la moralité</b> : le dirigeant tient-il ses engagements ? On interroge ses fournisseurs, on consulte la CIP et le Bureau d'information sur le crédit (BIC), qui recense les crédits et les retards de paiement déclarés par les établissements de l'UMOA.</li>
<li><b>Capacity, la capacité de remboursement</b> : l'entreprise dégage-t-elle assez de trésorerie chaque année pour payer les échéances ?</li>
<li><b>Capital, les fonds propres</b> : combien les associés ont-ils mis et laissé dans l'entreprise ?</li>
<li><b>Collateral, les garanties</b> : que peut-on récupérer si tout va mal ?</li>
<li><b>Conditions, l'environnement</b> : le secteur, la concurrence, la saison, la réglementation.</li></ul>
<h4>2. Le dossier administratif, pièce par pièce</h4>
<ul><li><b>Statuts et extrait RCCM</b> : qui est la société, qui la dirige, quel capital.</li>
<li><b>DFE</b> et <b>attestation de régularité de situation fiscale</b>, délivrée par le centre des impôts de rattachement : elle certifie que l'entreprise est en règle avec les impôts pour l'année précédente et vaut jusqu'au 31 décembre de l'année où elle est délivrée.</li>
<li><b>Attestation de la CNPS</b> (Caisse Nationale de Prévoyance Sociale) : elle montre que les cotisations sociales des salariés sont payées.</li>
<li><b>États financiers</b> des trois derniers exercices, avec la preuve de leur dépôt aux impôts.</li>
<li><b>Relevés bancaires</b> des 6 à 12 derniers mois, y compris dans les autres banques.</li></ul>
<h4>3. Ce que chaque pièce peut cacher</h4>
<p>Une attestation fiscale absente peut annoncer un redressement qui videra la trésorerie. Des cotisations CNPS impayées sont une dette prioritaire. Des relevés d'une autre banque peuvent révéler un découvert saturé que le client n'a pas mentionné.</p>
""",
("metier", "Rentabilité de la relation"): """
<h4>1. Ce que la banque gagne</h4>
<ul><li><b>La marge d'intérêt</b> : la différence entre le taux payé par le client et le coût de l'argent pour la banque. Sur 100 millions prêtés à 9 % avec une ressource qui coûte 4 %, la marge est d'environ 5 millions par an.</li>
<li><b>Les commissions</b> : tenue de compte, frais de dossier, cautions, transferts, monétique, opérations à l'international.</li>
<li><b>Les dépôts</b> : l'argent laissé sur les comptes est une ressource bon marché pour la banque.</li></ul>
<p>Le total de ces revenus s'appelle le <b>produit net bancaire (PNB)</b> du client.</p>
<h4>2. Ce que la banque dépense</h4>
<p>Le temps passé, les frais de l'agence et surtout le <b>coût du risque</b> : les provisions et les pertes quand le client ne rembourse pas. Un client qui rapporte 8 millions par an mais qui fait perdre 40 millions en cinq ans n'est pas rentable.</p>
<h4>3. Exemple chiffré</h4>
<p>La SARL Lagune Froid a 60 millions de crédit à 9,5 %, garde en moyenne 25 millions sur son compte, paie 1,8 million de commissions par an. Avec une ressource à 4 %, la marge sur le crédit fait environ 3,3 millions, les dépôts rapportent à la banque environ 1 million de plus (ce qu'elle n'a pas à emprunter ailleurs), soit un PNB d'environ 6,1 millions. C'est un bon client à garder et à équiper, à condition que le risque reste maîtrisé.</p>
""",
# ------------------------------------------------------------------ ETATS
("etats", "Le cadre comptable OHADA"): """
<h4>1. Qui fixe les règles</h4>
<p>L'<b>OHADA</b> (Organisation pour l'Harmonisation en Afrique du Droit des Affaires) regroupe 17 États, dont la Côte d'Ivoire. Ses textes, les <b>Actes uniformes</b>, s'appliquent directement dans chaque pays. La comptabilité relève de l'<b>Acte uniforme relatif au droit comptable et à l'information financière (AUDCIF)</b> du 26 janvier 2017, qui contient le <b>SYSCOHADA révisé</b>, appliqué aux comptes des entreprises depuis l'exercice 2018.</p>
<h4>2. Les deux systèmes</h4>
<ul><li>Le <b>système normal</b>, pour la plupart des entreprises : bilan, compte de résultat, tableau des flux de trésorerie et notes annexes.</li>
<li>Le <b>système minimal de trésorerie (SMT)</b>, pour les très petites entités : une comptabilité simplifiée fondée sur les encaissements et les décaissements. Pour un banquier, ces comptes donnent peu d'informations : il faudra reconstituer l'activité autrement.</li></ul>
<h4>3. Les principes qui comptent pour le banquier</h4>
<ul><li><b>Prudence</b> : on enregistre les pertes probables, pas les gains espérés.</li>
<li><b>Permanence des méthodes</b> : on ne change pas de méthode d'une année à l'autre pour embellir les chiffres.</li>
<li><b>Coût historique</b> : les biens sont inscrits à leur prix d'achat, pas à leur valeur actuelle.</li>
<li><b>Indépendance des exercices</b> : chaque année porte ses produits et ses charges.</li></ul>
<h4>4. Qui certifie</h4>
<p>Les comptes sont établis par l'entreprise ou son expert-comptable. Dans certaines sociétés (SA, et SARL au-delà de certains seuils), un <b>commissaire aux comptes</b> les certifie. Des comptes certifiés ne sont pas forcément sains, mais ils sont plus fiables qu'une liasse préparée la veille du rendez-vous.</p>
""",
("etats", "Le bilan SYSCOHADA"): """
<h4>1. Le bilan, une photo à une date</h4>
<p>Le bilan montre, au jour de la clôture (souvent le 31 décembre), ce que l'entreprise possède (l'<b>actif</b>) et comment c'est financé (le <b>passif</b>). Les deux totaux sont toujours égaux.</p>
<h4>2. L'actif, de haut en bas</h4>
<ul><li><b>Actif immobilisé</b> : ce qui sert durablement (terrains, bâtiments, machines, véhicules, logiciels, titres de participation).</li>
<li><b>Actif circulant</b> : ce qui tourne avec l'activité (stocks, créances sur les clients, autres créances comme la TVA à récupérer).</li>
<li><b>Trésorerie-actif</b> : caisse et comptes bancaires créditeurs.</li></ul>
<h4>3. Le passif, de haut en bas</h4>
<ul><li><b>Capitaux propres</b> : capital apporté par les associés, réserves (bénéfices gardés), report à nouveau, résultat de l'année.</li>
<li><b>Dettes financières</b> : emprunts à moyen et long terme, crédit-bail retraité.</li>
<li><b>Passif circulant</b> : fournisseurs, dettes fiscales et sociales, autres dettes.</li>
<li><b>Trésorerie-passif</b> : découverts, crédits de trésorerie, escomptes en cours.</li></ul>
<p>Les capitaux propres et les dettes financières forment les <b>ressources stables</b>.</p>
<h4>4. Exemple de lecture</h4>
<p>Total bilan 400 M : immobilisations 150 M, stocks 110 M, clients 120 M, trésorerie 20 M. Au passif : capitaux propres 90 M, emprunts 70 M, fournisseurs 160 M, découverts 80 M. Première lecture : les fonds propres sont faibles (22 % du total) et l'entreprise vit beaucoup de ses fournisseurs et de ses découverts. À creuser.</p>
""",
("etats", "Le compte de résultat et les SIG"): """
<h4>1. Le compte de résultat, un film de l'année</h4>
<p>Il récapitule les <b>produits</b> (ventes, autres revenus) et les <b>charges</b> (achats, transports, loyers, salaires, impôts, intérêts, amortissements) de l'exercice. La différence est le <b>résultat net</b> : bénéfice ou perte.</p>
<h4>2. Les soldes intermédiaires de gestion (SIG), du haut vers le bas</h4>
<ol><li><b>Marge commerciale</b> = ventes de marchandises − achats de marchandises (corrigés de la variation de stock).</li>
<li><b>Valeur ajoutée</b> = ce que l'entreprise crée elle-même, après les achats et services extérieurs.</li>
<li><b>Excédent brut d'exploitation (EBE)</b> = valeur ajoutée − impôts et taxes − charges de personnel. C'est la richesse que dégage le métier, avant les amortissements, les intérêts et l'impôt sur le résultat. C'est le solde préféré du banquier.</li>
<li><b>Résultat d'exploitation</b> = EBE − dotations aux amortissements et provisions + reprises.</li>
<li><b>Résultat financier</b> : produits financiers − charges financières (les intérêts).</li>
<li><b>Résultat des activités ordinaires (RAO)</b> = résultat d'exploitation + résultat financier.</li>
<li><b>Résultat hors activités ordinaires (HAO)</b> : opérations exceptionnelles, comme la vente d'un véhicule.</li>
<li><b>Résultat net</b> = RAO + résultat HAO − impôt sur le résultat.</li></ol>
<h4>3. Pourquoi cet ordre compte</h4>
<p>Une entreprise peut afficher un bénéfice grâce à une vente exceptionnelle (HAO) alors que son métier perd de l'argent. Le banquier regarde donc l'EBE et le résultat d'exploitation, puis vérifie d'où vient le résultat net.</p>
""",
("etats", "CAF et tableau des flux de trésorerie"): """
<h4>1. La CAF, l'argent que le métier laisse dans l'entreprise</h4>
<p>La <b>capacité d'autofinancement (CAF)</b> mesure la trésorerie potentielle dégagée par l'activité sur l'année. Méthode simple à partir du résultat net : <b>CAF = résultat net + dotations aux amortissements et provisions − reprises − plus-values de cession + valeur comptable des biens cédés</b>. Les amortissements sont ajoutés parce qu'ils sont une charge qui ne fait sortir aucun argent.</p>
<p>Exemple : résultat net 12 M, amortissements 9 M, plus-value sur vente d'un camion 2 M : CAF = 12 + 9 − 2 = 19 M.</p>
<h4>2. La CAF sert à rembourser</h4>
<p>C'est avec la CAF que l'entreprise paie le capital de ses emprunts, investit et distribue des dividendes. Si les échéances en capital dépassent la CAF, l'entreprise rembourse avec de nouvelles dettes ou en puisant dans sa trésorerie : un signal d'alerte.</p>
<h4>3. Le tableau des flux de trésorerie (TFT)</h4>
<p>Le SYSCOHADA révisé l'impose dans le système normal. Il explique comment la trésorerie a varié dans l'année, en trois blocs :</p>
<ul><li><b>Flux des activités opérationnelles</b> : la CAF corrigée de la variation du besoin en fonds de roulement (stocks, clients, fournisseurs).</li>
<li><b>Flux des activités d'investissement</b> : achats et ventes d'immobilisations.</li>
<li><b>Flux des activités de financement</b> : apports, emprunts reçus, remboursements, dividendes.</li></ul>
<h4>4. Lecture du chargé d'affaires</h4>
<p>Une entreprise qui a une belle CAF mais des flux opérationnels négatifs immobilise sa trésorerie dans les stocks ou les créances clients : son problème n'est pas la rentabilité, c'est le besoin en fonds de roulement.</p>
""",
}

FICHES = {
 "RCCM": """<p><b>Registre du Commerce et du Crédit Mobilier.</b> Registre public prévu par l'Acte uniforme OHADA relatif au droit commercial général, tenu par le greffe du tribunal de commerce (à Abidjan, le Tribunal de commerce d'Abidjan).</p>
<p><b>Ce qu'il contient</b> : l'immatriculation des commerçants et des sociétés (identité, forme, capital, siège, dirigeants), leurs modifications, et l'inscription des sûretés mobilières (gages, nantissements, privilèges).</p>
<p><b>Dans un dossier de crédit</b> : l'extrait prouve que la société existe et qui peut l'engager. La consultation du registre montre aussi les sûretés déjà inscrites sur ses biens au profit d'autres créanciers.</p>
<p><b>À vérifier</b> : extrait récent, dirigeants identiques à ceux qui signent, siège identique à celui visité, activité conforme à la demande, sûretés déjà inscrites.</p>
<p><b>Coût à la création</b> (liste du CEPICI pour une SARL) : 10 000 FCFA pour l'immatriculation.</p>""",
 "DFE": """<p><b>Déclaration Fiscale d'Existence.</b> Document délivré par la Direction Générale des Impôts (DGI) qui enregistre l'entreprise auprès de l'administration fiscale.</p>
<p><b>Ce qu'elle indique</b> : l'identification fiscale de l'entreprise (numéro de compte contribuable) et son régime d'imposition.</p>
<p><b>Dans un dossier de crédit</b> : elle confirme que l'entreprise est connue des impôts. Elle ne dit pas que l'entreprise paie ses impôts : pour cela, on demande l'attestation de régularité de situation fiscale.</p>
<p><b>À vérifier</b> : même dénomination et même adresse que sur le RCCM ; régime d'imposition cohérent avec la taille annoncée.</p>""",
 "IDU": """<p><b>Identifiant Unique.</b> Numéro attribué à la création de l'entreprise au guichet unique du CEPICI. Il remplace le numéro du registre de commerce, le compte contribuable, l'immatriculation à la CNPS et le code importateur/exportateur.</p>
<p><b>Dans un dossier</b> : il permet de rapprocher facilement les pièces fiscales, sociales et commerciales d'une même entreprise.</p>""",
 "CEPICI": """<p><b>Centre de Promotion des Investissements en Côte d'Ivoire.</b> Il abrite le guichet unique de création d'entreprise, où sont réunies les formalités du greffe, des impôts et de la CNPS.</p>
<p><b>Pour le chargé d'affaires</b> : un client qui vient de créer sa société présente les documents obtenus au CEPICI (RCCM, identifiant unique, immatriculation CNPS).</p>""",
 "CNPS": """<p><b>Caisse Nationale de Prévoyance Sociale.</b> Organisme qui gère la sécurité sociale des travailleurs salariés du secteur privé en Côte d'Ivoire (retraite, prestations familiales, accidents du travail).</p>
<p><b>Dans un dossier de crédit</b> : l'attestation de la CNPS montre que les cotisations sont payées. Des cotisations impayées sont une dette qui passe avant la banque et peut entraîner des pénalités.</p>""",
 "Attestation de régularité fiscale": """<p><b>Attestation de régularité de situation fiscale</b>, délivrée par le service des impôts de rattachement (DGI). Elle certifie que l'entreprise est en règle pour l'année précédant la demande et vaut jusqu'au 31 décembre de l'année de délivrance.</p>
<p><b>Usage</b> : appels d'offres, paiements publics, agréments, et dossiers de crédit. Un client qui ne peut pas la fournir a probablement des impôts en retard.</p>""",
 "CIP": """<p><b>Centrale des Incidents de Paiement</b> de la BCEAO. Elle recense les incidents de paiement (chèques, effets, cartes) et les interdictions bancaires dans l'UEMOA.</p>
<p><b>Usage</b> : à consulter avant de délivrer un chéquier ou d'accorder un crédit.</p>""",
 "BIC": """<p><b>Bureau d'Information sur le Crédit</b> de l'UMOA. Il collecte auprès des banques et des établissements financiers les informations sur les crédits accordés et la façon dont ils sont remboursés.</p>
<p><b>Usage</b> : connaître les autres dettes d'un client et ses retards éventuels, avec son accord, avant de décider.</p>""",
}


def apply(M, GLOSS):
    from credere_deep2 import DEEP2
    from credere_deep3 import DEEP3
    from credere_deep4 import DEEP4
    DEEP.update(DEEP2); DEEP.update(DEEP3); DEEP.update(DEEP4)
    """Ajoute le champ d (approfondissement) aux leçons concernées et renvoie le nombre de leçons enrichies."""
    n = 0
    for m in M:
        for l in m["lessons"]:
            k = (m["id"], l["t"])
            if k in DEEP:
                l["d"] = DEEP[k].strip(); n += 1
    have = {g[0].lower() for g in GLOSS}
    for t, mid, d in [("RCCM", "bases", "Registre du Commerce et du Crédit Mobilier : registre OHADA tenu par le greffe du tribunal de commerce."),
                      ("DFE", "bases", "Déclaration Fiscale d'Existence : document de la DGI qui enregistre l'entreprise auprès des impôts."),
                      ("IDU", "bases", "Identifiant unique attribué au CEPICI à la création de l'entreprise."),
                      ("CEPICI", "bases", "Centre de Promotion des Investissements en Côte d'Ivoire, guichet unique de création d'entreprise."),
                      ("CNPS", "metier", "Caisse Nationale de Prévoyance Sociale, sécurité sociale des salariés du privé."),
                      ("Attestation de régularité fiscale", "metier", "Document de la DGI certifiant que l'entreprise est en règle avec les impôts."),
                      ("CIP", "bases", "Centrale des Incidents de Paiement de la BCEAO.")]:
        if t.lower() not in have:
            GLOSS.append([t, d, mid])
    return n
