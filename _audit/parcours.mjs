/* Parcours propres à RG eConcept : composeur de banc (total = somme des prix cochés, préréglage par l'adresse,
   sélection reprise dans le formulaire de contact), convertisseur d'unités, filtres de la liste de prix, bascule du synoptique. */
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

    /* 7. Filtres de la liste de prix, gardés dans l'adresse. */
    await page.goto(BASE + '/tarifs?famille=smartcams#liste', { waitUntil: 'load' });
    await attendrePret(page);
    const visibles = await page.evaluate(() => [...document.querySelectorAll('.table-prix tbody tr')].filter((tr) => !tr.hidden).map((tr) => tr.dataset.famille));
    if (!visibles.length || visibles.some((f) => f !== 'smartcams')) R.echec('filtres', `filtre SmartCams par l'adresse : ${visibles.join(', ')}`, { page: '/tarifs', taille: '1366×768' });
  } finally { await ctx.close(); }
}
