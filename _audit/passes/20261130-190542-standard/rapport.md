# Rapport d’audit

Projet : `rgeconcept-maquette` · 30/11/2026 20:27:11 · 21 min · 7 page(s) · audit standard

## Résumé

- Statut : **14 échec(s)**
- Passe : `20261130-190542-standard` · version ?v=1
- Échecs : **14**
- À regarder : **89**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (2), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (10), liens vers la page en cours (6), changements de hauteur (6), parcours du projet (1), tient dans l’écran (5), films des épinglages (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (11), souris immobile (7), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✗ absent | sans objet d’ouverture : /tarifs |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-184004-standard | standard | toutes | toutes | 124 | 106 | 2 | échecs |
| **20261130-190542-standard** (celle-ci) | standard | toutes | toutes | 14 | 89 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (7)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 320×568 sansJs, +1)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/realisations` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/smartcams` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/smartflow` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/tarifs` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — ol.vec__liste > li:nth-of-type(1) > button.vec__legende > span.vec__nom:nth-of-type(2) « Plaque supérieure, côté culasse » — avec ol.vec__liste > li:nth-of-type(1) > button.vec__legende > small.vec__prix « option · 45 € » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — ol.vec__liste > li:nth-of-type(3) > button.vec__legende > span.vec__nom:nth-of-type(2) « Plateforme aluminium 600 × 300 » — avec ol.vec__liste > li:nth-of-type(3) > button.vec__legende > small.vec__prix « option · 150 € » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — section#repetabilite > div.conteneur.repet-grille > div.repet-texte > p.repet-chiffre:nth-of-type(2) « 0,5% » — avec section#repetabilite > div.conteneur.repet-grille > div.repet-texte > h2 « CINQUANTE MESURES, LE MÊME DÉBIT. » _(844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/tarifs` — div.conteneur > div.cdf__tete:nth-of-type(1) > p.cdf__tete-actions:nth-of-type(3) > a.bouton « Demander ce devis » _(320×568 sansJs)_

### débordement horizontal (3)

- **débordement horizontal** — `/realisations` — page large de 340 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/smartcams` — page large de 366 px — largeurs : 320, 360, 400 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/smartflow` — page large de 348 px — largeurs : 320 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : objet d’ouverture absent (points 2 et 3) (1)

- **grille : objet d’ouverture absent (points 2 et 3)** — `/tarifs` — aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran, pas depuis l’objet de la page

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (10)

- **section sans visuel** — `/` — section#tarifs « TARIFS VOTRE BANC À PARTIR DE 975 €. Choisissez un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#devis « DEMANDE ÉCRITE VOTRE DEMANDE DE DEVIS. Indiquez le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#sav « UN SOUCI AVEC VOTRE BANC ? Décrivez-le par écrit,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/realisations` — section#fin « LE PROCHAIN BANC, C'EST LE VÔTRE ? Racontez-nous v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartcams` — section#notices « NOTICES ET CALCULS LE PROFIL, PLUSIEURS CAMES, LES » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartcams` — section#fin « UN SMARTCAMS SUR VOTRE ÉTABLI. Seul ou avec un Sma » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#faq « QUESTIONS FRÉQUENTES CE QU'ON NOUS DEMANDE SOUVENT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#fin « VOTRE SMARTFLOW, AVEC VOS OPTIONS. Composez votre  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#garantie « GARANTIE ET SAV UN AN, MAIN-D'ŒUVRE COMPRISE. RG e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#fin « UNE HÉSITATION SUR UNE OPTION ? Appelez de 10 h à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (72)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-contenu.conteneur:nth-of-type(1) > p.surtitre.hero-surtitre:nth-of-type(1) « SOUFFLERIE DE CULASSE EN KIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > span.jauge-legende:nth-of-type(2) « pression d'essai américaine » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#bancs > div.conteneur > header.tete-section > p.surtitre « DEUX BANCS, UN MÊME LOGICIEL » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.bancs-grille.fx-fini > article.banc-carte:nth-of-type(1) > div.banc-corps > p.banc-type:nth-of-type(1) « SOUFFLERIE DE CULASSE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.banc-corps > dl.specs > div:nth-of-type(1) > dt « pression de test » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.banc-corps > dl.specs > div:nth-of-type(2) > dt « répétabilité » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.banc-corps > dl.specs > div:nth-of-type(3) > dt « alésage maximal » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.bancs-grille.fx-fini > article.banc-carte:nth-of-type(2) > div.banc-corps > p.banc-type:nth-of-type(1) « BANC D'ARBRE À CAMES » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.banc-corps > dl.specs > div:nth-of-type(2) > dt « sommet de came » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#principe > div.principe-cadre.conteneur > div.principe-texte:nth-of-type(1) > p.surtitre « COMMENT ÇA MARCHE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.principe-visuel:nth-of-type(2) > svg.coupe > g.coupe-legendes:nth-of-type(2) > text:nth-of-type(1) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.principe-visuel:nth-of-type(2) > div.principe-bas > div.principe-courbe > p.petit-titre « COURBE DÉBIT / LEVÉE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#repetabilite > figure.media.repet-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#repetabilite > div.conteneur.repet-grille > div.repet-texte > p.surtitre:nth-of-type(1) « RÉPÉTABILITÉ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.repet-grille > figure.nuage > svg.nuage-svg > text.nuage-txt:nth-of-type(1) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.repet-grille > figure.nuage > svg.nuage-svg > text.nuage-txt.nuage-txt--doux:nth-of-type(2) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#kit > div.vec__cadre.conteneur > div.vec__tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « CE QU'IL Y A SUR LE BANC » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.vec__cadre.conteneur > div.vec__scene:nth-of-type(2) > div.vec__plan > p.vec__mention « SCHÉMA ILLUSTRATIF » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — p#vec-liste « LES PIÈCES, DE HAUT EN BAS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#logiciel > div.conteneur.logiciel-grille > div.logiciel-texte > p.surtitre:nth-of-type(1) « LE LOGICIEL SMARTFLOW » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-corps:nth-of-type(2) > dl.ecran-mesures > div:nth-of-type(1) > dt « Pression de test » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-corps:nth-of-type(2) > dl.ecran-mesures > div:nth-of-type(2) > dt « Pression de débit » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-corps:nth-of-type(2) > dl.ecran-mesures > div.ecran-mesure-cle:nth-of-type(3) > dt « Débit corrigé » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#logiciel > div.conteneur.logiciel-grille > figure.ecran > figcaption « Écran illustratif, valeurs reprises d'une capture  » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- … et 47 autres (rapport.json)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /realisations, /smartcams, /smartflow, /tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2661 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2422 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2441 ms depuis le premier octet
- film de l'ouverture /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /smartcams (1366×768) : 2442 ms depuis le premier octet
- film de l'ouverture /smartcams 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /smartflow (1366×768) : 2433 ms depuis le premier octet
- Ouverture /tarifs (1366×768) : 2437 ms depuis le premier octet
- Ouverture / (390×844) : 2644 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2405 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2404 ms depuis le premier octet
- Ouverture /smartcams (390×844) : 2405 ms depuis le premier octet
- Ouverture /smartflow (390×844) : 2453 ms depuis le premier octet
- Ouverture /tarifs (390×844) : 2421 ms depuis le premier octet
- bords de l’écran /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 468 images d’intro, 38 de voile et 174 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /smartcams : aucune section épinglée ou plein écran.
- Tient dans l'écran /smartflow : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 475, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 173, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /smartcams 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /smartflow 1366×768 (molette) : 0 % d'images lentes sur 391, tâche la plus longue 0 ms
- Fluidité /tarifs 1366×768 (molette) : 0 % d'images lentes sur 291, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1445, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1422, tâche la plus longue 0 ms
- Fluidité /smartcams 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /smartflow 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /tarifs 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Vitesse / : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /smartcams : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /smartflow : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/contact,/realisations,/smartcams,/smartflow,/tarifs --seulement=fichiers,mesures
```
