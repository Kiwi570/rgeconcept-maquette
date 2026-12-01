/* Page 404 : la soupape à côté de son tracé à la craie. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="ouv-scindee introuvable" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>404</p>
    <h1 data-anime="lignes">${c.tb('introuvable.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="hero-info" data-info-cle data-anime>${c.lien('tarifs', { classe: 'lien-fleche', texte: c.t('commun.actionEntete') })}</p>
  </div>
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>
`;
