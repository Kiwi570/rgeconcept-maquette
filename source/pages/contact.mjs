/* Contact : ouverture scindée (coordonnées, horaires du téléphone technique, établi la nuit), demande de devis écrite
   préremplie par le composeur, accès à Trets sur la carte, SAV. */
import { html, brut } from '../../outils/gabarit.mjs';
/* Carte de la région : projection locale (lon 4,6 à 6,6, lat 42,95 à 43,95), côte simplifiée. */
const R = (lon, lat) => [((lon - 4.6) * 0.725 * 180).toFixed(1), ((43.95 - lat) * 180).toFixed(1)];
const COTE = [[4.6, 43.42], [4.85, 43.35], [5.05, 43.33], [5.2, 43.33], [5.32, 43.36], [5.36, 43.26], [5.45, 43.21], [5.6, 43.17], [5.72, 43.17], [5.8, 43.12], [5.95, 43.1], [6.1, 43.03], [6.2, 43.1], [6.35, 43.1], [6.5, 43.15], [6.6, 43.2]];

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture' };

export default (c) => {
  const A = (n) => c.donnees.images[n]?.alt || '';
  const k = c.site.contact;
  const [tx, ty] = R(5.684, 43.447);
  return html`
<section class="ouv-scindee ouv-contact" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('con.surtitre')}</p>
    <h1 data-anime="lignes">${c.tb('con.titre')}</h1>
    <p data-anime>${c.t('con.texte')}</p>
    <p class="ouv-actions" data-anime><a class="bouton" href="#devis" data-action-principale data-survol="magnetique">${c.t('con.action')}</a></p>
    <p class="hero-info" data-info-cle><span class="point-vif" aria-hidden="true"></span>${c.t('con.info')}</p>
    <dl class="coordonnees" data-anime="cascade">
      <div><dt>${c.t('con.telL')}</dt><dd><a href="tel:${k.telephoneLien}">${k.telephone}</a></dd></div>
      <div><dt>${c.t('con.emailL')}</dt><dd class="selectionnable">${k.email}</dd></div>
      <div><dt>${c.t('con.adresseL')}</dt><dd>${k.adresse}</dd></div>
    </dl>
  </div>
  ${c.media({ nom: 'grok/contact-ouverture', alt: A('grok/contact-ouverture'), cadrage: '50% 60%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
</section>

<section class="devis theme-clair" id="devis">
  <div class="conteneur devis-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('con.form.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('con.form.titre')}</h2>
      <p data-anime>${c.t('con.form.texte')}</p>
      <p class="note" data-anime>${c.t('con.form.simule')}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate data-anime>
      <div class="champs-2">
        <div class="champ"><label for="f-nom">${c.t('con.form.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${c.t('con.form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champs-3">
        <div class="champ"><label for="f-tel">${c.t('con.form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="f-cp">${c.t('con.form.cp')}</label><input id="f-cp" name="cp" autocomplete="postal-code" required></div>
        <div class="champ"><label for="f-pays">${c.t('con.form.pays')}</label><input id="f-pays" name="pays" autocomplete="country-name" value="France" required></div>
      </div>
      <div class="champ"><label for="f-sujet">${c.t('con.form.sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="devis" selected>${c.t('con.form.sujetDevis')}</option>
          <option value="technique">${c.t('con.form.sujetTechnique')}</option>
          <option value="sav">${c.t('con.form.sujetSav')}</option>
          <option value="notice">${c.t('con.form.sujetNotice')}</option>
        </select></div>
      <div class="champ"><label for="f-selection">${c.t('con.form.selection')}</label><textarea id="f-selection" name="selection" rows="4" aria-describedby="f-selection-aide" data-selection></textarea><p class="aide" id="f-selection-aide">${c.t('con.form.selectionAide')}</p></div>
      <div class="champ"><label for="f-message">${c.t('con.form.message')}</label><textarea id="f-message" name="message" rows="4"></textarea></div>
      <p class="mention-donnees">${c.t('con.form.donnees')}</p>
      <button type="submit" class="bouton">${c.t('con.form.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="acces" id="acces">
  <div class="conteneur acces-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('con.acces.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('con.acces.titre')}</h2><p class="chapeau" data-anime>${c.t('con.acces.chapeau')}</p>
      <p data-anime>${c.t('con.acces.texte')}</p>
    </div>
    <figure class="carte carte--trets" data-effet="carte-trets" data-visuel>
      <svg class="carte-svg" viewBox="0 0 262 180" role="img" aria-label="${c.s('con.acces.carteAlt')}">
        <path class="carte-mer" d="M${brut(COTE.map((p) => R(...p).join(' ')).join(' L'))} L262 180 L0 180 Z"/>
        <path class="carte-cote" d="M${brut(COTE.map((p) => R(...p).join(' ')).join(' L'))}"/>
        <path class="carte-route" d="${`M${R(5.447, 43.529).join(' ')} Q ${R(5.58, 43.5).join(' ')} ${R(5.684, 43.447).join(' ')} M${R(5.37, 43.296).join(' ')} Q ${R(5.55, 43.36).join(' ')} ${R(5.684, 43.447).join(' ')}`}"/>
        <g class="carte-ville" data-repere data-superpose><path d="${`M${R(5.5, 43.535).join(' ')} L${R(5.57, 43.575).join(' ')} L${R(5.64, 43.535).join(' ')} Z`}" class="carte-mont"/><text x="${R(5.57, 43.6)[0]}" y="${R(5.57, 43.6)[1]}" text-anchor="middle">Sainte-Victoire</text></g>
        <g class="carte-ville" data-repere data-superpose><circle cx="${R(5.447, 43.529)[0]}" cy="${R(5.447, 43.529)[1]}" r="3"/><text x="${(+R(5.447, 43.529)[0] - 7).toFixed(1)}" y="${(+R(5.447, 43.529)[1] + 4).toFixed(1)}" text-anchor="end">Aix-en-Provence</text></g>
        <g class="carte-ville" data-repere data-superpose><circle cx="${R(5.37, 43.296)[0]}" cy="${R(5.37, 43.296)[1]}" r="3"/><text x="${(+R(5.37, 43.296)[0] - 7).toFixed(1)}" y="${(+R(5.37, 43.296)[1] - 6).toFixed(1)}" text-anchor="end">Marseille</text></g>
        <circle class="carte-onde carte-onde--lente" cx="${tx}" cy="${ty}" r="9"/>
        <g class="carte-trets" data-repere data-superpose><circle cx="${tx}" cy="${ty}" r="7"/><circle cx="${tx}" cy="${ty}" r="2.6" class="carte-trets-c"/><text x="${(+tx + 11).toFixed(1)}" y="${(+ty + 4).toFixed(1)}">Trets</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="sav-contact fond-2" id="sav">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.tb('con.sav.titre')}</h2>
    <div>
      <p data-anime>${c.t('con.sav.texte')}</p>
      <p class="fin-actions" data-anime>${c.lien('tarifs', { ancre: 'garantie', classe: 'lien-fleche', texte: c.t('con.sav.lien') })}</p>
    </div>
  </div>
</section>
`;
};
