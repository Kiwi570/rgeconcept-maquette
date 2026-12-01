/* Accueil RG eConcept, direction « Banc de nuit » (v2).
   Ouverture : on lance un essai en maintenant la jauge (les filets d'air accélèrent, la pression monte, le débit
   se calcule). Puis les deux bancs, la coupe de culasse pilotée par le défilement, la vue éclatée du banc (module),
   les preuves (cinquante mesures, ateliers en carrousel), le logiciel, un mini-composeur et l'appel final.
   Les trois schémas (coupe, vue éclatée, synoptique de SmartFlow) partagent le même « plan technique sur graphite » :
   grille fine, traits glace de 1,5, volumes en dégradé, orange pour ce qui bouge, étiquettes HTML lisibles. */
import { html, brut } from '../../outils/gabarit.mjs';
import { grillePlan, hachures } from '../gabarits/plan.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture', css: ['vue-eclatee'] };

const fr = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');

/* Coupe de la culasse sur le banc (viewBox 600 × 480) : conduit d'admission, siège, soupape (groupe animé),
   plaque et cylindre adaptateur, prise de pression, filets d'air. Les repères numérotés sont en HTML (lisibles à toute taille). */
const REPERES_COUPE = [
  ['conduit', 118, 64], ['soupape', 318, 22], ['siege', 352, 226], ['cylindre', 400, 362], ['prise', 452, 286], ['aspiration', 300, 462],
];
const coupe = (c) => html`<div class="plan coupe-plan" data-visuel>
  <svg class="coupe" viewBox="0 0 600 480" role="img" aria-label="${c.s('accueil.principe.schemaAlt')}">
    <defs>
      ${grillePlan('coupe-grille')}${hachures('coupe-hachure')}
      <linearGradient id="coupe-bloc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26303A"/><stop offset="1" stop-color="#161C22"/></linearGradient>
      <linearGradient id="coupe-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E7C87"/><stop offset=".45" stop-color="#C3CDD4"/><stop offset="1" stop-color="#5A6772"/></linearGradient>
      <linearGradient id="coupe-conduit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#070A0C"/><stop offset="1" stop-color="#111820"/></linearGradient>
      <marker id="coupe-fleche" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#BAD9EA"/></marker>
    </defs>
    <rect class="plan-fond" width="600" height="480" fill="url(#coupe-grille)"/>
    <path class="coupe-bloc" d="M30 40H570V236H392Q378 236 370 244H210Q202 236 188 236H30Z" fill="url(#coupe-bloc)"/>
    <path class="coupe-hachure" d="M30 40H570V236H392Q378 236 370 244H210Q202 236 188 236H30Z" fill="url(#coupe-hachure)"/>
    <rect class="coupe-guide" x="279" y="40" width="22" height="64" fill="url(#coupe-bloc)"/>
    <path class="coupe-conduit" d="M30 78C170 78 250 92 296 150C312 172 318 204 318 244H262C262 212 256 186 240 166C206 126 150 118 30 118Z" fill="url(#coupe-conduit)"/>
    <path class="coupe-siege" d="M246 244H262V232Z M334 244H318V232Z"/>
    <rect class="coupe-plaque" x="160" y="244" width="260" height="12" fill="url(#coupe-bloc)"/>
    <rect class="coupe-plaque-h" x="160" y="244" width="260" height="12" fill="url(#coupe-hachure)"/>
    <path class="coupe-cylindre" d="M196 256H212V440H196Z M368 256H384V440H368Z" fill="url(#coupe-bloc)"/>
    <path class="coupe-cylindre-h" d="M196 256H212V440H196Z M368 256H384V440H368Z" fill="url(#coupe-hachure)"/>
    <rect class="coupe-alesage" x="212" y="256" width="156" height="184"/>
    <path class="coupe-prise" d="M384 296H452"/><circle class="coupe-prise-bout" cx="452" cy="296" r="5"/>
    <g class="coupe-airs">
      <path class="coupe-air" data-air d="${'M0 96C150 96 232 110 270 156C286 178 290 206 280 236C272 256 248 262 238 290C230 320 232 380 236 470'}" pathLength="100"/>
      <path class="coupe-air coupe-air--2" data-air d="${'M0 106C150 106 226 118 262 164C276 184 280 210 272 236C264 254 236 266 228 300C222 340 224 400 226 470'}" pathLength="100"/>
      <path class="coupe-air" data-air d="${'M0 86C160 86 250 98 290 146C306 168 312 200 308 236C312 256 336 264 344 292C350 322 350 390 346 470'}" pathLength="100"/>
      <path class="coupe-air coupe-air--2" data-air d="${'M0 100C160 100 244 112 282 160C296 180 300 210 300 236C304 258 326 270 332 300C338 340 336 400 334 470'}" pathLength="100"/>
    </g>
    <path class="coupe-entree" d="M4 132H64" marker-end="url(#coupe-fleche)"/>
    <path class="coupe-sortie" d="M300 444V474" marker-end="url(#coupe-fleche)"/>
    <g class="coupe-soupape" data-soupape transform="translate(0 28.8)">
      <rect x="272" y="6" width="36" height="7" rx="2"/>
      <rect x="286" y="10" width="8" height="216" rx="2"/>
      <path d="M286 222Q286 230 270 234L246 246V252H334V246L310 234Q294 230 294 222Z"/>
    </g>
    <g class="coupe-cote" aria-hidden="true"><path data-cote d="M356 246V274.8"/><path d="M350 246H362"/><path data-cote-bas d="M350 274.8H362"/></g>
  </svg>
  ${REPERES_COUPE.map(([k, x, y], i) => html`<span class="repere" style="--x:${(x / 6).toFixed(2)}%;--y:${(y / 4.8).toFixed(2)}%" aria-hidden="true"><b>${i + 1}</b><span>${c.t(`accueil.principe.${k}`)}</span></span>`)}
</div>
<ol class="reperes-liste" aria-label="${c.s('accueil.principe.schemaAlt')}">${REPERES_COUPE.map(([k], i) => html`<li><b>${i + 1}</b>${c.t(`accueil.principe.${k}`)}</li>`)}</ol>`;

/* Courbe débit / levée (forme illustrative : linéaire puis saturation, comme sur les relevés du site). */
const courbe = (c) => html`<svg class="courbe" viewBox="0 0 320 150" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
  <path class="courbe-axes" d="M30 10 V 126 H 312"/>
  <path class="courbe-grille" d="M30 97 H312 M30 68 H312 M30 39 H312 M100 10 V126 M170 10 V126 M240 10 V126"/>
  <path class="courbe-trace" data-courbe d="M30 126 C 70 112 110 84 150 58 C 180 40 205 30 235 26 C 262 23 288 24 312 26" pathLength="1"/>
  <circle class="courbe-point" data-courbe-point r="5" cx="312" cy="26"/>
  <text x="312" y="144" text-anchor="end">${c.t('accueil.principe.levee')} (${c.t('accueil.principe.mm')})</text>
  <text x="34" y="20">${c.t('accueil.principe.debit')}</text>
</svg>`;

/* Cinquante mesures : abscisse = numéro de mesure, ordonnée = débit autour de 83,8 CFM (σ 0,43).
   Écarts pseudo-aléatoires fixes (Box-Muller sur une suite déterministe), recalés pour que leur écart type vaille 0,43. */
function mesures() {
  let g = 7; const r = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  const z = Array.from({ length: 50 }, () => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r()));
  const m = z.reduce((a, b) => a + b, 0) / 50; const s = Math.sqrt(z.reduce((a, b) => a + (b - m) ** 2, 0) / 50);
  return z.map((v) => 83.8 + ((v - m) / s) * 0.43);
}
/* Version large (960 × 180) : une bande de relevé, les points à gauche, les repères dans une colonne à droite. */
const nuage = (c) => {
  const pts = mesures(); const y = (v) => 90 - (v - 83.8) * 58;
  return html`<svg class="nuage-svg" viewBox="0 0 960 180" aria-hidden="true">
  <rect class="nuage-bande" x="16" y="${(y(84.23)).toFixed(1)}" width="806" height="${(0.86 * 58).toFixed(1)}"/>
  <path class="nuage-moyenne" d="M16 90 H822"/>
  ${pts.map((v, i) => html`<circle class="nuage-pt" data-i="${i}" cx="${(28 + i * 16).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5"/>`)}
  <text class="nuage-txt" x="842" y="86">${c.t('accueil.repetabilite.moyenneCourt')}</text>
  <text class="nuage-txt" x="842" y="106">83,8 CFM</text>
  <text class="nuage-txt nuage-txt--doux" x="842" y="${(y(84.23) - 8).toFixed(1)}">±1 σ</text>
  <text class="nuage-txt nuage-txt--doux" x="16" y="172">1</text><text class="nuage-txt nuage-txt--doux" x="822" y="172" text-anchor="end">50 ${c.t('accueil.repetabilite.mesures')}</text>
</svg>`;
};

/* Banc SmartFlow en vue éclatée (module vue-eclatee) : cinq étages, de la culasse à l'aspirateur.
   Chaque pièce porte son propre filet d'air (data-air-piece), qui suit la pièce quand elle s'écarte. */
const eclate = (c) => html`<svg class="vec__svg" viewBox="0 0 640 560" data-etiquettes="420" aria-hidden="true" focusable="false">
  <defs>
    ${grillePlan('vec-grille')}
    <linearGradient id="vec-dessus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5D6E7A"/><stop offset="1" stop-color="#34414B"/></linearGradient>
    <linearGradient id="vec-flanc-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E3943"/><stop offset="1" stop-color="#46545F"/></linearGradient>
    <linearGradient id="vec-flanc-d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#26303A"/><stop offset="1" stop-color="#1A2128"/></linearGradient>
  </defs>
  <rect class="plan-fond" x="-40" y="-20" width="720" height="600" fill="url(#vec-grille)"/>
  <g class="vec__piece" data-piece="5" data-ancre="345 450"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M206 452 V 476 A24 12 0 0 0 254 476 V 452 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M240 466 H 318 V 494 H 240 Z"/>
    <ellipse class="vec__dessus" cx="318" cy="480" rx="7" ry="14"/>
    <ellipse class="vec__creux" cx="318" cy="480" rx="4" ry="9"/>
    <ellipse class="vec__dessus" cx="230" cy="452" rx="24" ry="12"/>
    <path class="vec__air" data-air-piece d="M230 446 V 470 Q 232 480 250 480 H 334" pathLength="100"/>
  </g></g>
  <g class="vec__piece" data-piece="4" data-ancre="260 327"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M206 312 V 452 A24 12 0 0 0 230 464 V 324 A24 12 0 0 1 206 312 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M254 312 V 452 A24 12 0 0 1 230 464 V 324 A24 12 0 0 0 254 312 Z"/>
    <path class="vec__detail vec__detail--accent" d="M206 380 A24 12 0 0 0 254 380 M206 396 A24 12 0 0 0 254 396"/>
    <path class="vec__detail vec__detail--tirets" d="M218 330 V 446 M242 330 V 446"/>
    <ellipse class="vec__dessus" cx="230" cy="312" rx="24" ry="12"/>
    <ellipse class="vec__creux" cx="230" cy="312" rx="15" ry="7.5"/>
    <path class="vec__air" data-air-piece d="M230 312 V 452" pathLength="100"/>
  </g></g>
  <g class="vec__piece" data-piece="3" data-ancre="380 250"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <polygon class="vec__flanc vec__flanc--g" points="90 305 230 375 230 385 90 315"/>
    <polygon class="vec__flanc vec__flanc--d" points="230 375 370 305 370 315 230 385"/>
    <polygon class="vec__dessus" points="230 235 370 305 230 375 90 305"/>
    <ellipse class="vec__creux" cx="230" cy="305" rx="27" ry="13.5"/>
    <path class="vec__detail" d="M120 305 L230 250 M340 305 L230 360"/>
    <path class="vec__air" data-air-piece d="M230 296 V 316" pathLength="100"/>
  </g></g>
  <g class="vec__piece" data-piece="2" data-ancre="272 190"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M196 247 V 298 A34 17 0 0 0 230 315 V 264 A34 17 0 0 1 196 247 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M264 247 V 298 A34 17 0 0 1 230 315 V 264 A34 17 0 0 0 264 247 Z"/>
    <ellipse class="vec__dessus" cx="230" cy="247" rx="34" ry="17"/>
    <ellipse class="vec__creux" cx="230" cy="247" rx="27" ry="13.5"/>
    <path class="vec__air" data-air-piece d="M222 244 V 306 M238 244 V 306" pathLength="100"/>
  </g></g>
  <g class="vec__piece" data-piece="1" data-ancre="330 149"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <polygon class="vec__flanc vec__flanc--g" points="150 235 230 275 230 283 150 243"/>
    <polygon class="vec__flanc vec__flanc--d" points="230 275 310 235 310 243 230 283"/>
    <polygon class="vec__dessus" points="230 195 310 235 230 275 150 235"/>
    <ellipse class="vec__creux" cx="230" cy="235" rx="30" ry="15"/>
    <circle class="vec__creux" cx="180" cy="235" r="3"/><circle class="vec__creux" cx="280" cy="235" r="3"/><circle class="vec__creux" cx="230" cy="210" r="3"/><circle class="vec__creux" cx="230" cy="260" r="3"/>
    <path class="vec__air" data-air-piece d="M222 180 V 246 M238 180 V 246" pathLength="100"/>
  </g></g>
</svg>`;

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  const T = c.donnees.tarifs.articles;
  const art = (id) => T.find((a) => a.id === id);
  const prix = (id) => art(id).prix;
  /* Mini-composeur : bases et options les plus demandées, avec les prix de la liste. */
  const bases = [['sc1', art('sc1').nom, prix('sc1')], ['ac1', art('ac1').nom, prix('ac1')], ['deux', c.s('accueil.tarifs.deux'), prix('sc1') + prix('ac1')]];
  const options = [['fcu4', ['sc1', 'deux']], ['pitot', ['sc1', 'deux']], ['plateforme', ['sc1', 'deux']], ['rail', ['ac1', 'deux']], ['paliers', ['ac1', 'deux']]];
  const ateliers = c.donnees.ateliers;
  return html`
<section class="hero" id="debut" data-plein-ecran>
  ${c.media({ nom: 'grok/accueil-ouverture', alt: A('grok/accueil-ouverture'), cadrage: '74% 50%', cadrageMobile: '50% 72%', priorite: true, classe: 'hero-media', sizes: '100vw' })}
  <canvas class="hero-filets" data-effet="filets-air" data-visuel aria-hidden="true" data-audit-ignorer></canvas>
  <div class="hero-contenu conteneur">
    <p class="surtitre hero-surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('accueil.hero.titre1')}</span></span> <span class="hl-m"><span class="hl">${c.t('accueil.hero.titre2')}</span></span> <span class="hl-m"><span class="hl"><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="hero-texte masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      ${c.lien('tarifs', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour masque-ecran-tres-bas" href="#principe" data-survol="magnetique">${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="hero-info" data-info-cle data-anime="gsap"><span class="point-vif" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="essai" data-essai>
    <div class="essai-fiche" aria-hidden="true">
      <p class="essai-etat" data-essai-etat>${c.t('accueil.hero.essaiInvite')}</p>
      <p class="essai-debit"><span class="essai-l">${c.t('accueil.hero.essaiDebit')}</span><b data-essai-debit>0,0</b><span class="essai-u">CFM</span></p>
      <svg class="essai-courbe" viewBox="0 0 160 60" aria-hidden="true">
        <path class="essai-axes" d="M6 4V54H156"/>
        <path class="essai-guide" d="${(() => { const p = []; for (let i = 0; i <= 28; i++) p.push(`${(6 + (i / 28) * 150).toFixed(1)} ${(54 - Math.sqrt(i / 28) * 46).toFixed(1)}`); return 'M' + p.join(' L'); })()}"/>
        <path class="essai-trace" data-essai-trace d="M6 54"/>
        <circle class="essai-point" data-essai-point cx="6" cy="54" r="3.5"/>
      </svg>
      <p class="essai-mention">${c.t('accueil.hero.essaiMention')}</p>
    </div>
    <button type="button" class="jauge" data-iris-centre="disque" data-effet="jauge" data-grille="manipuler" data-essai-bouton aria-label="${c.s('accueil.hero.jaugeAlt')}" data-en-cours="${c.s('accueil.hero.essaiEnCours')}" data-retombe="${c.s('accueil.hero.essaiRetombe')}" data-fini="${c.s('accueil.hero.essaiFini')}">
      <span class="jauge-anneau" aria-hidden="true"></span>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle class="jauge-fond" cx="100" cy="100" r="84"/>
        <circle class="jauge-arc" data-jauge-arc cx="100" cy="100" r="84" pathLength="100"/>
        <g class="jauge-graduations">${Array.from({ length: 21 }, (_, i) => { const a = (-210 + i * 12) * Math.PI / 180; const r1 = i % 5 ? 70 : 64; return brut(`<line x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(100 + Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * 76).toFixed(1)}" y2="${(100 + Math.sin(a) * 76).toFixed(1)}"/>`); })}</g>
      </svg>
      <span class="jauge-texte" aria-hidden="true"><b class="jauge-valeur" data-jauge-valeur>${c.t('accueil.hero.jaugeValeur')}</b><span class="jauge-unite">${c.t('accueil.hero.jaugeUnite')}</span></span>
    </button>
    <p class="visuellement-cache" aria-live="polite" data-essai-annonce></p>
  </div>
</section>

<section class="bancs fond-2" id="bancs">
  <div class="conteneur">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accueil.bancs.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.bancs.titre')}</h2>
      <p class="chapeau" data-anime>${c.t('accueil.bancs.chapeau')}</p>
    </header>
    <div class="bancs-grille" data-anime="cascade">
      <article class="banc-carte" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'sf-fcu', alt: A('sf-fcu'), cadrage: '50% 45%', classe: 'banc-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
        <div class="banc-corps">
          <p class="banc-type">${c.t('accueil.bancs.flowType')}</p>
          <h3>${c.t('accueil.bancs.flowNom')}</h3>
          <p>${c.t('accueil.bancs.flowTexte')}</p>
          <dl class="specs">
            <div><dt>${c.t('accueil.bancs.flowS1l')}</dt><dd>${c.t('accueil.bancs.flowS1')}</dd></div>
            <div><dt>${c.t('accueil.bancs.flowS2l')}</dt><dd>${c.t('accueil.bancs.flowS2')}</dd></div>
            <div><dt>${c.t('accueil.bancs.flowS3l')}</dt><dd>${c.t('accueil.bancs.flowS3')}</dd></div>
          </dl>
          <p class="banc-pied"><span class="prix" data-prix><span data-compteur="${prix('sc1')}">${fr(prix('sc1'))}</span> ${c.t('accueil.bancs.euros')}</span>${c.lien('smartflow', { classe: 'lien-fleche', texte: c.t('accueil.bancs.flowLien') })}</p>
        </div>
      </article>
      <article class="banc-carte" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'sc-banc', alt: A('sc-banc'), cadrage: '50% 55%', classe: 'banc-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
        <div class="banc-corps">
          <p class="banc-type">${c.t('accueil.bancs.camsType')}</p>
          <h3>${c.t('accueil.bancs.camsNom')}</h3>
          <p>${c.t('accueil.bancs.camsTexte')}</p>
          <dl class="specs">
            <div><dt>${c.t('accueil.bancs.camsS1l')}</dt><dd>${c.t('accueil.bancs.camsS1')}</dd></div>
            <div><dt>${c.t('accueil.bancs.camsS2l')}</dt><dd>${c.t('accueil.bancs.camsS2')}</dd></div>
            <div><dt>${c.t('accueil.bancs.camsS3l')}</dt><dd>${c.t('accueil.bancs.camsS3')}</dd></div>
          </dl>
          <p class="banc-pied"><span class="prix" data-prix><span data-compteur="${prix('ac1')}">${fr(prix('ac1'))}</span> ${c.t('accueil.bancs.euros')}</span>${c.lien('smartcams', { classe: 'lien-fleche', texte: c.t('accueil.bancs.camsLien') })}</p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="principe" id="principe" data-scene data-effet="levee">
  <div class="principe-cadre conteneur" data-collant>
    <div class="principe-texte">
      <p class="surtitre">${c.t('accueil.principe.surtitre')}</p>
      <h2 class="principe-titre">${c.tb('accueil.principe.titre')}</h2>
      <ol class="etapes">
        <li data-etape="0"><strong>${c.t('accueil.principe.e1t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e1')}</span></li>
        <li data-etape="1"><strong>${c.t('accueil.principe.e2t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e2')}</span></li>
        <li data-etape="2"><strong>${c.t('accueil.principe.e3t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e3')}</span></li>
      </ol>
    </div>
    <div class="principe-visuel">
      ${coupe(c)}
      <div class="principe-bas">
        <p class="lecture-levee"><span>${c.t('accueil.principe.levee')}</span> <b data-levee>12,0</b> <span>${c.t('accueil.principe.mm')}</span></p>
        <div class="principe-courbe"><p class="petit-titre">${c.t('accueil.principe.courbe')}</p>${courbe(c)}</div>
      </div>
      <p class="mention">${c.t('accueil.principe.illustratif')}</p>
    </div>
  </div>
</section>

<section class="vec plan-technique fond-2" id="kit" data-module="vue-eclatee" data-epingle aria-labelledby="vec-titre">
  <div class="vec__cadre conteneur">
    <div class="vec__tete">
      <p class="surtitre">${c.t('accueil.kit.surtitre')}</p>
      <h2 class="vec__titre" id="vec-titre">${c.tb('accueil.kit.titre')}</h2>
      <p class="vec__intro masque-ecran-bas">${c.t('accueil.kit.intro')}</p>
    </div>
    <div class="vec__scene">
      <div class="vec__plan" data-visuel data-effet="eclate">
        ${eclate(c)}
        <p class="vec__mention">${c.t('accueil.kit.mention')}</p>
      </div>
    </div>
    <div class="vec__pieces">
      <p class="vec__liste-titre surtitre" id="vec-liste">${c.t('accueil.kit.liste')}</p>
      <ol class="vec__liste" aria-labelledby="vec-liste">
        ${[1, 2, 3, 4, 5].map((n) => html`<li><button type="button" class="vec__legende" data-piece="${n}" aria-pressed="false"><span class="vec__num">0${n}</span><span class="vec__nom">${c.t(`accueil.kit.p${n}`)}</span><small class="vec__prix">${c.t(`accueil.kit.p${n}d`)}</small></button></li>`)}
      </ol>
      <p class="vec__aussi">${c.t('accueil.kit.aussi')}</p>
    </div>
  </div>
</section>

<section class="preuves" id="preuves">
  <div class="conteneur">
    <div class="preuves-haut">
      <header class="tete-section">
        <p class="surtitre" data-anime>${c.t('accueil.preuves.surtitre')}</p>
        <h2 data-anime="lignes">${c.tb('accueil.preuves.titre')}</h2>
        <p class="chapeau" data-anime>${c.t('accueil.preuves.chapeau')}</p>
      </header>
      <div class="preuves-declaration">
        <p class="preuves-chiffre" data-anime="lettres">${c.t('accueil.repetabilite.chiffre')}<small>${c.t('accueil.repetabilite.unite')}</small></p>
        <p class="preuves-legende" data-anime>${c.t('accueil.preuves.chiffreLegende')}</p>
        <blockquote class="citation-courte" data-anime><p>«&nbsp;${c.t('accueil.repetabilite.citation')}&nbsp;»</p><footer>${c.t('accueil.repetabilite.auteur')}</footer></blockquote>
      </div>
    </div>
    <div class="preuves-panneau">
      ${c.media({ nom: 'grok/accueil-etalon', alt: A('grok/accueil-etalon'), cadrage: '78% 50%', cadrageMobile: '50% 70%', classe: 'preuves-fond', sizes: '(max-width: 1300px) 100vw, 1240px', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      <figure class="nuage" data-effet="cinquante-mesures" data-visuel>
        ${nuage(c)}
        <p class="nuage-cles" aria-hidden="true">${c.t('accueil.repetabilite.moyenne')} · ±1 σ · 50 ${c.t('accueil.repetabilite.mesures')}</p>
        <figcaption>${c.t('accueil.repetabilite.legende')}</figcaption>
      </figure>
    </div>
    <div class="carrousel" data-carrousel>
      <div class="carrousel-tete">
        <p class="petit-titre" id="ateliers-titre">${c.t('accueil.preuves.carrousel')}</p>
        <div class="carrousel-boutons">
          <span class="carrousel-compte" data-carrousel-compte aria-hidden="true">01 / 0${ateliers.length}</span>
          <button type="button" class="carrousel-bouton" data-carrousel-pas="-1" aria-label="${c.s('accueil.preuves.precedent')}">←</button>
          <button type="button" class="carrousel-bouton" data-carrousel-pas="1" aria-label="${c.s('accueil.preuves.suivant')}">→</button>
          ${c.lien('realisations', { classe: 'lien-fleche carrousel-lien', texte: c.t('accueil.preuves.lien') })}
        </div>
      </div>
      <ul class="carrousel-piste" data-carrousel-piste data-galerie tabindex="0" aria-labelledby="ateliers-titre" data-anime="cascade">
        ${ateliers.map((a, i) => {
          const cit = a.citations[0];
          return html`<li class="atelier-carte">
          <p class="atelier-num"><b>0${i + 1}</b><span>${a.ville} (${a.cp.slice(0, 2)})</span></p>
          <h3>${a.nom}</h3>
          ${cit ? html`<blockquote class="atelier-citation"><p>«&nbsp;${cit.texte}&nbsp;»</p><footer>${cit.auteur}</footer></blockquote>` : html`<p class="atelier-config-grand">${a.config[0]}</p>`}
          <p class="atelier-config">${cit ? a.config[0] : (a.config[1] || '')}</p>
        </li>`;
        })}
      </ul>
    </div>
  </div>
</section>

<section class="logiciel fond-2" id="logiciel">
  <div class="conteneur logiciel-grille">
    <div class="logiciel-texte">
      <p class="surtitre" data-anime>${c.t('accueil.logiciel.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.logiciel.titre')}</h2>
      <p data-anime>${c.t('accueil.logiciel.texte')}</p>
      <ul class="liste-coches" data-anime="cascade">
        <li>${c.t('accueil.logiciel.f1')}</li><li>${c.t('accueil.logiciel.f2')}</li><li>${c.t('accueil.logiciel.f3')}</li><li>${c.t('accueil.logiciel.f4')}</li><li>${c.t('accueil.logiciel.f5')}</li>
      </ul>
      <p data-anime>${c.lien('smartflow', { ancre: 'logiciel', classe: 'lien-fleche', texte: c.t('accueil.logiciel.lien') })}</p>
    </div>
    <figure class="ecran-logiciel" data-effet="tubes" data-visuel>
      <div class="ecran-barre"><span class="ecran-logo">RG eConcept</span><span class="ecran-nom">${c.t('accueil.logiciel.ecranTitre')}</span></div>
      <div class="ecran-corps">
        <div class="tubes" aria-hidden="true">${[0.62, 0.84, 0.48, 0.71, 0.36].map((v, i) => html`<span class="tube" style="--v:${v};--i:${i}"><i></i></span>`)}</div>
        <dl class="ecran-mesures">
          <div><dt>${c.t('accueil.logiciel.ecranPression')}</dt><dd><b data-compteur="26.3">26,3</b> hPa</dd></div>
          <div><dt>${c.t('accueil.logiciel.ecranPressionDebit')}</dt><dd><b data-compteur="37.2">37,2</b> hPa</dd></div>
          <div class="ecran-mesure-cle"><dt>${c.t('accueil.logiciel.ecranDebit')}</dt><dd><b data-compteur="67.1">67,1</b> CFM</dd></div>
        </dl>
        <svg class="ecran-courbes" viewBox="0 0 300 110" aria-hidden="true" data-fx="trace">
          <path d="M6 104 C 60 90 110 60 160 40 C 200 26 240 22 294 20" data-fx-trait/>
          <path d="M6 104 C 60 96 110 74 160 58 C 200 46 240 42 294 40" data-fx-trait/>
          <path d="M6 104 C 60 100 110 86 160 76 C 200 68 240 64 294 62" data-fx-trait/>
        </svg>
      </div>
      <figcaption>${c.t('accueil.logiciel.ecranMention')}</figcaption>
    </figure>
  </div>
</section>

<section class="mini-tarifs theme-clair" id="tarifs">
  <div class="conteneur mini-grille">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accueil.tarifs.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.tarifs.titre')}</h2>
      <p class="chapeau" data-anime>${c.t('accueil.tarifs.texte')}</p>
      <p class="note" data-anime>${c.t('accueil.tarifs.options')} · ${c.t('accueil.tarifs.note')}</p>
    </header>
    <form class="mini" data-mini-composeur data-visuel data-anime onsubmit="return false">
      <fieldset class="mini-bases">
        <legend class="petit-titre">${c.t('accueil.tarifs.base')}</legend>
        ${bases.map(([id, nom, p], i) => html`<label class="mini-base" data-superpose><input type="radio" name="mini-base" value="${id}" data-prix-base="${p}"${i === 0 ? brut(' checked') : ''}><span><b>${nom}</b><small class="prix">${fr(p)} €</small></span></label>`)}
      </fieldset>
      <fieldset class="mini-options">
        <legend class="petit-titre">${c.t('accueil.tarifs.optionsTitre')}</legend>
        ${options.map(([id, avec]) => html`<label class="mini-option" data-avec="${avec.join(' ')}"${avec.includes('sc1') ? '' : brut(' hidden')}><input type="checkbox" name="mini-options" value="${id}" data-prix-option="${prix(id)}"><span class="mini-coche" aria-hidden="true"></span><span class="mini-nom"><b>${art(id).nom}</b><small>${art(id).detail}</small></span><span class="prix">+ ${fr(prix(id))} €</span></label>`)}
      </fieldset>
      <div class="mini-pied">
        <p class="mini-total"><span class="petit-titre">${c.t('accueil.tarifs.total')}</span><b data-prix><span data-mini-total>${fr(prix('sc1'))}</span> €</b></p>
        <p class="mini-actions">
          ${c.lien('tarifs', { params: 'banc=sc1', classe: 'bouton', texte: c.t('accueil.tarifs.detail'), attrs: 'data-mini-lien data-survol="magnetique"' })}
          ${c.lien('contact', { ancre: 'devis', params: 'sujet=devis', classe: 'bouton bouton--contour', texte: c.t('accueil.tarifs.devis'), attrs: 'data-mini-devis' })}
        </p>
      </div>
    </form>
  </div>
</section>

<section class="fin" id="fin">
  ${c.media({ nom: 'grok/accueil-appel', alt: A('grok/accueil-appel'), cadrage: '78% 50%', cadrageMobile: '50% 72%', classe: 'fin-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur fin-contenu">
    <h2 data-anime="lignes">${c.tb('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.fin.devis'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('accueil.fin.appeler')}</a>
    </p>
  </div>
</section>
`;
};
