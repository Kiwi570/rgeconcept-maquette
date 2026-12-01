/* SmartCams AC1 : grand titre puis bandeau (arbre à cames), relevé de came piloté par le défilement,
   le banc et ses réglages, notices et logiciels, options, appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'smartcams', fichier: 'smartcams', imagePartage: 'grok/smartcams-ouverture' };

/* Profil illustratif : levée maximale 10 mm, ouverture sur ±70° autour du nez. Même fonction que dans site.js. */
const leveeCame = (deg) => { const d = ((deg % 360) + 360) % 360 - 180; return Math.abs(d) > 70 ? 0 : 10 * Math.pow(Math.cos((d / 70) * Math.PI / 2), 2); };
const profilCame = () => {
  const pts = [];
  for (let i = 0; i <= 180; i++) { const a = (i / 180) * 360, r = 70 + leveeCame(a) * 5.2, rad = (a - 90) * Math.PI / 180; pts.push(`${(Math.cos(rad) * r).toFixed(1)} ${(Math.sin(rad) * r).toFixed(1)}`); }
  return 'M' + pts.join(' L') + 'Z';
};

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  return html`
<section class="ouv-bandeau" id="debut">
  <div class="conteneur ouv-bandeau-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('sc.surtitre')}</p>
      <h1 data-anime="lettres">${c.t('sc.titre')}</h1>
    </div>
    <div class="ouv-bandeau-cote">
      <p class="ouv-grand-prix" data-info-cle data-effet="prix-ouverture"><span data-compteur="995">995</span> <small>€</small><span class="ouv-prix-legende">${c.t('sc.prixLegende')}</span></p>
      <p class="ouv-actions" data-anime>
        ${c.lien('tarifs', { params: 'banc=ac1', classe: 'bouton', texte: c.t('sc.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <a class="bouton bouton--contour masque-ecran-tres-bas" href="#came" data-survol="magnetique">${c.t('sc.action2')}</a>
      </p>
    </div>
  </div>
  ${c.media({ nom: 'grok/smartcams-ouverture', alt: A('grok/smartcams-ouverture'), cadrage: '50% 50%', priorite: true, classe: 'bandeau-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
  <p class="conteneur ouv-bandeau-texte masque-ecran-bas" data-anime>${c.t('sc.texte')}</p>
</section>

<section class="came" id="came" data-scene data-effet="came">
  <div class="came-cadre conteneur" data-collant>
    <div class="came-texte">
      <p class="surtitre">${c.t('sc.came.surtitre')}</p>
      <h2 class="principe-titre">${c.t('sc.came.titre')}</h2>
      <p class="masque-ecran-bas">${c.t('sc.came.texte')}</p>
      <dl class="came-chiffres">
        <div><dd>${c.t('sc.came.pas')}</dd><dt>${c.t('sc.came.pasL')}</dt></div>
        <div><dd>${c.t('sc.came.sommet')}</dd><dt>${c.t('sc.came.sommetL')}</dt></div>
        <div><dd>${c.t('sc.came.duree')}</dd><dt>${c.t('sc.came.dureeL')}</dt></div>
      </dl>
    </div>
    <div class="came-visuel" data-visuel>
      <svg class="came-svg" viewBox="-130 -190 260 330" aria-hidden="true">
        <g class="came-comparateur" data-poussoir>
          <rect x="-34" y="-176" width="68" height="50" rx="8"/>
          <rect x="-4" y="-126" width="8" height="38"/>
          <rect x="-26" y="-90" width="52" height="8" rx="2"/>
        </g>
        <g data-came-rotation><path class="came-lobe" d="${brut(profilCame())}"/><circle class="came-axe" r="22"/><circle class="came-repere" cx="0" cy="-56" r="5"/></g>
        <path class="came-base" d="M-110 120 H110"/>
      </svg>
      <div class="came-lecture"><p><span>${c.t('sc.came.angle')}</span><b data-angle>0,0</b>°</p><p><span>${c.t('sc.came.levee')}</span><b data-levee-came>0,00</b> mm</p></div>
      <svg class="profil-svg" viewBox="0 0 360 120" aria-hidden="true">
        <path class="courbe-axes" d="M0 110 H360"/>
        <path class="courbe-grille" d="M90 10 V110 M180 10 V110 M270 10 V110"/>
        <path class="profil-trace" data-profil d="" />
        <text x="0" y="8">${c.t('sc.came.levee')}</text><text x="360" y="8" text-anchor="end">360°</text>
      </svg>
      <p class="mention">${c.t('sc.came.mention')} · <span data-points>0</span> ${c.t('sc.came.points')}</p>
    </div>
  </div>
</section>

<section class="banc-sc fond-2" id="banc">
  <div class="conteneur banc-sc-grille">
    ${c.media({ nom: 'sc-banc-arbre', alt: A('sc-banc-arbre'), cadrage: '50% 50%', classe: 'banc-sc-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('sc.banc.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('sc.banc.titre')}</h2>
      <ul class="liste-tirets" data-anime="cascade"><li>${c.t('sc.banc.l1')}</li><li>${c.t('sc.banc.l2')}</li><li>${c.t('sc.banc.l3')}</li><li>${c.t('sc.banc.l4')}</li><li>${c.t('sc.banc.l5')}</li></ul>
      ${c.media({ nom: 'sc-banc', alt: A('sc-banc'), cadrage: '50% 55%', classe: 'banc-sc-media2', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="zoom"' })}
    </div>
  </div>
</section>

<section class="notices" id="notices">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sc.logiciels.surtitre')}</p><h2 data-anime="lignes">${c.t('sc.logiciels.titre')}</h2></header>
    <ul class="notices-grille" data-anime="cascade">
      ${[1, 2, 3, 4].map((n) => html`<li class="notice"><span class="notice-num">0${n}</span><h3>${c.t(`sc.logiciels.d${n}`)}</h3><p>${c.t(`sc.logiciels.d${n}t`)}</p></li>`)}
    </ul>
    <div class="options-sc">
      <p class="petit-titre">${c.t('sc.options.titre')}</p>
      <ul data-anime="cascade"><li><span>${c.t('sc.options.rail')}</span><span class="prix" data-prix>${c.t('sc.options.railP')}</span></li><li><span>${c.t('sc.options.paliers')}</span><span class="prix" data-prix>${c.t('sc.options.paliersP')}</span></li></ul>
      <p>${c.lien('contact', { ancre: 'devis', params: 'sujet=notice', classe: 'lien-fleche', texte: c.t('sc.logiciels.demander') })}</p>
    </div>
  </div>
</section>

<section class="appel fond-2" id="fin">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.t('sc.fin.titre')}</h2>
    <div>
      <p data-anime>${c.t('sc.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('tarifs', { params: 'banc=ac1', classe: 'bouton', texte: c.t('sc.fin.action'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('contact', { ancre: 'devis', params: 'sujet=technique', classe: 'bouton bouton--contour', texte: c.t('sc.fin.action2'), attrs: 'data-survol="magnetique"' })}
      </p>
    </div>
  </div>
</section>
`;
};
