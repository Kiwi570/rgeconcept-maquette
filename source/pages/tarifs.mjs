/* Tarifs et devis : l'outil d'abord (composeur de banc, module de la bibliothèque, prérempli par l'adresse),
   liste complète des prix filtrable, commande en quatre étapes, livraison, garantie et SAV, appel. */
import { html, brut } from '../../outils/gabarit.mjs';

/* v2 : sur cette page, l'en-tête et la barre du téléphone proposent « Demander ce devis » (on compose déjà ici). */
export const page = { cle: 'tarifs', fichier: 'tarifs', imagePartage: 'sf-fcu', css: ['composeur-de-formule'], action: { page: 'contact', ancre: 'devis', params: 'sujet=devis', texte: 'commun.actionTarifs' } };

const FLOW = ['sc1', 'elec', 'deux'], CAMS = ['ac1', 'deux'];

export default (c) => {
  const T = c.donnees.tarifs, art = (id) => T.articles.find((a) => a.id === id);
  const prixTxt = (p) => (p === null ? c.s('tar.liste.surDevis') : p === 0 ? c.s('tar.liste.gratuit') : `${new Intl.NumberFormat('fr-FR').format(p)} €`);
  const donnees = {
    devise: 'EUR',
    bases: { sc1: { prix: art('sc1').prix }, ac1: { prix: art('ac1').prix }, elec: { prix: art('elec').prix }, deux: { prix: art('sc1').prix + art('ac1').prix } },
    options: {
      fcu4: { prix: art('fcu4').prix, avec: FLOW }, pitot: { prix: art('pitot').prix, avec: FLOW }, fcu3: { prix: null, avec: FLOW }, fcu2: { prix: art('fcu2').prix, avec: FLOW },
      croisement: { prix: art('croisement').prix, avec: FLOW }, plateforme: { prix: art('plateforme').prix, avec: FLOW }, adaptateur: { prix: art('adaptateur').prix, avec: FLOW },
      cylindre: { prix: art('cylindre').prix, par: ['cylindres'], avec: FLOW }, plaque: { prix: art('plaque').prix, avec: FLOW },
      rail: { prix: art('rail').prix, avec: CAMS }, paliers: { prix: art('paliers').prix, avec: CAMS },
      sfvel: { prix: 0, avec: FLOW }, sfcams: { prix: 0, avec: ['ac1', 'deux'] },
    },
    remises: [],
  };
  const choix = (type, name, id, nom, detail, coche = false) => html`<label class="cdf__choix" data-superpose><input type="${type}" name="${name}" value="${id}"${coche ? ' checked' : ''}><span class="cdf__carte"><b class="cdf__nom">${nom}</b><small>${detail}</small><span class="cdf__prix" data-prix></span></span></label>`;
  const optA = (id) => choix('checkbox', 'options', id, art(id).nom, art(id).detail);
  return html`
<section class="cdf ouv-outil" id="composeur" data-module="composeur-de-formule" data-epingle data-effet="composeur" aria-labelledby="cdf-titre">
  <script type="application/json" class="cdf__donnees">${brut(JSON.stringify(donnees))}</script>
  <div class="conteneur">
    <div class="cdf__tete">
      <p class="surtitre" data-anime>${c.t('tar.surtitre')}</p>
      <h1 class="cdf__titre" id="cdf-titre" data-anime="lignes">${c.tb('tar.titre')}</h1>
      <p class="cdf__intro masque-ecran-tres-bas" data-anime>${c.t('tar.texte')}</p>
      <p class="cdf__tete-actions"><span class="hero-info" data-info-cle><span class="point-vif" aria-hidden="true"></span>${c.t('tar.info')}</span><a class="lien-fleche" href="#liste" data-action-principale>${c.t('tar.voirListe')}</a></p>
    </div>
    <div class="cdf__grille">
      <form class="cdf__form" novalidate>
        <fieldset class="cdf__groupe">
          <legend class="cdf__legende"><span class="cdf__num" aria-hidden="true"></span>${c.t('tar.composeur.base')}</legend>
          <div class="cdf__choix-liste">
            ${choix('radio', 'base', 'sc1', art('sc1').nom, art('sc1').detail, true)}
            ${choix('radio', 'base', 'ac1', art('ac1').nom, art('ac1').detail)}
            ${choix('radio', 'base', 'deux', c.s('tar.composeur.deuxNom'), c.s('tar.composeur.deuxDetail'))}
            ${choix('radio', 'base', 'elec', art('elec').nom, art('elec').detail)}
          </div>
        </fieldset>
        <fieldset class="cdf__groupe">
          <legend class="cdf__legende"><span class="cdf__num" aria-hidden="true"></span>${c.t('tar.composeur.options')}</legend>
          <div class="cdf__choix-liste">
            ${['fcu4', 'pitot', 'fcu3', 'fcu2', 'croisement', 'plateforme', 'adaptateur', 'plaque'].map(optA)}
            <div class="cdf__cyl">
              <label class="cdf__choix" data-superpose><input type="checkbox" name="options" value="cylindre"><span class="cdf__carte"><b class="cdf__nom">${art('cylindre').nom}</b><small>${art('cylindre').detail}</small><span class="cdf__prix" data-prix></span></span></label>
              <div class="cdf__qte">
                <label for="cdf-cylindres">${c.t('tar.composeur.quantite')} <small>${c.t('tar.composeur.bornes')}</small></label>
                <div class="cdf__pas">
                  <button type="button" data-pas="-1" aria-label="${c.s('tar.composeur.moins')}">−</button>
                  <input id="cdf-cylindres" name="cylindres" type="number" min="1" max="6" step="1" value="1" inputmode="numeric" data-unites="cylindre|cylindres">
                  <button type="button" data-pas="1" aria-label="${c.s('tar.composeur.plus')}">+</button>
                </div>
              </div>
            </div>
          </div>
        </fieldset>
        <fieldset class="cdf__groupe">
          <legend class="cdf__legende"><span class="cdf__num" aria-hidden="true"></span>${c.t('tar.composeur.optionsCams')}</legend>
          <div class="cdf__choix-liste">${['rail', 'paliers'].map(optA)}</div>
        </fieldset>
        <fieldset class="cdf__groupe">
          <legend class="cdf__legende"><span class="cdf__num" aria-hidden="true"></span>${c.t('tar.composeur.logiciels')}</legend>
          <div class="cdf__choix-liste">${['sfvel', 'sfcams'].map(optA)}</div>
        </fieldset>
        <div class="cdf__mini" aria-hidden="true">
          <span class="cdf__mini-total"><small>${c.t('tar.composeur.total')}</small> <b data-total-mini>975 €</b></span>
          <a class="bouton" href="#cdf-recap" tabindex="-1" data-sans-transition>${c.t('tar.composeur.detail')}</a>
        </div>
      </form>
      <aside class="cdf__recap" id="cdf-recap" data-visuel aria-labelledby="cdf-recap-titre">
        <p class="surtitre" id="cdf-recap-titre">${c.t('tar.composeur.total')}</p>
        <p class="cdf__total" data-prix><span class="visuellement-cache">${c.t('tar.composeur.total')} : </span><span data-total>975 €</span></p>
        <p class="cdf__par" data-par-unite></p>
        <p class="cdf__mention">${c.t('tar.composeur.mention')}</p>
        ${c.lien('contact', { ancre: 'devis', params: 'sujet=devis', classe: 'bouton cdf__appel', texte: c.t('tar.composeur.envoyer'), attrs: 'data-devis' })}
        <ul class="cdf__lignes" data-lignes aria-label="${c.s('tar.composeur.detail')}"></ul>
        <p class="visuellement-cache" aria-live="polite" aria-atomic="true" data-annonce></p>
      </aside>
    </div>
  </div>
</section>

<section class="liste-prix theme-clair" id="liste">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('tar.liste.surtitre')}</p><h2 data-anime="lignes">${c.tb('tar.liste.titre')}</h2></header>
    <div class="filtres" role="group" aria-label="${c.s('tar.liste.surtitre')}" data-anime>
      <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('tar.liste.tous')}</button>
      ${T.familles.map((f) => html`<button type="button" class="filtre" data-filtre="${f.cle}" aria-pressed="false">${f.nom}</button>`)}
    </div>
    <table class="table-prix" data-visuel>
      <thead><tr><th scope="col">${c.t('tar.liste.article')}</th><th scope="col">${c.t('tar.liste.detail')}</th><th scope="col" class="num">${c.t('tar.liste.prix')}</th></tr></thead>
      <tbody>
        ${T.articles.map((a, i) => html`<tr data-famille="${a.famille}" style="--i:${i}"><th scope="row">${a.nom}</th><td>${a.detail}</td><td class="num prix" data-prix>${prixTxt(a.prix)}</td></tr>`)}
        ${T.surDemande.map((n) => html`<tr data-famille="smartflow"><th scope="row">${n}</th><td>—</td><td class="num">${c.t('tar.liste.nousConsulter')}</td></tr>`)}
      </tbody>
    </table>
    <p class="note">${T.note}</p>
  </div>
</section>

<section class="commande" id="commande">
  <div class="conteneur">
    <header class="tete-section"><p class="surtitre" data-anime>${c.t('tar.commande.surtitre')}</p><h2 data-anime="lignes">${c.tb('tar.commande.titre')}</h2></header>
    <ol class="etapes-cmd" data-anime="cascade" data-visuel>
      ${[1, 2, 3, 4].map((n) => html`<li><span class="etape-num">0${n}</span><h3>${c.t(`tar.commande.e${n}`)}</h3><p>${c.t(`tar.commande.e${n}t`)}</p></li>`)}
    </ol>
    <svg class="etapes-trait" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M10 10 H 990" data-fx-trait/></svg>
    <p class="note">${c.t('tar.commande.tel')}</p>
    <div class="livraison" data-anime="cascade">
      <div><p class="petit-titre">${c.t('tar.livraison.surtitre')} · ${c.t('tar.livraison.france')}</p><p class="livraison-grand">2 j</p><p>${c.t('tar.livraison.franceT')}</p></div>
      <div><p class="petit-titre">${c.t('tar.livraison.surtitre')} · ${c.t('tar.livraison.etranger')}</p><p class="livraison-grand">4 à 8 j</p><p>${c.t('tar.livraison.etrangerT')}</p></div>
    </div>
  </div>
</section>

<section class="garantie fond-2" id="garantie">
  <div class="conteneur garantie-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('tar.garantie.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('tar.garantie.titre')}</h2><p class="chapeau" data-anime>${c.t('tar.garantie.chapeau')}</p>
      <p class="note" data-anime>${c.t('tar.garantie.note')}</p>
    </div>
    <ul class="liste-coches" data-anime="cascade">${[1, 2, 3, 4, 5].map((n) => html`<li>${c.t(`tar.garantie.l${n}`)}</li>`)}</ul>
  </div>
</section>

<section class="appel" id="fin">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.tb('tar.fin.titre')}</h2>
    <div>
      <p data-anime>${c.t('tar.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'devis', params: 'sujet=devis', classe: 'bouton', texte: c.t('tar.fin.action'), attrs: 'data-survol="magnetique" data-devis' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>
      </p>
    </div>
  </div>
</section>
`;
};
