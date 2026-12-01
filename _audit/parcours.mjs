/* Parcours propres à RG eConcept : composeur de banc (total = somme des prix cochés, préréglage par l'adresse,
   sélection reprise dans le formulaire de contact), convertisseur d'unités, filtres de la liste de prix, bascule du synoptique.
   v2 : essai à maintenir de l'ouverture, mini-composeur de l'accueil, carrousel des ateliers, groupes masqués du composeur. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('1366×768') });
  try {
    /* 1. Composeur préréglé par l'adresse : SC1 + FCU-4 = 975 + 450 = 1 425 €. */
    await page.goto(BASE + '/tarifs?banc=sc1&options=fcu4#composeur', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(1500);
    const lire = () => page.evaluate(() => {
      const t = document.querySelector('[data-total]').textContent.replace(/[^\d,]/g, '').replace(',', '.');
      return parseFloat(t);
    });
    let total = await lire();
    if (total !== 1425) R.echec('composeur', `préréglage SC1 + FCU-4 : total ${total} au lieu de 1425`, { page: '/tarifs', taille: '1366×768' });
    /* 2. On ajoute la plateforme (150 €) et deux cylindres (2 × 25 €) : 1 625 €. */
    await page.locator('input[name="options"][value="plateforme"]').check({ force: true });
    await page.locator('input[name="options"][value="cylindre"]').check({ force: true });
    await page.fill('#cdf-cylindres', '2');
    await page.locator('#cdf-cylindres').dispatchEvent('change');
    await attendre(1500);
    total = await lire();
    if (total !== 1625) R.echec('composeur', `SC1 + FCU-4 + plateforme + 2 cylindres : total ${total} au lieu de 1625`, { page: '/tarifs', taille: '1366×768' });
    /* 3. Base SmartCams : les options SmartFlow sont décochées et indisponibles, total 995 €. */
    await page.locator('input[name="base"][value="ac1"]').check({ force: true });
    await attendre(1500);
    total = await lire();
    if (total !== 995) R.echec('composeur', `base SmartCams : total ${total} au lieu de 995`, { page: '/tarifs', taille: '1366×768' });
    /* 4. La sélection passe dans le formulaire de contact. */
    await page.goto(BASE + '/contact?sujet=devis#devis', { waitUntil: 'load' });
    await attendrePret(page);
    const sel = await page.inputValue('[data-selection]');
    if (!/SmartCams/i.test(sel)) R.regarder('composeur', `sélection reprise dans le formulaire : « ${sel.slice(0, 80)} »`, { page: '/contact', taille: '1366×768' });

    /* 5. Convertisseur : 28 "H2O ≈ 69,7 mbar ; 100 CFM ≈ 47,2 l/s. */
    await page.goto(BASE + '/smartflow#unites', { waitUntil: 'load' });
    await attendrePret(page);
    await page.fill('#cv-h2o', '28'); await page.locator('#cv-h2o').dispatchEvent('input');
    const mbar = await page.inputValue('#cv-mbar');
    if (mbar.replace(',', '.') !== '69.7') R.echec('convertisseur', `28 "H2O donne ${mbar} mbar au lieu de 69,7`, { page: '/smartflow', taille: '1366×768' });
    await page.fill('#cv-ls', '47,2'); await page.locator('#cv-ls').dispatchEvent('input');
    const cfm = await page.inputValue('#cv-cfm');
    if (cfm.replace(',', '.') !== '100.0') R.echec('convertisseur', `47,2 l/s donne ${cfm} CFM au lieu de 100,0`, { page: '/smartflow', taille: '1366×768' });

    /* 6. Bascule du synoptique. */
    await page.click('.bascule-bouton[data-mode="ech"]');
    const sens = await page.evaluate(() => document.querySelector('.syno-figure').dataset.sens);
    if (sens !== 'ech') R.echec('synoptique', 'la bascule Échappement ne change pas le mode', { page: '/smartflow', taille: '1366×768' });

    /* 8. Essai de l'ouverture : maintenu 2,4 s, la jauge atteint la consigne (28 "H2O) et le débit 67 CFM ; relâché, tout retombe. */
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(3500);
    const jauge = page.locator('[data-essai-bouton]');
    const lireEssai = () => page.evaluate(() => ({ p: parseFloat(document.querySelector('[data-jauge-valeur]').textContent.replace(',', '.')), d: parseFloat(document.querySelector('[data-essai-debit]').textContent.replace(',', '.')) }));
    const b = await jauge.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
    await attendre(2400);
    let e = await lireEssai();
    if (!(e.p >= 27 && e.d >= 65)) R.echec('essai', `jauge maintenue 2,4 s : ${e.p} "H2O et ${e.d} CFM au lieu de 28 et 67`, { page: '/', taille: '1366×768' });
    await page.mouse.up();
    await attendre(3000);
    e = await lireEssai();
    if (!(e.p < 1 && e.d < 12)) R.echec('essai', `jauge relâchée depuis 3 s : ${e.p} "H2O et ${e.d} CFM, la pression ne retombe pas`, { page: '/', taille: '1366×768' });
    /* Au clavier : Espace maintenu lance l'essai aussi. */
    await jauge.focus(); await page.keyboard.down(' '); await attendre(2000);
    e = await lireEssai(); await page.keyboard.up(' ');
    if (!(e.p >= 20)) R.echec('essai', `Espace maintenu 2 s : ${e.p} "H2O, l'essai ne démarre pas au clavier`, { page: '/', taille: '1366×768' });

    /* 9. Mini-composeur de l'accueil : SmartCams + rail long = 995 + 50 = 1 045 €, lien et devis préremplis. */
    await page.locator('input[name="mini-base"][value="ac1"]').check({ force: true });
    await page.locator('input[name="mini-options"][value="rail"]').check({ force: true });
    await attendre(1200);
    const mini = await page.evaluate(() => ({ t: parseFloat(document.querySelector('[data-mini-total]').textContent.replace(/[^\d]/g, '')), href: document.querySelector('[data-mini-lien]').getAttribute('href'), cachees: [...document.querySelectorAll('.mini-option')].filter((l) => l.hidden).length }));
    if (mini.t !== 1045) R.echec('mini-composeur', `SmartCams + rail : total ${mini.t} au lieu de 1045`, { page: '/', taille: '1366×768' });
    if (!/banc=ac1/.test(mini.href) || !/options=rail/.test(mini.href)) R.echec('mini-composeur', `lien « Composer en détail » : ${mini.href}`, { page: '/', taille: '1366×768' });
    if (mini.cachees !== 3) R.echec('mini-composeur', `base SmartCams : ${mini.cachees} options SmartFlow masquées au lieu de 3`, { page: '/', taille: '1366×768' });
    await page.click('[data-mini-devis]');
    await page.waitForURL(/contact/, { timeout: 8000 }).catch(() => {});
    await attendrePret(page);
    const selMini = await page.inputValue('[data-selection]').catch(() => '');
    if (!/SmartCams/.test(selMini) || !/rail/i.test(selMini)) R.echec('mini-composeur', `devis prérempli depuis l'accueil : « ${selMini.slice(0, 80)} »`, { page: '/contact', taille: '1366×768' });

    /* 10. Carrousel des ateliers : « suivant » avance d'une carte et met le compteur à jour. */
    await page.goto(BASE + '/#preuves', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(800);
    await page.click('#preuves [data-carrousel-pas="1"]');
    await attendre(900);
    const car = await page.evaluate(() => ({ x: document.querySelector('#preuves [data-carrousel-piste]').scrollLeft, c: document.querySelector('#preuves [data-carrousel-compte]').textContent }));
    if (!(car.x > 100) || !/^02/.test(car.c)) R.echec('carrousel', `après « suivant » : défilement ${car.x} px, compteur ${car.c}`, { page: '/', taille: '1366×768' });

    /* 11. Composeur : avec SmartFlow, le groupe SmartCams est masqué ; le compteur de cylindres n'apparaît qu'avec l'option. */
    await page.goto(BASE + '/tarifs?banc=sc1', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(1200);
    const grp = await page.evaluate(() => ({ cams: [...document.querySelectorAll('.cdf__groupe')].filter((g) => getComputedStyle(g).display === 'none').length, qte: getComputedStyle(document.querySelector('.cdf__qte')).display }));
    if (grp.cams !== 1) R.echec('composeur', `base SmartFlow : ${grp.cams} groupe(s) masqué(s) au lieu de 1 (options SmartCams)`, { page: '/tarifs', taille: '1366×768' });
    if (grp.qte !== 'none') R.echec('composeur', 'compteur de cylindres visible sans l\'option cochée', { page: '/tarifs', taille: '1366×768' });

    /* 7. Filtres de la liste de prix, gardés dans l'adresse. */
    await page.goto(BASE + '/tarifs?famille=smartcams#liste', { waitUntil: 'load' });
    await attendrePret(page);
    const visibles = await page.evaluate(() => [...document.querySelectorAll('.table-prix tbody tr')].filter((tr) => !tr.hidden).map((tr) => tr.dataset.famille));
    if (!visibles.length || visibles.some((f) => f !== 'smartcams')) R.echec('filtres', `filtre SmartCams par l'adresse : ${visibles.join(', ')}`, { page: '/tarifs', taille: '1366×768' });
  } finally { await ctx.close(); }
}
