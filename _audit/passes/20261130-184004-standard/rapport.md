# Rapport d’audit

Projet : `rgeconcept-maquette` · 30/11/2026 20:01:56 · 22 min · 7 page(s) · audit standard

## Résumé

- Statut : **124 échec(s)**
- Passe : `20261130-184004-standard` · version ?v=1
- Échecs : **124**
- À regarder : **106**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (2), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), films des épinglages (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (11), souris immobile (7), vitesse (6), captures (1)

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

## Échecs

### image de partage (6)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `realisations.html` — fichier introuvable : /assets/partage/realisations-fr.jpg
- **image de partage** — `smartcams.html` — fichier introuvable : /assets/partage/smartcams-fr.jpg
- **image de partage** — `smartflow.html` — fichier introuvable : /assets/partage/smartflow-fr.jpg
- **image de partage** — `tarifs.html` — fichier introuvable : /assets/partage/tarifs-fr.jpg

### premier écran : bouton principal hors de l’écran (3)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-contenu.conteneur:nth-of-type(1) > p.hero-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Composer mon banc » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.ouv-texte > p.ouv-actions:nth-of-type(3) > a.bouton « Écrire ma demande » _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/tarifs` — aside#cdf-recap > a.bouton.cdf__appel « Demander ce devis » _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 390×844 sansJs, +4)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-contenu.conteneur:nth-of-type(1) > p.hero-info:nth-of-type(4) « SmartFlow SC1 : 975 €, logiciel compris » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.ouv-texte > p.hero-info:nth-of-type(4) « Questions techniques : 10 h à 12 h » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### texte sous 12 px (18)

- **texte sous 12 px** — `/` — div.principe-bas > div.principe-courbe > svg.courbe > text:nth-of-type(1) — 11.0 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/` — div.principe-bas > div.principe-courbe > svg.courbe > text:nth-of-type(2) — 11.0 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/contact` — figure.carte.carte--trets > svg.carte-svg > g.carte-ville:nth-of-type(1) > text — 9.0 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/contact` — figure.carte.carte--trets > svg.carte-svg > g.carte-ville:nth-of-type(2) > text — 9.0 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/contact` — figure.carte.carte--trets > svg.carte-svg > g.carte-ville:nth-of-type(3) > text — 9.0 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/contact` — figure.carte.carte--trets > svg.carte-svg > g.carte-trets:nth-of-type(4) > text — 11.0 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(1) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(2) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(3) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(4) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(5) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(6) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-point:nth-of-type(7) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/realisations` — figure.carte > svg.carte-svg > g.carte-trets:nth-of-type(8) > text — 11.0 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/smartcams` — div.came-cadre.conteneur > div.came-visuel:nth-of-type(2) > svg.profil-svg:nth-of-type(2) > text:nth-of-type(1) — 11.0 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/smartcams` — div.came-cadre.conteneur > div.came-visuel:nth-of-type(2) > svg.profil-svg:nth-of-type(2) > text:nth-of-type(2) — 11.0 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/smartflow` — figure.syno-figure > svg.syno-svg > g.syno-txt:nth-of-type(2) > text.syno-txt--doux:nth-of-type(3) — 11.0 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/smartflow` — figure.syno-figure > svg.syno-svg > g.syno-txt:nth-of-type(2) > text.syno-txt--doux:nth-of-type(7) — 11.0 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### zone tactile sous 44 px (14)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 320×568 sansJs, +1)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/realisations` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/realisations` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/smartcams` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/smartcams` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/smartflow` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/smartflow` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/tarifs` — nav > ul > li:nth-of-type(5) > a « Tarifs » — 39 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/tarifs` — nav > ul > li:nth-of-type(4) > a « Tarifs » — 41 × 44 px _(844×390 normal)_

### textes qui se chevauchent (8)

- **textes qui se chevauchent** — `/` — section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > b.jauge-valeur « 28,0 » — avec section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > span.jauge-unite:nth-of-type(1) « "H2O » _(768×1024 normal, 390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.banc-corps > dl.specs > div:nth-of-type(1) > dd « 0 à 40 "H2O » — avec div.banc-corps > dl.specs > div:nth-of-type(2) > dd « 0,5 % » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — section#repetabilite > div.conteneur.repet-grille > div.repet-texte > p.surtitre:nth-of-type(1) « RÉPÉTABILITÉ » — avec section#repetabilite > div.conteneur.repet-grille > div.repet-texte > p.repet-chiffre:nth-of-type(2) « 0,5% » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — section#repetabilite > div.conteneur.repet-grille > div.repet-texte > p.repet-chiffre:nth-of-type(2) « 0,5% » — avec section#repetabilite > div.conteneur.repet-grille > div.repet-texte > h2 « CINQUANTE MESURES, LE MÊME DÉBIT. » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > b.jauge-valeur « 27,8 » — avec section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > span.jauge-unite:nth-of-type(1) « "H2O » _(390×844 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > b.jauge-valeur « 27,9 » — avec section#debut > div.jauge:nth-of-type(2) > span.jauge-texte > span.jauge-unite:nth-of-type(1) « "H2O » _(844×390 normal, 1920×1080 normal)_
- **textes qui se chevauchent** — `/` — div.principe-visuel:nth-of-type(2) > div.principe-bas > p.lecture-levee > span:nth-of-type(1) « Levée » — avec div.principe-visuel:nth-of-type(2) > div.principe-bas > p.lecture-levee > b « 12,0 » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/smartflow` — section#debut > div.ouv-texte > p.ouv-grand-prix:nth-of-type(2) > span:nth-of-type(1) « 975 » — avec section#debut > div.ouv-texte > p.ouv-grand-prix:nth-of-type(2) > span.ouv-prix-legende:nth-of-type(2) « débitmètre, FCU et logiciel compris » _(1920×1080 normal)_

### photo faible affichée en grand (13)

- **photo faible affichée en grand** — `/contact` — section#debut > figure.media.ouv-media > picture > img « Établi d'atelier la nuit, tuyaux pneumatiques bleu » — grok/contact-ouverture (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/contact` — section#debut > figure.media.ouv-media > picture > img « Établi d'atelier la nuit, tuyaux pneumatiques bleu » — grok/contact-ouverture (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/contact` — section#debut > figure.media.ouv-media > picture > img « Établi d'atelier la nuit, tuyaux pneumatiques bleu » — grok/contact-ouverture (4/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1920×1080 normal)_
- **photo faible affichée en grand** — `/realisations` — div.mosaique > figure.media.mosaique-media:nth-of-type(3) > picture > img « Soufflerie rangée dans une armoire avec son aspira » — banc-armoire (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — div.mosaique > figure.media.mosaique-media:nth-of-type(4) > picture > img « Banc SmartFlow de LD Racing sur son meuble d'ateli » — client-ld-racing-2 (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — div.mosaique > figure.media.mosaique-media:nth-of-type(5) > picture > img « Banc client sous un plan de travail, avec un aspir » — client-banc-3 (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — div.mosaique > figure.media.mosaique-media:nth-of-type(6) > picture > img « Carburateurs en test, logiciel SmartFlow sur un po » — client-banc-5 (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — div.mosaique > figure.media.mosaique-media:nth-of-type(7) > picture > img « Débitmètre vertical de LD Racing sous le plateau » — client-ld-racing-3 (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — article#ld-racing > figure.media.fiche-media > picture > img « Banc SmartFlow de LD Racing : culasse sur l'adapta » — client-ld-racing (3/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/smartcams` — div.conteneur.banc-sc-grille > figure.media.banc-sc-media > picture > img « Arbre à cames monté sur le banc SmartCams AC1, com » — sc-banc-arbre (3/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/smartflow` — section#debut > figure.media.ouv-media > picture > img « Culasse en aluminium posée à l'envers, chambres de » — grok/smartflow-ouverture (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/smartflow` — section#debut > figure.media.ouv-media > picture > img « Culasse en aluminium posée à l'envers, chambres de » — grok/smartflow-ouverture (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/smartflow` — section#debut > figure.media.ouv-media > picture > img « Culasse en aluminium posée à l'envers, chambres de » — grok/smartflow-ouverture (4/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1920×1080 normal)_

### élément recouvert (28)

- **élément recouvert** — `/contact` — div.conteneur.acces-grille > figure.carte.carte--trets > svg.carte-svg > g.carte-ville:nth-of-type(1) — par div.conteneur.acces-grille > figure.carte.carte--trets > svg.carte-svg > circle.carte-onde.carte-onde--lente _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/contact` — div.conteneur.acces-grille > figure.carte.carte--trets > svg.carte-svg > g.carte-ville:nth-of-type(3) — par div.conteneur.acces-grille > figure.carte.carte--trets > svg.carte-svg > path.carte-mer:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(1) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(2) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(3) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(4) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(5) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(6) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(7) — par figure.carte > svg.carte-svg > g.carte-trets:nth-of-type(8) > circle.carte-trets-c:nth-of-type(2) _(390×844 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-point:nth-of-type(7) — par figure.carte > svg.carte-svg > g.carte-trets:nth-of-type(8) > circle:nth-of-type(1) _(768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > g.carte-trets:nth-of-type(8) — par div.conteneur.ouv-carte-grille > figure.carte > svg.carte-svg > path.carte-pays:nth-of-type(1) _(1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix:nth-of-type(1) > span.cdf__carte > span.cdf__prix « 975 € » — par fieldset.cdf__groupe:nth-of-type(1) > div.cdf__choix-liste > label.cdf__choix:nth-of-type(1) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix:nth-of-type(2) > span.cdf__carte > span.cdf__prix « 995 € » — par fieldset.cdf__groupe:nth-of-type(1) > div.cdf__choix-liste > label.cdf__choix:nth-of-type(2) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix:nth-of-type(3) > span.cdf__carte > span.cdf__prix « 1 970 € » — par fieldset.cdf__groupe:nth-of-type(1) > div.cdf__choix-liste > label.cdf__choix:nth-of-type(3) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix:nth-of-type(4) > span.cdf__carte > span.cdf__prix « 550 € » — par fieldset.cdf__groupe:nth-of-type(1) > div.cdf__choix-liste > label.cdf__choix:nth-of-type(4) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(1) > span.cdf__carte > span.cdf__prix « 450 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(1) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(2) > span.cdf__carte > span.cdf__prix « 150 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(2) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(3) > span.cdf__carte > span.cdf__prix « sur devis » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(3) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(4) > span.cdf__carte > span.cdf__prix « 40 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(4) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(5) > span.cdf__carte > span.cdf__prix « 60 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(5) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(6) > span.cdf__carte > span.cdf__prix « 150 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(6) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(7) > span.cdf__carte > span.cdf__prix « 135 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(7) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(8) > span.cdf__carte > span.cdf__prix « 45 € » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(8) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(9) > span.cdf__carte > span.cdf__prix « 25 € par cylindre » — par fieldset.cdf__groupe:nth-of-type(2) > div.cdf__choix-liste:nth-of-type(1) > label.cdf__choix:nth-of-type(9) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(1) > span.cdf__carte > span.cdf__prix « 50 € » — par fieldset.cdf__groupe:nth-of-type(3) > div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(1) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(2) > span.cdf__carte > span.cdf__prix « 50 € » — par fieldset.cdf__groupe:nth-of-type(3) > div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(2) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix:nth-of-type(1) > span.cdf__carte > span.cdf__prix « gratuit » — par fieldset.cdf__groupe:nth-of-type(4) > div.cdf__choix-liste > label.cdf__choix:nth-of-type(1) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/tarifs` — div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(2) > span.cdf__carte > span.cdf__prix « gratuit » — par fieldset.cdf__groupe:nth-of-type(4) > div.cdf__choix-liste > label.cdf__choix.est-indispo:nth-of-type(2) > input _(390×844 normal, 768×1024 normal, 1920×1080 normal, 1366×768 normal)_

### image non chargée (1)

- **image non chargée** — `/smartflow` — main#contenu > dialog.visionneuse > img _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### débordement horizontal (2)

- **débordement horizontal** — `/realisations` — page large de 340 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/smartflow` — page large de 348 px — largeurs : 320 px _(balayage 320–1920 normal)_

### lien profond (11)

- **lien profond** — `/smartflow → /tarifs#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs#composeur` — section cachée sous l'en-tête (65 px) _(390×844 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1#composeur` — section cachée sous l'en-tête (65 px) _(390×844 lien profond)_
- **lien profond** — `/smartcams → /tarifs?banc=ac1#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartcams → /tarifs?banc=ac1#composeur` — section cachée sous l'en-tête (65 px) _(390×844 lien profond)_
- **lien profond** — `/ → /tarifs?banc=elec#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1&options=fcu4#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1&options=pitot,fcu3#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1&options=pitot,fcu3#composeur` — choix « options=pitot,fcu3 » non prérempli (valeur : pitot) _(1366×768 lien profond)_
- **lien profond** — `/smartflow → /tarifs?banc=sc1&options=croisement#composeur` — section cachée sous l'en-tête (66 px) _(1366×768 lien profond)_

### ne tient pas dans l’écran (18)

- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__scene:nth-of-type(2) > div.vec__plan > p.vec__mention « SCHÉMA ILLUSTRATIF » — coupé en bas de 35 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) > button.vec__legende « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) > button.vec__legende « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__scene:nth-of-type(2) > div.vec__plan > p.vec__mention « SCHÉMA ILLUSTRATIF » — coupé en bas de 35 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) > button.vec__legende « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) > button.vec__legende « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__scene:nth-of-type(2) > div.vec__plan > p.vec__mention « SCHÉMA ILLUSTRATIF » — coupé en bas de 35 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(4) > button.vec__legende « 04 Débitmètre et élément primaire » — coupé en bas de 43 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.vec__pieces:nth-of-type(3) > ol.vec__liste > li:nth-of-type(5) > button.vec__legende « 05 Raccord 63-40 pour l'aspirateur » — coupé en bas de 91 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#kit > div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > p.vec__aussi:nth-of-type(2) « Inclus aussi : le boîtier FCU, les prises de press » — coupé en bas de 55 px (à 4 % de la scène) _(1440×900 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#kit > div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > p.vec__aussi:nth-of-type(2) « Inclus aussi : le boîtier FCU, les prises de press » — coupé en bas de 55 px (à 50 % de la scène) _(1440×900 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#kit > div.vec__cadre.conteneur > div.vec__pieces:nth-of-type(3) > p.vec__aussi:nth-of-type(2) « Inclus aussi : le boîtier FCU, les prises de press » — coupé en bas de 55 px (à 96 % de la scène) _(1440×900 épinglé)_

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

### section sans visuel (16)

- **section sans visuel** — `/` — section#tarifs « TARIFS VOTRE BANC À PARTIR DE 975 €. Choisissez un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#devis « DEMANDE ÉCRITE VOTRE DEMANDE DE DEVIS. Indiquez le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#sav « UN SOUCI AVEC VOTRE BANC ? Décrivez-le par écrit,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/realisations` — section#fin « LE PROCHAIN BANC, C'EST LE VÔTRE ? Racontez-nous v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartcams` — section#notices « NOTICES ET CALCULS LE PROFIL, PLUSIEURS CAMES, LES » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartcams` — section#fin « UN SMARTCAMS SUR VOTRE ÉTABLI. Seul ou avec un Sma » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#mesures « CARACTÉRISTIQUES CE QU'IL MESURE, ET À QUELLE PRÉC » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#unites « UNITÉS POUCES D'EAU, MBAR, CFM : LE CONVERTISSEUR. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#faq « QUESTIONS FRÉQUENTES CE QU'ON NOUS DEMANDE SOUVENT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/smartflow` — section#fin « VOTRE SMARTFLOW, AVEC VOS OPTIONS. Composez votre  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#composeur « TARIFS ET DEVIS COMPOSEZ VOTRE BANC. Choisissez un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, 1366×768 normal, +4)_
- **section sans visuel** — `/tarifs` — section#liste « LISTE DE PRIX TOUTES LES PIÈCES, TOUS LES PRIX. To » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/tarifs` — section#commande « COMMANDER QUATRE ÉTAPES, TOUTES PAR ÉCRIT. 01 Vous » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/tarifs` — section#garantie « GARANTIE ET SAV UN AN, MAIN-D'ŒUVRE COMPRISE. RG e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/tarifs` — section#fin « UNE HÉSITATION SUR UNE OPTION ? Appelez de 10 h à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/tarifs` — section#composeur « TARIFS ET DEVIS COMPOSEZ VOTRE BANC. Prix du site  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (68)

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
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#ateliers > div.conteneur > header.tete-section > p.surtitre « ILS L'UTILISENT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- … et 43 autres (rapport.json)

### typographie française (13)

- **typographie française** — `/` — div.conteneur.repet-grille > div.repet-texte > blockquote.citation-courte > p « « Taux de répétabilité de SmartFlow : 0,48 %. » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — section#ateliers > div.conteneur > blockquote.grande-citation > p « « Fabriquée en interne, les valeurs ont été compar » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/realisations` — article#eg-racing > div.fiche-corps > blockquote.citation-courte:nth-of-type(1) > p « « Fabriquée en interne, les valeurs ont été compar » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/realisations` — article#eg-racing > div.fiche-corps > blockquote.citation-courte:nth-of-type(2) > p « « Je suis satisfait de la répétabilité de votre so » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/realisations` — article#atelier-als > div.fiche-corps > blockquote.citation-courte > p « « Votre soufflerie fonctionne bien. » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/realisations` — article#stage-p > div.fiche-corps > blockquote.citation-courte > p « « Taux de répétabilité de SmartFlow : 0,48 %. » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/realisations` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/smartcams` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/smartflow` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/tarifs` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/tarifs` — table.table-prix — liste-prix : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/tarifs` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal)_

## Non lancé

- **bords de l’écran /smartflow 1366×768** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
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
- Ouverture / (1366×768) : 2676 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2419 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2413 ms depuis le premier octet
- Ouverture /smartcams (1366×768) : 2450 ms depuis le premier octet
- Ouverture /smartflow (1366×768) : 2478 ms depuis le premier octet
- Ouverture /tarifs (1366×768) : 2359 ms depuis le premier octet
- Ouverture / (390×844) : 2677 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2436 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2419 ms depuis le premier octet
- Ouverture /smartcams (390×844) : 2427 ms depuis le premier octet
- Ouverture /smartflow (390×844) : 2434 ms depuis le premier octet
- Ouverture /tarifs (390×844) : 2408 ms depuis le premier octet
- film de l'ouverture /tarifs 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 442 images d’intro, 31 de voile et 145 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /tarifs : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /smartcams : aucune section épinglée ou plein écran.
- Tient dans l'écran /smartflow : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 488, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 178, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /smartcams 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /smartflow 1366×768 (molette) : 0 % d'images lentes sur 383, tâche la plus longue 0 ms
- Fluidité /tarifs 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1437, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1426, tâche la plus longue 0 ms
- Fluidité /smartcams 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /smartflow 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /tarifs 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /smartcams : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /smartflow : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours,ecran,bords
```
