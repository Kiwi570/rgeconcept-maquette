/* SmartFlow SC1 : ouverture scindée (titre et prix en très grand, culasse à droite), caractéristiques,
   synoptique admission / échappement, options, source d'air, logiciel, convertisseur d'unités, FAQ, appel. */
import { html } from '../../outils/gabarit.mjs';
import { grillePlan, hachures } from '../gabarits/plan.mjs';

export const page = { cle: 'smartflow', fichier: 'smartflow', imagePartage: 'grok/smartflow-ouverture' };

/* Synoptique vertical en « plan technique sur graphite » (v2, viewBox 480 × 600) : culasse, plaque et cylindre adaptateur,
   plateforme, débitmètre et son élément primaire, raccord, aspirateur ; capteurs de pression vers le FCU, USB vers le PC.
   Les pointillés [data-flux] filent dans le sens de l'air (inversé en échappement). Étiquettes en HTML, lisibles à toute taille. */
const ETIQUETTES_SYNO = [
  ['piece', 284, 70, ''], ['adaptateur', 212, 150, ''], ['plateforme', 312, 181, ''], ['debitmetre', 136, 276, 'fin'],
  ['capteurs', 214, 336, ''], ['fcu', 383, 257, 'milieu fort'], ['usb', 396, 356, 'doux'], ['pc', 389, 520, 'milieu'], ['aspirateur', 202, 524, ''],
];
const synoptique = (c) => html`<div class="plan syno-plan">
  <svg class="syno-svg" viewBox="0 0 480 600" aria-hidden="true">
    <defs>
      ${grillePlan('syno-grille')}${hachures('syno-hachure')}
      <linearGradient id="syno-bloc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26303A"/><stop offset="1" stop-color="#161C22"/></linearGradient>
      <linearGradient id="syno-tube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B4853"/><stop offset=".5" stop-color="#6F808C"/><stop offset="1" stop-color="#2C363F"/></linearGradient>
      <marker id="syno-fleche" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#BAD9EA"/></marker>
    </defs>
    <rect width="480" height="600" fill="url(#syno-grille)"/>
    <g class="syno-pieces">
      <rect x="70" y="40" width="200" height="74" fill="url(#syno-bloc)"/>
      <rect x="70" y="40" width="200" height="74" fill="url(#syno-hachure)"/>
      <path class="syno-conduit" d="M96 40C96 78 128 98 156 114H184C160 92 132 74 132 40Z"/>
      <rect x="110" y="114" width="120" height="8" fill="url(#syno-bloc)"/>
      <rect x="140" y="122" width="8" height="52" fill="url(#syno-tube)"/><rect x="192" y="122" width="8" height="52" fill="url(#syno-tube)"/>
      <rect x="40" y="174" width="110" height="14" fill="url(#syno-bloc)"/><rect x="190" y="174" width="110" height="14" fill="url(#syno-bloc)"/>
      <rect x="40" y="174" width="110" height="14" fill="url(#syno-hachure)"/><rect x="190" y="174" width="110" height="14" fill="url(#syno-hachure)"/>
      <rect x="146" y="188" width="6" height="196" fill="url(#syno-tube)"/><rect x="188" y="188" width="6" height="196" fill="url(#syno-tube)"/>
      <path d="M146 384H194L186 404H154Z" fill="url(#syno-bloc)"/>
      <rect x="194" y="228" width="10" height="4"/><rect x="194" y="264" width="10" height="4"/><rect x="194" y="302" width="10" height="4"/>
      <rect x="318" y="214" width="130" height="86" rx="10" fill="url(#syno-bloc)"/>
      <rect x="40" y="470" width="150" height="96" rx="18" fill="url(#syno-bloc)"/>
      <path d="M58 470V462H172V470"/>
      <circle cx="64" cy="572" r="8" fill="#0B0E11"/><circle cx="166" cy="572" r="8" fill="#0B0E11"/>
      <rect x="330" y="410" width="118" height="74" rx="6" fill="#10151A"/>
      <path d="M318 484H460L452 496H326Z" fill="url(#syno-bloc)"/>
    </g>
    <path class="syno-element" d="M152 282H164V288H152Z M176 282H188V288H176Z"/>
    <path class="syno-ecran" d="M340 470C360 466 372 450 386 438C400 428 420 424 438 422"/>
    <path class="syno-flexible-ext" d="M170 404C170 440 122 446 112 470"/>
    <path class="syno-flexible" d="M170 404C170 440 122 446 112 470"/>
    <path class="syno-tube syno-tube--rouge" d="M204 230C252 230 272 236 318 236"/>
    <path class="syno-tube syno-tube--bleu" d="M204 266C252 266 272 258 318 258"/>
    <path class="syno-tube syno-tube--bleu2" d="M204 304C252 304 272 280 318 280"/>
    <path class="syno-usb" d="M383 300V410"/>
    <path class="syno-flux" data-flux d="M114 0V34C114 76 136 98 166 116V400C166 436 126 444 114 470V540" pathLength="100"/>
    <path class="syno-flux syno-flux--2" data-flux d="M124 0V34C124 72 146 94 176 116V400C176 440 132 448 122 470V530" pathLength="100"/>
    <g class="syno-entree"><path d="M60 6V32" marker-end="url(#syno-fleche)"/></g>
  </svg>
  ${ETIQUETTES_SYNO.map(([k, x, y, cl]) => html`<span class="etiquette-plan${cl ? ' ' + cl.split(' ').map((v) => 'etiquette-plan--' + v).join(' ') : ''}" style="--x:${(x / 4.8).toFixed(2)}%;--y:${(y / 6).toFixed(2)}%">${c.t(`sf.syno.${k}`)}${k === 'debitmetre' ? html`<small>${c.t('sf.syno.element')}</small>` : ''}</span>`)}
</div>`;

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  const opt = (n, img, ids, vedette = false) => html`<li class="option-carte${vedette ? ' option-carte--vedette' : ''}">
    ${c.media({ nom: img, alt: A(img), classe: 'option-media photo-client', sizes: vedette ? '(max-width: 760px) 80vw, 46vw' : '(max-width: 760px) 80vw, 23vw' })}
    <div class="option-corps">
      <h3>${c.t(`sf.options.o${n}`)}</h3>
      <p>${c.t(`sf.options.o${n}d`)}</p>
      <p class="option-pied"><span class="prix" data-prix>${c.t(`sf.options.o${n}p`)}</span>${c.lien('tarifs', { params: `banc=sc1&options=${ids}`, classe: 'lien-fleche', texte: c.t('sf.options.ajouter') })}</p>
    </div>
  </li>`;
  return html`
<section class="ouv-scindee ouv-prix" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('sf.surtitre')}</p>
    <h1 data-anime="lettres">${c.tb('sf.titre')}</h1>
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
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.mesures.surtitre')}</p><h2 data-anime="lignes">${c.tb('sf.mesures.titre')}</h2><p class="chapeau" data-anime>${c.t('sf.mesures.chapeau')}</p></header>
    <dl class="tuiles" data-anime="cascade" data-visuel>
      ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => html`<div class="tuile"><dd>${c.t(`sf.mesures.m${n}`)}</dd><dt>${c.t(`sf.mesures.m${n}l`)}</dt></div>`)}
    </dl>
  </div>
</section>

<section class="syno" id="synoptique">
  <div class="conteneur syno-grille">
    <div class="syno-texte">
      <p class="surtitre" data-anime>${c.t('sf.syno.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('sf.syno.titre')}</h2><p class="chapeau" data-anime>${c.t('sf.syno.chapeau')}</p>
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
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.options.surtitre')}</p><h2 data-anime="lignes">${c.tb('sf.options.titre')}</h2><p class="chapeau" data-anime>${c.t('sf.options.chapeau')}</p></header>
    <div class="carrousel carrousel--options" data-carrousel>
      <div class="carrousel-tete carrousel-tete--telephone">
        <span class="carrousel-compte" data-carrousel-compte aria-hidden="true">01 / 05</span>
        <div class="carrousel-boutons">
          <button type="button" class="carrousel-bouton" data-carrousel-pas="-1" aria-label="${c.s('sf.options.precedent')}">←</button>
          <button type="button" class="carrousel-bouton" data-carrousel-pas="1" aria-label="${c.s('sf.options.suivant')}">→</button>
        </div>
      </div>
      <ul class="options-grille" data-carrousel-piste data-galerie data-anime="cascade" aria-label="${c.s('sf.options.surtitre')}">
        ${opt(1, 'opt-regulation-kit', 'fcu4', true)}
        ${opt(2, 'opt-pitot-lot', 'pitot')}
        ${opt(3, 'opt-inversion', 'croisement')}
        ${opt(4, 'opt-cylindre', 'adaptateur')}
        ${opt(5, 'opt-plateforme', 'plateforme')}
      </ul>
    </div>
  </div>
</section>

<section class="source-sf" id="source">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('sf.source.surtitre')}</p><h2 data-anime="lignes">${c.tb('sf.source.titre')}</h2><p class="chapeau" data-anime>${c.t('sf.source.chapeau')}</p></header>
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
      <h2 data-anime="lignes">${c.tb('sf.logiciel.titre')}</h2>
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
      <h2 data-anime="lignes">${c.tb('sf.unites.titre')}</h2>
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
    <header><p class="surtitre" data-anime>${c.t('sf.faq.surtitre')}</p><h2 data-anime="lignes">${c.tb('sf.faq.titre')}</h2></header>
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

<section class="appel fond-2" id="fin">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.tb('sf.fin.titre')}</h2>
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
