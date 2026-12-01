# RG eConcept · maquette v2

Maquette du futur site de RG eConcept / SmartMotorsport (Trets) : soufflerie de culasse SmartFlow SC1 et banc d'arbre à cames SmartCams AC1.
Direction « Banc de nuit » : graphite, orange du logo, bleu glace pour les mesures ; titres Archivo étendu, mesures en JetBrains Mono.

- En ligne : https://rgeconcept-maquette.vercel.app (noindex)
- Pages : accueil, SmartFlow, SmartCams, Réalisations, Tarifs et devis (composeur), Contact, 404.
- Construite sur le socle de la skill `maquette-premium-client` v11.1. Les pages sont générées : `node outils/generer.mjs` après toute modification de `donnees/` ou de `source/` (ne jamais modifier les `.html` à la main).

## À fournir par le client (à compléter)

| Information | Où elle servira | État |
|---|---|---|
| Mentions légales : raison sociale, forme, adresse du siège, SIRET, directeur de la publication | pied de page, page légale | à compléter |
| Hébergeur : Vercel Inc., adresse à vérifier sur vercel.com au moment de la mise en ligne | mentions légales | à compléter |
| Politique de confidentialité (formulaire de devis) | pied de page, formulaire | à compléter |
| Prix HT ou TTC ? Le site actuel ne le dit pas | Tarifs, composeur | à confirmer |
| Prix de l'option FCU-3 (entrée Pitot) | Tarifs : affichée « sur devis » | à compléter |
| Résolution du FCU : 1/1000 (page Source) ou 1/4096 théorique et 0,1 % pratique (page Caractéristiques) | SmartFlow : la maquette reprend 1/4096 et 0,1 % | à confirmer |
| Attribution des photos de la page Réalisations : seules EG Racing et LD Racing sont nommées (marque visible) ; les autres sont « Banc d'un atelier client » | Réalisations | à confirmer |
| Vidéos (marquées « À venir » sur le site actuel) | à ajouter dans une prochaine version | à fournir |
| Notices PDF à mettre en ligne (Manuel d'utilisation, fiches SmartFlow-SC1, SmartCams…) | SmartCams, SmartFlow : pour l'instant « Demander une notice » | à fournir |
| Photos produit propres sur fond neutre (FCU, FCU-4, sonde de Pitot, croisement, plateforme, adaptateur, SmartCams) | SmartFlow (options), accueil (bancs), Tarifs : la v2 étalonne les photos actuelles, elles restent de qualité inégale | à fournir |

**Crédits des illustrations générées** : les images marquées « Illustration générée » (ouvertures, plaque étalon, appel final, culasse, arbre à cames, établi, soupape de la 404) ont été créées par intelligence artificielle (Grok). Garder la mention sur le site final.

## Retiré ou remplacé faute d'information

- Horaires d'ouverture : aucun sur le site actuel ; seul « téléphone de 10 h à 12 h pour les questions techniques » est repris (page Commandes).
- Frais de port : non chiffrés sur le site actuel ; la maquette dit « précisés dans le devis ».
- Conversion CFM : le site actuel donne deux valeurs fausses et contradictoires (« 1 l/s = 0.472 CFM » et « 1 CFM = 2.12 litre par seconde ») ; la maquette donne la bonne : 1 CFM ≈ 0,472 l/s.
- Courbes (débit / levée, pression flottante, profil de came, répartition des 50 mesures) : formes illustratives, marquées comme telles. Les chiffres (83,8 CFM, écart type 0,43, 0,5 %, 0–40 "H2O…) sont ceux du site actuel.
- Écran du logiciel sur l'accueil : redessiné, avec les valeurs d'une capture réelle du logiciel (26,3 hPa, 37,2 hPa, 67,1 CFM).
- Essai de l'ouverture (v2) : illustratif. La pression monte à 28 "H2O et le débit suit la racine de la pression jusqu'à 67,1 CFM (valeur de la capture du logiciel).

## Photos du client (v2)

Toutes les photos d'atelier et de produit reçoivent le même étalonnage (graphite dans les noirs, blanc glacé dans les hautes lumières, couleurs désaturées, léger vignetage) : `node outils/etalonner.mjs`. Les fichiers d'origine sont gardés dans `_suivi/images-brutes/` et le script repart toujours d'eux. Après un nouveau passage du pipeline d'images (`produire.mjs`), relancer `etalonner.mjs` : il refait la copie des originaux pour les nouveaux fichiers seulement, il faut donc d'abord vider `_suivi/images-brutes/` si les photos sources ont changé.

## À retirer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Formulaire de devis et composeur simulés : brancher un vrai envoi (e-mail ou service de formulaires).
- Mentions « à compléter » du pied de page : remplacer par de vraies pages légales.
- Garder : la mention « Illustration générée » sur les images créées par IA.
