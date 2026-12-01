/* SmartFlow SC1 : ouverture scindée (titre et prix en très grand, culasse à droite), caractéristiques,
   synoptique admission / échappement, options, source d'air, logiciel, convertisseur d'unités, FAQ, appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'smartflow', fichier: 'smartflow', imagePartage: 'grok/smartflow-ouverture' };

/* Synoptique : aspirateur → raccord → débitmètre (élément primaire) → plateforme → adaptateur → culasse ; FCU et PC.
   Les pointillés [data-flux] filent dans le sens de l'air (inversé en échappement). */
const synoptique = (c) => html`<svg class="syno-svg" viewBox="0 0 600 420" aria-hidden="true">
  <g class="syno-trait" fill="none">
    <rect x="40" y="300" width="110" height="92" rx="14"/>
    <path d="M150 346 H 220 Q 236 346 236 330 V 300"/>
    <rect x="212" y="150" width="48" height="150" rx="8"/>
    <path class="syno-element" d="M212 214 H260 M212 226 H260"/>
    <rect x="160" y="132" width="152" height="18" rx="3"/>
    <rect x="206" y="96" width="60" height="36" rx="4"/>
    <path d="M186 40 H 286 V 96 H 186 Z"/>
    <rect x="400" y="190" width="120" height="70" rx="10"/>
    <rect x="420" y="320" width="150" height="74" rx="8"/><path d="M440 394 H 550"/>
  </g>
  <path class="syno-tube syno-tube--rouge" d="M260 120 C 330 120 360 205 400 205"/>
  <path class="syno-tube syno-tube--bleu" d="M260 212 C 320 212 350 225 400 225"/>
  <path class="syno-tube syno-tube--bleu2" d="M260 230 C 320 236 350 244 400 244"/>
  <path class="syno-usb" d="M460 260 V 320"/>
  <path class="syno-flux" data-flux d="M236 30 V 360 Q 236 346 220 346 H 150" pathLength="100"/>
  <path class="syno-flux syno-flux--2" data-flux d="M226 30 V 360" pathLength="100"/>
  <g class="syno-txt">
    <text x="95" y="340" text-anchor="middle">${c.t('sf.syno.aspirateur')}</text>
    <text x="272" y="182">${c.t('sf.syno.debitmetre')}</text>
    <text x="272" y="198" class="syno-txt--doux">${c.t('sf.syno.element')}</text>
    <text x="300" y="70">${c.t('sf.syno.piece')}</text>
    <text x="460" y="230" text-anchor="middle" class="syno-fort">${c.t('sf.syno.fcu')}</text>
    <text x="495" y="362" text-anchor="middle">${c.t('sf.syno.pc')}</text>
    <text x="470" y="296" class="syno-txt--doux">${c.t('sf.syno.usb')}</text>
  </g>
</svg>`;

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  const opt = (n, img, ids) => html`<article class="option-carte">
    ${c.media({ nom: img, alt: A(img), classe: 'option-media', sizes: '(max-width: 760px) 100vw, 30vw' })}
    <div class="option-corps">
      <h3>${c.t(`sf.options.o${n}`)}</h3>
      <p>${c.t(`sf.options.o${n}d`)}</p>
      <p class="option-pied"><span class="prix" data-prix>${c.t(`sf.options.o${n}p`)}</span>${c.lien('tarifs', { params: `banc=sc1&options=${ids}`, classe: 'lien-fleche', texte: c.t('sf.options.ajouter') })}</p>
    </div>
  </article>`;
  return html`
<section class="ouv-scindee ouv-prix" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('sf.surtitre')}</p>
    <h1 data-anime="lettres">${c.t('sf.titre')}</h1>
    <p class="ouv-grand-prix" data-info-cle data-effet="prix-ouverture"><span data-compteur="975">975</span> <small>€</small><span class="ouv-prix-legende">${c.t('sf.prixLegende')}</span></p>
    <p class="masque-ecran-tres-bas" data-anime>${c.t('sf.texte')}</p>
    <p class="ouv-actions" data-anime>
      ${c.lien('tarifs', { params: 'banc=sc1', classe: 'bouton', texte: c.t('sf.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour masque-ecran-tres-bas" href="#mesures" data-survol="magnetique">${c.t('sf.action2')}</a>
    </p>
  </div>
  ${c.media({ nom: 'grok/smartflow-ouverture', alt: A('grok/smartflow-ouverture'), cadrage: '50% 55%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
</section>

<section class="mesures fond-2" id="mesures">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.mesures.surtitre')}</p><h2 data-anime="lignes">${c.t('sf.mesures.titre')}</h2></header>
    <dl class="tuiles" data-anime="cascade" data-visuel>
      ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => html`<div class="tuile"><dd>${c.t(`sf.mesures.m${n}`)}</dd><dt>${c.t(`sf.mesures.m${n}l`)}</dt></div>`)}
    </dl>
  </div>
</section>

<section class="syno" id="synoptique">
  <div class="conteneur syno-grille">
    <div class="syno-texte">
      <p class="surtitre" data-anime>${c.t('sf.syno.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('sf.syno.titre')}</h2>
      <p data-anime>${c.t('sf.syno.texte')}</p>
      <div class="bascule" role="group" aria-label="${c.s('sf.syno.region')}" data-anime>
        <button type="button" class="bascule-bouton" data-mode="adm" aria-pressed="true">${c.t('sf.syno.adm')}</button>
        <button type="button" class="bascule-bouton" data-mode="ech" aria-pressed="false">${c.t('sf.syno.ech')}</button>
      </div>
      <p class="syno-mode" data-mode-texte="adm" aria-live="polite">${c.t('sf.syno.admTexte')}</p>
      <p class="syno-mode" data-mode-texte="ech" hidden>${c.t('sf.syno.echTexte')}</p>
      <p class="note" data-anime>${c.t('sf.syno.aussi')}</p>
    </div>
    <figure class="syno-figure" data-effet="synoptique" data-visuel data-sens="adm">
      ${synoptique(c)}
      <figcaption class="mention">${c.t('commun.illustratif')}</figcaption>
    </figure>
  </div>
</section>

<section class="options fond-2" id="options">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.options.surtitre')}</p><h2 data-anime="lignes">${c.t('sf.options.titre')}</h2></header>
    <div class="options-grille" data-anime="cascade">
      ${opt(1, 'opt-regulation-kit', 'fcu4')}
      ${opt(2, 'opt-pitot-lot', 'pitot,fcu3')}
      ${opt(3, 'opt-inversion', 'croisement')}
      ${opt(4, 'opt-cylindre', 'adaptateur')}
      ${opt(5, 'opt-plateforme', 'plateforme')}
    </div>
  </div>
</section>

<section class="source-sf" id="source">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.source.surtitre')}</p><h2 data-anime="lignes">${c.t('sf.source.titre')}</h2></header>
    <div class="duo">
      <article class="duo-carte" data-anime>
        ${c.media({ nom: 'source-aspirateur', alt: A('source-aspirateur'), classe: 'duo-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom"' })}
        <h3>${c.t('sf.source.flottanteT')}</h3>
        <p>${c.t('sf.source.flottante')}</p>
        <ul class="liste-tirets"><li>${c.t('sf.source.flottanteL1')}</li><li>${c.t('sf.source.flottanteL2')}</li><li>${c.t('sf.source.flottanteL3')}</li></ul>
      </article>
      <article class="duo-carte" data-anime style="--delai:.12s">
        ${c.media({ nom: 'opt-regulation', alt: A('opt-regulation'), cadrage: '50% 45%', classe: 'duo-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom"' })}
        <h3>${c.t('sf.source.reguleeT')}</h3>
        <p>${c.t('sf.source.regulee')}</p>
        <ul class="liste-tirets"><li>${c.t('sf.source.reguleeL1')}</li><li>${c.t('sf.source.reguleeL2')}</li><li>${c.t('sf.source.reguleeL3')}</li></ul>
      </article>
    </div>
    <p class="note">${c.t('sf.source.norme')}</p>
  </div>
</section>

<section class="logiciel-sf fond-2" id="logiciel">
  <div class="conteneur logiciel-sf-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('sf.logiciel.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('sf.logiciel.titre')}</h2>
      <p data-anime>${c.t('sf.logiciel.texte')}</p>
      <ul class="liste-coches" data-anime="cascade"><li>${c.t('sf.logiciel.f1')}</li><li>${c.t('sf.logiciel.f2')}</li><li>${c.t('sf.logiciel.f3')}</li><li>${c.t('sf.logiciel.f4')}</li><li>${c.t('sf.logiciel.f5')}</li></ul>
    </div>
    <div>
      <p class="petit-titre">${c.t('sf.logiciel.vignettes')}</p>
      <ul class="vignettes" data-anime="cascade">
        ${['capture-pilotage', 'capture-logiciel', 'capture-vitesse'].map((n, i) => html`<li><a class="vignette" href="/assets/images/${n}-800.webp" data-visionneuse data-sans-transition id="capture-${i + 1}" aria-label="${c.s('sf.logiciel.agrandir')} : ${A(n)}">
          ${c.media({ nom: n, alt: A(n), classe: 'vignette-media', sizes: '(max-width: 760px) 100vw, 26vw' })}
        </a></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="unites theme-clair" id="unites">
  <div class="conteneur unites-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('sf.unites.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('sf.unites.titre')}</h2>
      <p data-anime>${c.t('sf.unites.texte')}</p>
      <p class="note">${c.t('sf.unites.rappel')}</p>
    </div>
    <form class="convertisseur" data-convertisseur data-visuel data-anime="cascade" onsubmit="return false">
      <fieldset><legend>${c.t('sf.unites.pression')}</legend>
        <div class="champ"><label for="cv-h2o">${c.t('sf.unites.h2o')}</label><input id="cv-h2o" inputmode="decimal" data-unite="h2o" value="10"></div>
        <div class="champ"><label for="cv-mbar">${c.t('sf.unites.mbar')}</label><input id="cv-mbar" inputmode="decimal" data-unite="mbar" value="24,9"></div>
      </fieldset>
      <fieldset><legend>${c.t('sf.unites.debit')}</legend>
        <div class="champ"><label for="cv-cfm">${c.t('sf.unites.cfm')}</label><input id="cv-cfm" inputmode="decimal" data-unite="cfm" value="100"></div>
        <div class="champ"><label for="cv-ls">${c.t('sf.unites.ls')}</label><input id="cv-ls" inputmode="decimal" data-unite="ls" value="47,2"></div>
        <div class="champ"><label for="cv-m3h">${c.t('sf.unites.m3h')}</label><input id="cv-m3h" inputmode="decimal" data-unite="m3h" value="169,9"></div>
      </fieldset>
    </form>
  </div>
</section>

<section class="faq-sf theme-clair" id="faq">
  <div class="conteneur faq-grille">
    <header><p class="surtitre" data-anime>${c.t('sf.faq.surtitre')}</p><h2 data-anime="lignes">${c.t('sf.faq.titre')}</h2></header>
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

<section class="appel fond-2" id="fin">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.t('sf.fin.titre')}</h2>
    <div>
      <p data-anime>${c.t('sf.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('tarifs', { params: 'banc=sc1', classe: 'bouton', texte: c.t('sf.fin.action'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('contact', { ancre: 'devis', params: 'sujet=technique', classe: 'bouton bouton--contour', texte: c.t('sf.fin.action2'), attrs: 'data-survol="magnetique"' })}
      </p>
    </div>
  </div>
</section>

<dialog class="visionneuse" data-recouvrement aria-label="${c.s('sf.logiciel.vignettes')}">
  <button type="button" class="visionneuse-fermer" data-fermer aria-label="${c.s('commun.fermerVisionneuse')}">×</button>
  <img src="/assets/images/capture-pilotage-800.webp" alt="" width="800" height="600" loading="lazy" data-visionneuse-img>
  <p data-visionneuse-legende></p>
</dialog>
`;
};
