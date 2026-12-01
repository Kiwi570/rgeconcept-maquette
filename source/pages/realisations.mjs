/* Réalisations : ouverture sur la carte de France où les sept ateliers s'allument (arcs depuis Trets),
   fiches des ateliers (configuration et citations réelles), galerie de bancs clients, banc de démonstration, appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'client-eg-racing' };

/* Projection simple (équirectangulaire corrigée à 46° de latitude). */
export const P = (lon, lat) => [((lon + 5.2) * 0.695 * 40).toFixed(1), ((51.3 - lat) * 40).toFixed(1)];
export const CONTOUR = [[2.37, 51.05], [1.85, 50.95], [1.6, 50.7], [1.55, 50.2], [0.1, 49.5], [-0.35, 49.3], [-1.25, 49.7], [-1.95, 49.7], [-1.6, 48.85], [-2.0, 48.65], [-3.05, 48.8], [-4.0, 48.72], [-4.78, 48.35], [-4.55, 48.2], [-4.75, 48.03], [-3.4, 47.7], [-3.12, 47.5], [-2.2, 47.27], [-2.25, 47.0], [-1.8, 46.5], [-1.15, 46.15], [-1.05, 45.6], [-1.25, 44.65], [-1.55, 43.48], [-1.78, 43.36], [-1.0, 43.1], [0.0, 42.8], [1.0, 42.6], [1.75, 42.5], [2.5, 42.43], [3.17, 42.44], [3.05, 42.7], [3.1, 43.1], [3.7, 43.4], [4.5, 43.45], [5.35, 43.3], [5.93, 43.1], [6.65, 43.25], [7.27, 43.7], [7.5, 43.78], [7.0, 44.2], [6.9, 44.8], [7.1, 45.2], [6.8, 45.8], [6.15, 46.2], [6.1, 46.6], [6.95, 47.4], [7.6, 47.6], [7.55, 48.1], [7.8, 48.6], [8.23, 49.0], [7.6, 49.15], [6.95, 49.2], [6.35, 49.47], [5.8, 49.55], [4.85, 50.0], [4.85, 50.15], [4.2, 49.95], [3.7, 50.35], [3.1, 50.75], [2.6, 51.05]];
const TRETS = [5.684, 43.447];
/* Décalage des étiquettes (en unités de la carte) pour que les noms ne se touchent pas. */
/* v2 : les noms partent vers l'intérieur de la carte (Annecy-Moteur et LD Racing vers la gauche), Trets passe en légende. */
const DECALE = { 'eg-racing': [-10, 18, 'end'], 'ld-racing': [-10, 4, 'end'], ndtc: [-10, -8, 'end'], 'my-minirevolution': [10, -6, 'start'], 'atelier-als': [-10, 4, 'end'], 'annecy-moteur': [-10, -12, 'end'], 'stage-p': [-8, 22, 'end'] };

const carte = (c) => {
  const [tx, ty] = P(...TRETS);
  return html`<svg class="carte-svg" viewBox="0 0 380 370" role="img" aria-label="${c.s('rea.carteAlt')}">
  <path class="carte-pays" d="M${brut(CONTOUR.map((p) => P(...p).join(' ')).join(' L'))}Z"/>
  ${c.donnees.ateliers.map((a, i) => { const [x, y] = P(a.lon, a.lat); const mx = ((+x + +tx) / 2).toFixed(1), my = (Math.min(+y, +ty) - 40).toFixed(1); return html`<path class="carte-arc" data-arc="${i}" d="${`M${tx} ${ty} Q ${mx} ${my} ${x} ${y}`}" pathLength="1"/>`; })}
  ${c.donnees.ateliers.map((a, i) => { const [x, y] = P(a.lon, a.lat); const [dx, dy, ancre] = DECALE[a.id]; return html`<g class="carte-point" data-point="${i}" data-repere data-superpose><circle class="carte-onde" cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="5"/><text x="${(+x + dx).toFixed(1)}" y="${(+y + dy).toFixed(1)}" text-anchor="${ancre}">${a.nom}</text></g>`; })}
  <g class="carte-trets" data-repere data-superpose><circle cx="${tx}" cy="${ty}" r="8"/><circle cx="${tx}" cy="${ty}" r="3" class="carte-trets-c"/></g>
</svg>`;
};

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  return html`
<section class="ouv-carte" id="debut">
  <div class="conteneur ouv-carte-grille">
    <div class="ouv-texte">
      <p class="surtitre" data-anime>${c.t('rea.surtitre')}</p>
      <h1 data-anime="lignes">${c.tb('rea.titre')}</h1>
      <p class="masque-ecran-tres-bas" data-anime>${c.t('rea.texte')}</p>
      <p class="ouv-actions" data-anime>${c.lien('tarifs', { classe: 'bouton', texte: c.t('rea.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="hero-info" data-info-cle><span class="point-vif" aria-hidden="true"></span>${c.t('rea.info')}</p>
    </div>
    <figure class="carte" data-effet="carte-ateliers" data-visuel data-iris-centre>${carte(c)}<figcaption class="carte-legende"><span class="carte-legende-point" aria-hidden="true"></span>${c.t('rea.carteTrets')}</figcaption></figure>
  </div>
</section>

<section class="fiches" id="ateliers">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('rea.liste.surtitre')}</p><h2 data-anime="lignes">${c.tb('rea.liste.titre')}</h2></header>
    <div class="fiches-grille" data-anime="cascade">
      ${c.donnees.ateliers.map((a, i) => html`<article class="fiche${a.photos.length ? ' fiche--photo' : ''}" id="${a.id}">
        ${a.photos.length ? c.media({ nom: a.photos[0], alt: A(a.photos[0]), classe: 'fiche-media photo-client', sizes: '(max-width: 760px) 100vw, 40vw' }) : ''}
        <div class="fiche-corps">
          <p class="fiche-num">0${i + 1} · ${a.ville} (${a.cp.slice(0, 2)})</p>
          <h3>${a.nom}</h3>
          <p class="petit-titre">${c.t('rea.liste.config')}</p>
          <ul class="liste-tirets">${a.config.map((l) => html`<li>${l}</li>`)}</ul>
          ${a.citations.map((q) => html`<blockquote class="citation-courte"><p>«&nbsp;${q.texte}&nbsp;»</p><footer>${q.auteur}</footer></blockquote>`)}
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="galerie-clients fond-2" id="galerie">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('rea.galerie.surtitre')}</p><h2 data-anime="lignes">${c.tb('rea.galerie.titre')}</h2></header>
    <div class="carrousel carrousel--galerie" data-carrousel>
      <div class="carrousel-tete">
        <p class="petit-titre" id="galerie-titre">${c.t('rea.galerie.texte')}</p>
        <div class="carrousel-boutons">
          <span class="carrousel-compte" data-carrousel-compte aria-hidden="true">01 / 07</span>
          <button type="button" class="carrousel-bouton" data-carrousel-pas="-1" aria-label="${c.s('rea.galerie.precedent')}">←</button>
          <button type="button" class="carrousel-bouton" data-carrousel-pas="1" aria-label="${c.s('rea.galerie.suivant')}">→</button>
        </div>
      </div>
      <ul class="carrousel-piste" data-carrousel-piste data-galerie tabindex="0" aria-labelledby="galerie-titre">
        ${['client-banc-2', 'client-banc-4', 'banc-armoire', 'client-ld-racing-2', 'client-banc-3', 'client-banc-5', 'client-ld-racing-3'].map((n, i) => html`<li>${c.media({ nom: n, alt: A(n), classe: 'galerie-media photo-client', sizes: '(max-width: 760px) 80vw, 300px', attrs: `data-anime="rideau" style="--delai:${(i % 4) * 0.08}s"` })}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="demo" id="demonstration">
  <div class="conteneur demo-grille">
    ${c.media({ nom: 'banc-demo', alt: A('banc-demo'), cadrage: '50% 50%', classe: 'demo-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('rea.demo.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('rea.demo.titre')}</h2>
      <p data-anime>${c.t('rea.demo.texte')}</p>
      <p class="note" data-anime>${c.t('rea.demo.horizontal')}</p>
    </div>
  </div>
</section>

<section class="appel fond-2" id="fin">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.tb('rea.fin.titre')}</h2>
    <div>
      <p data-anime>${c.t('rea.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('tarifs', { classe: 'bouton', texte: c.t('rea.fin.action'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('contact', { ancre: 'devis', classe: 'bouton bouton--contour', texte: c.t('rea.fin.action2'), attrs: 'data-survol="magnetique"' })}
      </p>
    </div>
  </div>
</section>
`;
};
