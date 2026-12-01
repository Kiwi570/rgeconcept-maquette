# Journal des versions

## v2 · 1er décembre 2026

Suite de l'audit de la v1 (expérience, organisation, design) : les quatre chantiers de priorité 1 et tous les défauts relevés.

**Ouverture de l'accueil : on lance un essai**
- La jauge devient un bouton : la maintenir (souris, doigt, Espace ou Entrée) fait monter la pression à 28 "H2O, accélère et éclaire les filets d'air, calcule le débit (jusqu'à 67,1 CFM, selon la racine de la pression) et trace sa courbe dans une petite fiche d'essai. Relâchée, la pression retombe. Un clic bref lance un essai court ; au téléphone, une vibration au départ et à la consigne.
- L'intro fait une démonstration (la pression monte puis retombe), puis un anneau orange invite à maintenir la jauge.

**Trois schémas dans un même « plan technique sur graphite »**
- Coupe de culasse redessinée : bloc en coupe hachuré, conduit, soupape en métal cerclée d'orange, siège, plaque et cylindre adaptateur, prise de pression, quatre filets d'air, cote orange qui suit la levée. Repères numérotés en HTML (lisibles à toute taille) ; au téléphone, une légende numérotée sous le schéma. La scène épinglée passe de 1,9 à 1,35 écran.
- Vue éclatée : passée sur graphite, volumes en dégradé, filet d'air dans chaque pièce, noms des pièces raccourcis et sur deux lignes au besoin (plus aucun nom tronqué), épinglage raccourci.
- Synoptique de SmartFlow redessiné à la verticale : culasse, adaptateur, plateforme, débitmètre et élément primaire, raccord, aspirateur, capteurs vers le FCU, USB vers le PC, étiquettes en HTML. Lisible au téléphone.
- Motifs communs (grille, hachures) dans `source/gabarits/plan.mjs`.

**Photos du client harmonisées**
- Même étalonnage pour les 24 photos d'atelier et de produit (`outils/etalonner.mjs`, originaux gardés dans `_suivi/images-brutes/`), cadre fin et légende en mono.

**Accueil resserré (12,5 → environ 10 écrans sur ordinateur) et titres courts**
- Répétabilité et ateliers réunis dans une section « Preuves » : le 0,5 % en très grand, la bande des cinquante mesures sur la plaque étalon, puis les sept ateliers en carrousel (citations ou configuration) avec un lien vers les réalisations.
- Les tarifs répétés laissent la place à un mini-composeur : un banc, les options les plus demandées, le total qui compte, « Composer en détail » (Tarifs préréglé) et « Demander ce devis » (demande préremplie).
- Titres de 3 à 6 mots sur tout le site, un mot en orange ; un second niveau en casse normale (chapeaux sous les titres, titres de cartes et de fiches en casse normale).
- Légendes, surtitres et petites mentions à 13 px.

**Défauts corrigés**
- Écran du logiciel : la classe `.ecran` (déjà prise par le socle) devient `.ecran-logiciel` ; plus de bande vide ni de texte qui arrive tard.
- SmartFlow : options en grille avec une carte vedette (plus de trou) et en carrousel au téléphone.
- SmartCams : titre et prix sur la même ligne, texte et boutons sous le bandeau (au téléphone, boutons sous le titre).
- Réalisations : noms de la carte tournés vers l'intérieur, Trets en légende sous la carte ; galerie en bandeau de vignettes égales qui défile ; titres des fiches en casse normale.
- Tarifs : seules les options de la base choisie restent visibles (groupes vides masqués, renumérotés) ; le compteur de cylindres fait partie de sa carte et n'apparaît qu'avec l'option ; en-tête et barre du téléphone proposent « Demander ce devis » ; le bouton du haut mène à la liste des prix.
- Barre du téléphone : « Appeler » porte les horaires (10 h à 12 h).
- Pied de page du téléphone : marque, contact et liens en rangées (environ deux fois moins haut).

**Audit**
- Parcours ajoutés : essai maintenu à la souris et au clavier, mini-composeur (total, lien, devis prérempli), carrousel, groupes masqués du composeur.
- Audit standard (toutes les pages, 7 tailles, trois modes) puis passe des formats (13 tailles) : 0 échec. Safari non lancé ici (liste à vérifier sur le Mac dans le rapport).

## v1 · 30 novembre 2026

Base de la maquette RG eConcept, direction « Banc de nuit » (graphite, orange du logo, bleu glace).

- **Accueil** : intro où la marque ronde du logo se pose sur la jauge de pression d'essai (28 "H2O), filets d'air aspirés dans le conduit qui suivent la souris, soupape qui se lève et courbe débit/levée tracée au défilement, cinquante mesures de répétabilité qui tombent autour de 83,8 CFM, vue éclatée du banc (module de la bibliothèque), écran du logiciel redessiné avec ses tubes, sept ateliers clients, tarifs de départ, appel final.
- **SmartFlow** : ouverture prix en très grand, caractéristiques en tuiles, synoptique admission / échappement à bascule, cinq options avec photos et lien « Ajouter au devis », source flottante ou régulée, captures du logiciel en visionneuse, convertisseur pouces d'eau / mbar / CFM / l/s / m³/h, FAQ.
- **SmartCams** : grand titre et bandeau, relevé de came piloté par le défilement (angle, levée, profil tracé point par point), le banc et ses réglages, notices et logiciels, options.
- **Réalisations** : carte de France des sept ateliers (arcs depuis Trets), fiches avec configurations et citations réelles, galerie de bancs clients, banc de démonstration.
- **Tarifs et devis** : composeur de banc (module de la bibliothèque) préréglé par l'adresse, total en direct, sélection reprise dans la demande de devis ; liste de prix filtrable ; commande en quatre étapes ; livraison ; garantie et SAV.
- **Contact** : coordonnées, téléphone technique de 10 h à 12 h, demande de devis écrite (simulée) préremplie, carte de la région de Trets, SAV.
- **404** : « Ce conduit ne mène nulle part. »
- Audit standard, puis passe des formats (13 tailles) : 0 échec.
