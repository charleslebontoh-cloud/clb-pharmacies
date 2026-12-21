# -*- coding: utf-8 -*-
"""CREDERE 1.5.1 : approfondissements, bloc 2 (types de crédit, analyse, dépouillement, prospection, diagnostic).
Exemples chiffrés fictifs. Taux d'usure UMOA : 14 % pour les banques depuis le 1er juin 2026 (vérifié)."""

DEEP2 = {
# ------------------------------------------------------------------ TYPES
("types", "Les crédits de trésorerie"): """
<h4>1. Pourquoi une entreprise manque de trésorerie alors qu'elle gagne de l'argent</h4>
<p>Une entreprise paie souvent avant d'encaisser : elle achète la marchandise, paie les salaires, puis attend que ses clients la paient. Ce décalage crée un <b>besoin de trésorerie</b>, même quand l'activité est rentable. Les crédits de trésorerie financent ce décalage, sur des durées courtes (moins de deux ans, souvent moins d'un an).</p>
<h4>2. Les produits, du plus souple au plus encadré</h4>
<ul><li><b>Facilité de caisse</b> : quelques jours de débit autorisé, pour passer une échéance (paie de fin de mois).</li>
<li><b>Découvert</b> : débit autorisé sur plusieurs semaines ou mois, avec un plafond, renouvelé chaque année après revue.</li>
<li><b>Crédit de campagne</b> : finance un stock saisonnier (cacao, anacarde, coton, fournitures scolaires) et se rembourse avec la vente de ce stock.</li>
<li><b>Crédit relais</b> : avance une somme attendue à une date connue (vente d'un bien, subvention, paiement d'un marché).</li>
<li><b>Ligne de crédit à court terme</b> : enveloppe annuelle utilisable par tirages successifs.</li></ul>
<h4>3. Comment dimensionner</h4>
<p>On part du cycle : combien de jours de stock, combien de jours de crédit aux clients, combien de jours accordés par les fournisseurs. Exemple : chiffre d'affaires 360 M par an, soit 1 M par jour ; 30 jours de stock, 45 jours clients, 25 jours fournisseurs : le besoin tourne autour de 30 + 45 − 25 = 50 jours, soit environ 50 M (en simplifiant, sur la base des ventes). La banque n'en finance qu'une partie : le reste doit venir des fonds propres.</p>
<h4>4. Les pièges</h4>
<ul><li>Un découvert qui ne redevient jamais créditeur finance en réalité un besoin permanent : il faut le consolider en crédit à moyen terme ou renforcer les fonds propres.</li>
<li>Un crédit de campagne utilisé pour acheter un véhicule ne se remboursera pas avec la récolte.</li>
<li>Le coût complet (intérêts, commissions, frais) ne doit pas dépasser le taux d'usure, fixé à 14 % pour les banques de l'UMOA depuis le 1er juin 2026.</li></ul>
""",
("types", "Les financements d'investissement"): """
<h4>1. Le principe : la durée suit la vie du bien</h4>
<p>Un bien qui sert cinq ans se finance sur cinq ans au plus. Le <b>crédit à moyen terme</b> (en général 2 à 7 ans) finance des machines, des véhicules, des aménagements ; le <b>crédit à long terme</b> (au-delà de 7 ans) finance des bâtiments ou de gros équipements.</p>
<h4>2. Les éléments du contrat, un par un</h4>
<ul><li><b>Le montant</b> : le prix du bien moins l'<b>apport personnel</b> du client (souvent 20 à 30 %).</li>
<li><b>La durée</b> et le <b>différé</b> : un délai pendant lequel le client ne paie que les intérêts (différé partiel) ou rien (différé total), le temps que l'investissement produise.</li>
<li><b>Le mode de remboursement</b> : échéances constantes (même montant chaque mois) ou amortissement constant du capital (échéances qui baissent).</li>
<li><b>Le taux</b>, fixe ou variable, et le <b>TEG</b>, qui ajoute les frais.</li>
<li><b>Les garanties</b> : souvent un nantissement du matériel ou une hypothèque.</li></ul>
<h4>3. Le crédit-bail</h4>
<p>La banque ou une société de crédit-bail achète le bien et le loue au client, qui peut l'acheter à la fin pour une valeur faible. Avantage : pas besoin de garantie supplémentaire, le bien appartient au bailleur tant que les loyers ne sont pas tous payés. Limite : réservé aux biens qui se revendent (véhicules, engins, matériel standard).</p>
<h4>4. Exemple chiffré</h4>
<p>Une imprimerie achète une presse à 50 M, apporte 10 M, emprunte 40 M sur 5 ans à 9 % en échéances mensuelles constantes. L'échéance est d'environ 830 000 FCFA par mois (calculateur de l'appli). Il faut que la CAF annuelle couvre largement 10 M de remboursements par an, intérêts compris.</p>
<h4>5. Le piège</h4>
<p>Financer un investissement par du découvert : l'entreprise se retrouve avec une échéance de long terme cachée dans une ligne court terme, que la banque peut réduire à tout moment.</p>
""",
("types", "La mobilisation de créances"): """
<h4>1. L'idée : transformer une facture en argent tout de suite</h4>
<p>Quand une entreprise vend à crédit, elle détient une <b>créance</b> sur son client. Mobiliser cette créance, c'est obtenir de la banque une avance en attendant que le client paie.</p>
<h4>2. Les techniques</h4>
<ul><li><b>L'escompte d'effets</b> : la banque achète une traite acceptée avant son échéance et retient des intérêts (les agios) jusqu'à l'échéance. Si le client ne paie pas, la banque se retourne contre son client.</li>
<li><b>L'avance sur facture ou sur créances</b> : la banque avance un pourcentage (par exemple 70 à 80 %) des factures présentées, souvent contre une cession ou un nantissement de ces créances.</li>
<li><b>L'avance sur marché public</b> : la banque finance l'exécution d'un marché de l'État, et le paiement du marché est domicilié chez elle. Le nantissement du marché sécurise le remboursement.</li>
<li><b>L'affacturage</b> : une société spécialisée rachète les factures, se charge de les encaisser et peut garantir contre l'impayé.</li></ul>
<h4>3. Ce qu'on analyse vraiment</h4>
<p>Dans ces crédits, le remboursement vient du <b>client de ton client</b>. On regarde donc la solidité des débiteurs, leur habitude de paiement, la réalité des factures (bons de livraison signés) et le risque de litige sur la marchandise.</p>
<h4>4. Exemple</h4>
<p>Une société de nettoyage facture 30 M par mois à trois grandes entreprises qui paient à 60 jours. La banque lui accorde une avance de 75 % sur les factures acceptées par ces clients, avec domiciliation de leurs paiements : jusqu'à 45 M d'encours, remboursés automatiquement quand les clients paient.</p>
<h4>5. Les pièges</h4>
<p>Des factures fictives ou présentées deux fois, des clients liés au dirigeant, un seul débiteur qui représente presque tout l'encours.</p>
""",
("types", "Les engagements par signature"): """
<h4>1. Prêter sa signature au lieu de son argent</h4>
<p>Dans un engagement par signature, la banque ne décaisse rien au départ. Elle promet de payer à la place de son client si celui-ci ne respecte pas une obligation. Ce n'est pas sans risque : si la banque doit payer, elle se retrouve avec une créance sur son client, souvent au plus mauvais moment.</p>
<h4>2. Les cautions de marché, dans l'ordre du marché</h4>
<ol><li><b>Caution de soumission</b> : accompagne l'offre ; elle garantit que l'entreprise signera si elle gagne.</li>
<li><b>Caution de restitution d'avance de démarrage</b> : le maître d'ouvrage verse une avance ; la caution garantit son remboursement si les travaux ne se font pas.</li>
<li><b>Caution de bonne exécution</b> : garantit que les travaux seront menés conformément au contrat.</li>
<li><b>Caution de retenue de garantie</b> : permet de toucher tout de suite la part retenue sur chaque paiement (par exemple 5 %) jusqu'à la réception définitive.</li></ol>
<h4>3. Les autres engagements</h4>
<ul><li><b>Cautions administratives</b> : douane (crédit d'enlèvement, admission temporaire), impôts.</li>
<li><b>Crédit documentaire</b> : à l'import, la banque de l'acheteur s'engage à payer le vendeur étranger s'il présente des documents conformes (facture, connaissement, certificat d'origine). Les règles suivent les usances internationales de la Chambre de commerce internationale.</li>
<li><b>Garantie à première demande</b> : payable sur simple demande du bénéficiaire, sans discussion.</li></ul>
<h4>4. Comment le chargé d'affaires les analyse</h4>
<p>Comme un crédit : capacité de l'entreprise à exécuter le marché (moyens, expérience, trésorerie), garanties, plafond global. Il tient un tableau des cautions émises avec leurs dates de fin, pour demander leur mainlevée et libérer les lignes.</p>
""",
# ------------------------------------------------------------------ ANALYSE
("analyse", "L'équilibre financier : FR, BFR, TN"): """
<h4>1. Trois chiffres, une seule égalité</h4>
<ul><li><b>Fonds de roulement (FR)</b> = ressources stables (capitaux propres + dettes financières) − actif immobilisé. C'est la part des ressources longues qui reste disponible pour financer le cycle d'exploitation.</li>
<li><b>Besoin en fonds de roulement (BFR)</b> = (stocks + créances clients + autres créances d'exploitation) − (dettes fournisseurs + dettes fiscales et sociales + autres dettes d'exploitation). C'est l'argent immobilisé par le fonctionnement courant.</li>
<li><b>Trésorerie nette (TN)</b> = trésorerie-actif − trésorerie-passif.</li></ul>
<p>Toujours : <b>TN = FR − BFR</b>.</p>
<h4>2. Exemple pas à pas</h4>
<p>Capitaux propres 120 M, emprunts 80 M, immobilisations 150 M : FR = 200 − 150 = 50 M. Stocks 70 M, clients 90 M, fournisseurs 60 M, dettes fiscales et sociales 20 M : BFR = 160 − 80 = 80 M. TN = 50 − 80 = −30 M. L'entreprise finance 30 M de son cycle par des découverts.</p>
<h4>3. Comment lire</h4>
<ul><li>FR positif et supérieur au BFR : situation confortable.</li>
<li>FR positif mais inférieur au BFR : situation courante, financée par du court terme ; à surveiller si l'écart grandit.</li>
<li>FR négatif : les immobilisations sont en partie financées par du court terme. Danger : la banque peut réduire les découverts à tout moment.</li></ul>
<h4>4. Exprimer en jours de chiffre d'affaires</h4>
<p>BFR de 80 M pour 480 M de CA : 80 ÷ 480 × 360 = 60 jours de CA. Si le CA augmente de 25 %, le BFR suit à peu près, soit 20 M de plus à financer. C'est pourquoi une entreprise en forte croissance manque souvent de trésorerie.</p>
<h4>5. Le simulateur</h4>
<p>Le simulateur de cette leçon te permet de bouger chaque poste et de voir la trésorerie changer.</p>
""",
("analyse", "Ratios de structure et de liquidité"): """
<h4>1. À quoi sert un ratio</h4>
<p>Un ratio rapporte deux chiffres pour les rendre comparables d'une année à l'autre et d'une entreprise à l'autre. Seul, il ne dit rien : on le compare à l'historique, au secteur et à la politique de la banque.</p>
<h4>2. Les ratios de structure</h4>
<ul><li><b>Autonomie financière</b> = capitaux propres ÷ total bilan. Mesure la part de l'entreprise financée par ses associés. En dessous de 20 %, l'entreprise est fragile.</li>
<li><b>Endettement (ou gearing)</b> = dettes financières ÷ capitaux propres. À 1, l'entreprise doit aux banques autant que ce que les associés ont apporté. Au-delà de 2, la marge de sécurité devient faible.</li>
<li><b>Capacité de remboursement</b> = dettes financières ÷ CAF. En années : combien de temps il faudrait pour rembourser toutes les dettes avec la CAF. Au-delà de 4 à 5 ans, le comité s'interroge.</li></ul>
<h4>3. Les ratios de liquidité</h4>
<ul><li><b>Liquidité générale</b> = actif circulant ÷ dettes à court terme. Supérieur à 1 : les actifs courts couvrent les dettes courtes.</li>
<li><b>Liquidité réduite</b> = (actif circulant − stocks) ÷ dettes à court terme. Exclut les stocks, plus longs à transformer en argent.</li>
<li><b>Liquidité immédiate</b> = trésorerie-actif ÷ dettes à court terme.</li></ul>
<h4>4. Exemple</h4>
<p>Capitaux propres 90 M, total bilan 400 M : autonomie de 22,5 %. Dettes financières 150 M : endettement de 1,7. CAF 30 M : capacité de remboursement de 5 ans. Lecture : structure tendue, un nouveau crédit doit s'accompagner d'un apport ou d'une mise en réserve des bénéfices.</p>
<h4>5. Le retraitement avant le ratio</h4>
<p>Les comptes courants d'associés bloqués par écrit peuvent être ajoutés aux capitaux propres ; le crédit-bail peut être ajouté aux dettes financières. Toujours dire dans la note quels retraitements tu as faits.</p>
""",
("analyse", "Ratios d'activité"): """
<h4>1. Les délais, en jours</h4>
<ul><li><b>Délai clients</b> = créances clients TTC ÷ chiffre d'affaires TTC × 360. Combien de jours les clients mettent à payer.</li>
<li><b>Délai fournisseurs</b> = dettes fournisseurs TTC ÷ achats TTC × 360. Combien de jours l'entreprise met à payer.</li>
<li><b>Rotation des stocks</b> = stock moyen ÷ coût des achats (ou des ventes) × 360. Combien de jours le stock reste avant d'être vendu.</li></ul>
<p>Utilise des montants TTC des deux côtés, ou HT des deux côtés : sinon, la TVA (18 % au taux normal en Côte d'Ivoire) fausse le résultat.</p>
<h4>2. Exemple</h4>
<p>CA TTC annuel 590 M, créances clients 98 M : 98 ÷ 590 × 360 ≈ 60 jours. Achats TTC 413 M, fournisseurs 46 M : ≈ 40 jours. L'entreprise paie ses fournisseurs 20 jours avant d'être payée par ses clients : il faut financer cet écart.</p>
<h4>3. Ce que l'évolution raconte</h4>
<ul><li>Délai clients qui s'allonge : clients en difficulté, litiges, ou vente forcée à crédit pour gonfler le CA.</li>
<li>Délai fournisseurs qui s'allonge fortement : peut-être une entreprise qui ne paie plus ses fournisseurs faute de trésorerie.</li>
<li>Stock qui gonfle : marchandises qui ne se vendent plus, ou stock surévalué dans les comptes.</li></ul>
<h4>4. Le bon réflexe</h4>
<p>Compare avec le secteur : 90 jours de stock pour une quincaillerie peut être normal, pas pour un vendeur de produits frais. Et vérifie sur place : un stock annoncé à 120 jours doit se voir au magasin.</p>
""",
("analyse", "Rentabilité et capacité de remboursement"): """
<h4>1. Les ratios de rentabilité</h4>
<ul><li><b>Taux de marge brute d'exploitation</b> = EBE ÷ chiffre d'affaires. Combien le métier dégage sur chaque franc vendu.</li>
<li><b>Rentabilité économique</b> = résultat d'exploitation ÷ capitaux investis (immobilisations + BFR).</li>
<li><b>Rentabilité financière</b> = résultat net ÷ capitaux propres. Ce que gagnent les associés sur leur mise.</li></ul>
<h4>2. Les indicateurs du banquier</h4>
<ul><li><b>Couverture des échéances (DSCR)</b> = flux disponible pour la dette ÷ service annuel de la dette (capital + intérêts). Le flux disponible se calcule souvent à partir de l'EBE, moins l'impôt et les investissements courants. Un DSCR de 1,3 signifie qu'après avoir payé ses échéances, il reste 30 % de marge.</li>
<li><b>Frais financiers ÷ EBE</b> : la part de la richesse du métier absorbée par les intérêts. Au-delà d'un tiers, l'entreprise travaille surtout pour ses prêteurs.</li></ul>
<h4>3. Exemple complet</h4>
<p>EBE 60 M, impôt 8 M, investissements courants 7 M : flux disponible 45 M. Échéances existantes 18 M par an ; nouveau crédit demandé 15 M par an. DSCR après projet = 45 ÷ 33 ≈ 1,36. C'est acceptable, à condition que l'EBE ne baisse pas de plus de 25 %.</p>
<h4>4. Le test de stress</h4>
<p>Refais le calcul avec un EBE réduit de 15 à 20 % (baisse des ventes, hausse des coûts). Si le DSCR passe sous 1, l'entreprise ne pourrait plus payer en cas de mauvaise année : il faut allonger la durée, réduire le montant ou renforcer l'apport.</p>
""",
# ------------------------------------------------------------------ DEPOUIL
("depouil", "Les contrôles de cohérence"): """
<h4>1. Avant d'analyser, vérifier que la liasse tient debout</h4>
<ol><li><b>Le bilan est équilibré</b> : total actif = total passif.</li>
<li><b>Le résultat est le même</b> au bilan et au compte de résultat.</li>
<li><b>Les capitaux propres s'enchaînent</b> : capitaux propres N = capitaux propres N−1 + résultat N−1 mis en réserve − dividendes + augmentations de capital. Un écart inexpliqué cache une erreur ou un arrangement.</li>
<li><b>Les années se suivent</b> : le bilan d'ouverture de N doit reprendre le bilan de clôture de N−1.</li>
<li><b>Les comptes portent la preuve de leur dépôt aux impôts</b> : une liasse sans accusé de dépôt peut être une version « pour la banque ».</li></ol>
<h4>2. Rapprocher avec l'extérieur</h4>
<ul><li><b>Chiffre d'affaires et relevés bancaires</b> : les encaissements de l'année, dans toutes les banques, doivent être cohérents avec le CA TTC.</li>
<li><b>Chiffre d'affaires et TVA déclarée</b> quand l'entreprise y est assujettie.</li>
<li><b>Salaires et déclarations CNPS</b>.</li>
<li><b>Emprunts au bilan et relevés d'autres banques</b>, consultation du BIC.</li></ul>
<h4>3. Exemple</h4>
<p>Une liasse déclare 840 M de CA. Les relevés des trois banques montrent 520 M d'encaissements. Le dirigeant explique que 200 M sont payés en espèces. Même dans ce cas, il manque 120 M : il faut comprendre (compensation avec des fournisseurs ? ventes fictives ?) avant de retenir ce CA.</p>
<h4>4. La règle</h4>
<p>Un chiffre que tu ne peux pas justifier par deux sources indépendantes se retient avec prudence et se signale comme tel dans la note.</p>
""",
("depouil", "Les retraitements de l'analyste"): """
<h4>1. Pourquoi retraiter</h4>
<p>Les comptes suivent des règles comptables et fiscales. Le banquier, lui, veut une image économique : ce que l'entreprise vaut et doit vraiment. Il corrige donc certains postes avant de calculer ses ratios.</p>
<h4>2. Les retraitements courants</h4>
<ul><li><b>Comptes courants d'associés</b> : l'argent prêté par les associés à la société. S'ils s'engagent par écrit à ne pas le retirer pendant la durée du crédit (blocage), on peut les ajouter aux fonds propres.</li>
<li><b>Crédit-bail</b> : on peut ajouter le bien loué aux immobilisations et les loyers restant dus aux dettes financières, pour comparer avec une entreprise qui a emprunté.</li>
<li><b>Effets escomptés non échus</b> : on les remet dans les créances clients et dans les dettes à court terme, car la banque peut encore se retourner contre l'entreprise.</li>
<li><b>Créances douteuses</b> : on retire les créances anciennes ou litigieuses qui ne seront pas payées.</li>
<li><b>Stocks morts</b> : on déduit les marchandises invendables ou périmées vues à la visite.</li>
<li><b>Non-valeurs</b> : frais immobilisés sans valeur de revente, à retirer des actifs et des fonds propres.</li></ul>
<h4>3. Exemple</h4>
<p>Capitaux propres 60 M, comptes courants d'associés bloqués 25 M, créances douteuses non provisionnées 12 M, stock périmé 8 M. Fonds propres retraités = 60 + 25 − 12 − 8 = 65 M. L'autonomie financière se recalcule sur cette base.</p>
<h4>4. La transparence</h4>
<p>Dans la note, présente toujours les chiffres publiés et les chiffres retraités, avec la liste des corrections. Le comité doit pouvoir refaire ton calcul.</p>
""",
("depouil", "Les pièges classiques"): """
<h4>1. Les arrangements qui embellissent une liasse</h4>
<ul><li><b>Stock surévalué</b> en fin d'année : il gonfle le résultat (moins de coût des ventes) et l'actif. Signal : stock qui augmente plus vite que le CA, rotation qui s'allonge.</li>
<li><b>Créances anciennes jamais provisionnées</b> : le résultat paraît bon, mais l'argent ne rentrera pas.</li>
<li><b>Amortissements oubliés ou réduits</b> : le résultat monte sans que l'entreprise gagne plus.</li>
<li><b>Produits HAO</b> (vente d'un véhicule, subvention) présentés comme de l'activité.</li>
<li><b>Dettes cachées</b> : emprunts auprès de proches, découverts dans d'autres banques, arriérés fiscaux et sociaux non comptabilisés.</li></ul>
<h4>2. Les liasses multiples</h4>
<p>Certaines entreprises préparent une version pour les impôts (résultat faible) et une version pour la banque (résultat fort). Le banquier ne retient que la liasse déposée aux impôts, avec la preuve du dépôt. Une autre version est un motif sérieux de méfiance.</p>
<h4>3. Les signaux de détresse</h4>
<ul><li>Fournisseurs payés de plus en plus tard.</li>
<li>Dettes fiscales et sociales qui s'accumulent.</li>
<li>Découverts permanents qui grossissent chaque année.</li>
<li>CAF positive mais trésorerie qui fond.</li></ul>
<h4>4. Exemple</h4>
<p>Un distributeur affiche un bénéfice de 25 M. Mais son stock passe de 80 à 150 M pour un CA stable, ses dettes fournisseurs doublent et l'impôt de l'an dernier est encore dû. Le bénéfice tient en grande partie à un stock surévalué : à la visite, une partie des marchandises est périmée. Le dossier se présente avec un résultat retraité proche de zéro.</p>
""",
}
