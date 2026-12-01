/* Accueil RG eConcept, direction « Banc de nuit » : filets d'air aspirés dans le conduit (ouverture),
   soupape et courbe pilotées par le défilement, cinquante mesures, vue éclatée du banc (module), aspirateur,
   logiciel redessiné, ateliers clients, tarifs de départ, appel final. Chaque section a un effet au défilement. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture', css: ['vue-eclatee'] };

const fr = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');

/* Coupe de la culasse sur le banc : conduit d'admission, siège, soupape (groupe animé), cylindre adaptateur. */
const coupe = (c) => html`<svg class="coupe" viewBox="0 0 520 460" role="img" aria-label="${c.s('accueil.principe.schemaAlt')}">
  <defs>
    <linearGradient id="coupe-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A434B"/><stop offset="1" stop-color="#242A30"/></linearGradient>
    <pattern id="coupe-hachure" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10" stroke="#55616B" stroke-width="1"/></pattern>
  </defs>
  <path class="coupe-bloc" d="M24 40 H496 V214 H346 Q330 214 322 226 L318 234 H202 L198 226 Q190 214 174 214 H24 Z" fill="url(#coupe-alu)"/>
  <path class="coupe-bloc-h" d="M24 40 H496 V214 H346 Q330 214 322 226 L318 234 H202 L198 226 Q190 214 174 214 H24 Z" fill="url(#coupe-hachure)" opacity=".35"/>
  <path class="coupe-conduit" d="M24 92 C 130 92 190 104 226 150 C 240 168 246 196 248 214 L 272 214 C 270 186 262 154 240 128 C 200 82 130 70 24 70 Z"/>
  <path class="coupe-air" data-air d="M10 81 C 128 82 192 98 230 142 C 248 164 256 192 258 230 L 260 300 C 262 340 264 380 266 440" pathLength="100"/>
  <path class="coupe-air coupe-air--2" data-air d="M10 76 C 140 76 200 94 236 136 C 252 158 262 188 264 226 L 268 300 C 272 350 276 390 282 440" pathLength="100"/>
  <path class="coupe-air coupe-air--3" data-air d="M10 87 C 120 88 186 104 224 148 C 242 172 250 198 252 232 L 250 300 C 248 340 244 380 240 440" pathLength="100"/>
  <g class="coupe-soupape" data-soupape transform="translate(0 26.4)">
    <rect x="256" y="10" width="8" height="196" rx="2"/>
    <path d="M222 216 Q 240 206 256 204 H264 Q 280 206 298 216 L 296 222 H 224 Z"/>
  </g>
  <path class="coupe-siege" d="M218 214 H 246 L 240 222 Z M302 214 H 274 L 280 222 Z"/>
  <rect class="coupe-cylindre" x="190" y="234" width="140" height="190" rx="4"/>
  <rect class="coupe-cylindre-int" x="202" y="234" width="116" height="190"/>
  <path class="coupe-cote" d="M370 214 V 214" data-cote/>
  <g class="coupe-legendes" aria-hidden="true">
    <text x="36" y="62">${c.t('accueil.principe.entree')}</text>
    <text x="350" y="300">${c.t('accueil.principe.levee')}</text>
  </g>
</svg>`;

/* Courbe débit / levée (forme illustrative : linéaire puis saturation, comme sur les relevés du site). */
const courbe = (c) => html`<svg class="courbe" viewBox="0 0 320 150" aria-hidden="true">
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
const nuage = (c) => {
  const pts = mesures(); const y = (v) => 150 - (v - 83.8) * 70; /* 1 CFM = 70 unités */
  return html`<svg class="nuage-svg" viewBox="0 0 520 300" aria-hidden="true">
  <rect class="nuage-bande" x="20" y="${(y(84.23)).toFixed(1)}" width="480" height="${(0.86 * 70).toFixed(1)}"/>
  <path class="nuage-moyenne" d="M20 150 H500"/>
  ${pts.map((v, i) => html`<circle class="nuage-pt" data-i="${i}" cx="${(28 + i * 9.6).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.2"/>`)}
  <text class="nuage-txt" x="500" y="142" text-anchor="end">${c.t('accueil.repetabilite.moyenne')}</text>
  <text class="nuage-txt nuage-txt--doux" x="500" y="${(y(84.23) - 8).toFixed(1)}" text-anchor="end">${c.t('accueil.repetabilite.ecart')}</text>
  <text class="nuage-txt nuage-txt--doux" x="20" y="292">1</text><text class="nuage-txt nuage-txt--doux" x="500" y="292" text-anchor="end">50 ${c.t('accueil.repetabilite.mesures')}</text>
</svg>`;
};

/* Banc SmartFlow en vue éclatée (module vue-eclatee) : cinq étages, de la culasse à l'aspirateur. */
const eclate = (c) => html`<svg class="vec__svg" viewBox="0 0 640 560" data-etiquettes="432" aria-hidden="true" focusable="false">
  <g class="vec__piece" data-piece="5" data-ancre="345 450"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M206 452 V 476 A24 12 0 0 0 254 476 V 452 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M240 466 H 318 V 494 H 240 Z"/>
    <ellipse class="vec__dessus" cx="318" cy="480" rx="7" ry="14"/>
    <ellipse class="vec__creux" cx="318" cy="480" rx="4" ry="9"/>
    <ellipse class="vec__dessus" cx="230" cy="452" rx="24" ry="12"/>
  </g></g>
  <g class="vec__piece" data-piece="4" data-ancre="260 327"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M206 312 V 452 A24 12 0 0 0 230 464 V 324 A24 12 0 0 1 206 312 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M254 312 V 452 A24 12 0 0 1 230 464 V 324 A24 12 0 0 0 254 312 Z"/>
    <path class="vec__detail" d="M206 380 A24 12 0 0 0 254 380 M206 396 A24 12 0 0 0 254 396"/>
    <path class="vec__detail vec__detail--tirets" d="M218 330 V 446 M242 330 V 446"/>
    <ellipse class="vec__dessus" cx="230" cy="312" rx="24" ry="12"/>
    <ellipse class="vec__creux" cx="230" cy="312" rx="15" ry="7.5"/>
  </g></g>
  <g class="vec__piece" data-piece="3" data-ancre="405 236"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <polygon class="vec__flanc vec__flanc--g" points="90 305 230 375 230 385 90 315"/>
    <polygon class="vec__flanc vec__flanc--d" points="230 375 370 305 370 315 230 385"/>
    <polygon class="vec__dessus" points="230 235 370 305 230 375 90 305"/>
    <ellipse class="vec__creux" cx="230" cy="305" rx="27" ry="13.5"/>
    <path class="vec__detail" d="M120 305 L230 250 M340 305 L230 360"/>
  </g></g>
  <g class="vec__piece" data-piece="2" data-ancre="272 190"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <path class="vec__flanc vec__flanc--g" d="M196 247 V 298 A34 17 0 0 0 230 315 V 264 A34 17 0 0 1 196 247 Z"/>
    <path class="vec__flanc vec__flanc--d" d="M264 247 V 298 A34 17 0 0 1 230 315 V 264 A34 17 0 0 0 264 247 Z"/>
    <ellipse class="vec__dessus" cx="230" cy="247" rx="34" ry="17"/>
    <ellipse class="vec__creux" cx="230" cy="247" rx="27" ry="13.5"/>
  </g></g>
  <g class="vec__piece" data-piece="1" data-ancre="330 149"><g transform="translate(230 280) scale(1.25) translate(-230 -344)">
    <polygon class="vec__flanc vec__flanc--g" points="150 235 230 275 230 283 150 243"/>
    <polygon class="vec__flanc vec__flanc--d" points="230 275 310 235 310 243 230 283"/>
    <polygon class="vec__dessus" points="230 195 310 235 230 275 150 235"/>
    <ellipse class="vec__creux" cx="230" cy="235" rx="30" ry="15"/>
    <circle class="vec__creux" cx="180" cy="235" r="3"/><circle class="vec__creux" cx="280" cy="235" r="3"/><circle class="vec__creux" cx="230" cy="210" r="3"/><circle class="vec__creux" cx="230" cy="260" r="3"/>
  </g></g>
</svg>`;

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  const T = c.donnees.tarifs.articles;
  const prix = (id) => T.find((a) => a.id === id).prix;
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
  <div class="jauge" data-iris-centre="disque" data-effet="jauge" role="img" aria-label="${c.s('accueil.hero.jaugeAlt')}">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle class="jauge-fond" cx="100" cy="100" r="84"/>
      <circle class="jauge-arc" data-jauge-arc cx="100" cy="100" r="84" pathLength="100"/>
      <g class="jauge-graduations">${Array.from({ length: 21 }, (_, i) => { const a = (-210 + i * 12) * Math.PI / 180; const r1 = i % 5 ? 70 : 64; return brut(`<line x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(100 + Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * 76).toFixed(1)}" y2="${(100 + Math.sin(a) * 76).toFixed(1)}"/>`); })}</g>
    </svg>
    <span class="jauge-texte"><b class="jauge-valeur" data-jauge-valeur>${c.t('accueil.hero.jaugeValeur')}</b><span class="jauge-unite">${c.t('accueil.hero.jaugeUnite')}</span><span class="jauge-legende">${c.t('accueil.hero.jaugeLegende')}</span></span>
  </div>
</section>

<section class="bancs fond-2" id="bancs">
  <div class="conteneur">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accueil.bancs.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.bancs.titre')}</h2>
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
      <h2 class="principe-titre">${c.t('accueil.principe.titre')}</h2>
      <ol class="etapes">
        <li data-etape="0"><strong>${c.t('accueil.principe.e1t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e1')}</span></li>
        <li data-etape="1"><strong>${c.t('accueil.principe.e2t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e2')}</span></li>
        <li data-etape="2"><strong>${c.t('accueil.principe.e3t')}</strong><span class="masque-ecran-bas">${c.t('accueil.principe.e3')}</span></li>
      </ol>
    </div>
    <div class="principe-visuel" data-visuel>
      ${coupe(c)}
      <div class="principe-bas">
        <p class="lecture-levee"><span>${c.t('accueil.principe.levee')}</span> <b data-levee>12,0</b> <span>${c.t('accueil.principe.mm')}</span></p>
        <div class="principe-courbe"><p class="petit-titre">${c.t('accueil.principe.courbe')}</p>${courbe(c)}</div>
      </div>
      <p class="mention">${c.t('accueil.principe.illustratif')}</p>
    </div>
  </div>
</section>

<section class="repet" id="repetabilite">
  ${c.media({ nom: 'grok/accueil-etalon', alt: A('grok/accueil-etalon'), cadrage: '78% 50%', cadrageMobile: '50% 70%', classe: 'repet-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur repet-grille">
    <div class="repet-texte">
      <p class="surtitre" data-anime>${c.t('accueil.repetabilite.surtitre')}</p>
      <p class="repet-chiffre" data-anime="lettres">${c.t('accueil.repetabilite.chiffre')}<small>${c.t('accueil.repetabilite.unite')}</small></p>
      <h2 data-anime="lignes">${c.t('accueil.repetabilite.titre')}</h2>
      <p data-anime>${c.t('accueil.repetabilite.texte')}</p>
      <blockquote class="citation-courte" data-anime><p>«&nbsp;${c.t('accueil.repetabilite.citation')}&nbsp;»</p><footer>${c.t('accueil.repetabilite.auteur')}</footer></blockquote>
    </div>
    <figure class="nuage" data-effet="cinquante-mesures" data-visuel>
      ${nuage(c)}
      <figcaption>${c.t('accueil.repetabilite.legende')}</figcaption>
    </figure>
  </div>
</section>

<section class="vec theme-clair" id="kit" data-module="vue-eclatee" data-epingle aria-labelledby="vec-titre">
  <div class="vec__cadre conteneur">
    <div class="vec__tete">
      <p class="surtitre">${c.t('accueil.kit.surtitre')}</p>
      <h2 class="vec__titre" id="vec-titre">${c.t('accueil.kit.titre')}</h2>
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

<section class="logiciel" id="logiciel">
  <div class="conteneur logiciel-grille">
    <div class="logiciel-texte">
      <p class="surtitre" data-anime>${c.t('accueil.logiciel.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.logiciel.titre')}</h2>
      <p data-anime>${c.t('accueil.logiciel.texte')}</p>
      <ul class="liste-coches" data-anime="cascade">
        <li>${c.t('accueil.logiciel.f1')}</li><li>${c.t('accueil.logiciel.f2')}</li><li>${c.t('accueil.logiciel.f3')}</li><li>${c.t('accueil.logiciel.f4')}</li><li>${c.t('accueil.logiciel.f5')}</li>
      </ul>
      <p data-anime>${c.lien('smartflow', { ancre: 'logiciel', classe: 'lien-fleche', texte: c.t('accueil.logiciel.lien') })}</p>
    </div>
    <figure class="ecran" data-effet="tubes" data-visuel>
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

<section class="ateliers fond-2" id="ateliers">
  <div class="conteneur">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accueil.ateliers.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.ateliers.titre')}</h2>
    </header>
    <blockquote class="grande-citation"><p data-anime="mots">«&nbsp;${c.t('accueil.ateliers.citation')}&nbsp;»</p><footer data-anime>${c.t('accueil.ateliers.auteur')}</footer></blockquote>
    <div class="ateliers-photos">
      ${c.media({ nom: 'client-eg-racing', alt: A('client-eg-racing'), cadrage: '45% 50%', classe: 'atelier-photo', sizes: '(max-width: 760px) 100vw, 33vw', legende: c.s('accueil.ateliers.legEg'), attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'client-ld-racing', alt: A('client-ld-racing'), cadrage: '40% 50%', classe: 'atelier-photo', sizes: '(max-width: 760px) 100vw, 33vw', legende: c.s('accueil.ateliers.legLd'), attrs: 'data-anime="rideau" style="--delai:.12s"' })}
      ${c.media({ nom: 'client-banc-1', alt: A('client-banc-1'), cadrage: '40% 55%', classe: 'atelier-photo', sizes: '(max-width: 760px) 100vw, 33vw', legende: c.s('accueil.ateliers.photoBanc'), attrs: 'data-anime="rideau" style="--delai:.24s"' })}
    </div>
    <ul class="ateliers-noms" data-anime="cascade">
      ${c.donnees.ateliers.map((a) => html`<li><strong>${a.nom}</strong><span>${a.ville} (${a.cp.slice(0, 2)})</span></li>`)}
    </ul>
    <p class="centre">${c.lien('realisations', { classe: 'bouton bouton--contour', texte: c.t('accueil.ateliers.lien'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>

<section class="tarifs-depart theme-clair" id="tarifs">
  <div class="conteneur">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accueil.tarifs.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.tarifs.titre')}</h2>
      <p data-anime>${c.t('accueil.tarifs.texte')}</p>
    </header>
    <ul class="departs" data-anime="cascade">
      ${[['sc1', 'sc1'], ['ac1', 'ac1'], ['elec', 'elec']].map(([id, k]) => html`<li class="depart">
        <p class="depart-nom">${c.t(`accueil.tarifs.${k}`)}</p>
        <p class="depart-detail">${c.t(`accueil.tarifs.${k}d`)}</p>
        <p class="depart-prix" data-prix><span data-compteur="${prix(id)}">${fr(prix(id))}</span> €</p>
        ${c.lien('tarifs', { params: `banc=${id}`, classe: 'lien-fleche', texte: c.t('accueil.tarifs.composer') })}
      </li>`)}
    </ul>
    <p class="note" data-anime>${c.t('accueil.tarifs.options')} · ${c.t('accueil.tarifs.note')}</p>
  </div>
</section>

<section class="fin" id="fin">
  ${c.media({ nom: 'grok/accueil-appel', alt: A('grok/accueil-appel'), cadrage: '78% 50%', cadrageMobile: '50% 72%', classe: 'fin-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur fin-contenu">
    <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.fin.devis'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('accueil.fin.appeler')}</a>
    </p>
  </div>
</section>
`;
};
