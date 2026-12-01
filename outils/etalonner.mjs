/* Étalonnage commun des photos du client (v2) : même lumière que les images de l'ouverture.
   Graphite dans les noirs, blanc glacé dans les hautes lumières, couleurs désaturées et un peu refroidies,
   léger vignetage. Les fichiers d'origine sont gardés une fois pour toutes dans _suivi/images-brutes/ :
   le script repart toujours d'eux, on peut donc le relancer sans étalonner deux fois.
   node outils/etalonner.mjs            (toutes les photos de la liste)
   node outils/etalonner.mjs --essai    (planche avant / après dans /tmp, sans rien écrire dans assets) */
import { createRequire } from 'node:module';
import { readdir, mkdir, copyFile, access, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(racine, '_biblio', 'package.json'));
const sharp = require('sharp');

/* Photos d'atelier et photos produit du client (pas les images générées, ni les captures du logiciel, ni le logo). */
export const PHOTOS = [
  'client-eg-racing', 'client-ld-racing', 'client-ld-racing-2', 'client-ld-racing-3',
  'client-banc-1', 'client-banc-2', 'client-banc-3', 'client-banc-4', 'client-banc-5',
  'banc-armoire', 'banc-demo', 'source-aspirateur',
  'opt-regulation', 'opt-regulation-kit', 'opt-inversion', 'opt-cylindre', 'opt-pitot', 'opt-pitot-lot', 'opt-plateforme',
  'sf-fcu', 'sf-fcu-arriere', 'sc-banc', 'sc-banc-arbre', 'kit-electronique',
];

const IMG = path.join(racine, 'assets', 'images');
const BRUTES = path.join(racine, '_suivi', 'images-brutes');
const existe = (f) => access(f).then(() => true, () => false);

/* Noirs → graphite #0F1215, blancs → glace #E6ECEF : chaque canal est remappé linéairement après le contraste. */
const BAS = [15, 18, 21], HAUT = [222, 229, 234];

export async function etalonner(entree) {
  const img = sharp(entree, { failOn: 'none' });
  const { width: w, height: h } = await img.metadata();
  const vignette = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><radialGradient id="v" cx="50%" cy="48%" r="75%"><stop offset="55%" stop-color="#0F1215" stop-opacity="0"/><stop offset="100%" stop-color="#0F1215" stop-opacity=".42"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#v)"/></svg>`);
  return img
    .modulate({ saturation: 0.5, brightness: 0.92 })
    /* Refroidir : un peu moins de rouge, un peu plus de bleu, sans virer au bleu. */
    .recomb([[0.94, 0.04, 0.02], [0.02, 0.97, 0.03], [0.0, 0.06, 1.02]])
    .linear(1.12, -14)
    .linear(HAUT.map((v, i) => (v - BAS[i]) / 255), BAS)
    .composite([{ input: vignette, blend: 'over' }]);
}

async function principal() {
  const essai = process.argv.includes('--essai');
  await mkdir(BRUTES, { recursive: true });
  const fichiers = (await readdir(IMG)).filter((f) => f.endsWith('.webp') && PHOTOS.some((n) => new RegExp(`^${n}-\\d+\\.webp$`).test(f)));
  let n = 0;
  for (const f of fichiers) {
    const brut = path.join(BRUTES, f);
    if (!(await existe(brut))) await copyFile(path.join(IMG, f), brut);
    const sortie = essai ? path.join('/tmp', 'etalon-' + f.replace('.webp', '.jpg')) : path.join(IMG, f);
    const pipe = await etalonner(brut);
    if (essai) await pipe.jpeg({ quality: 80 }).toFile(sortie);
    else await writeFile(sortie, await pipe.webp({ quality: 80, effort: 5 }).toBuffer());
    n++;
  }
  console.log(`${n} photos ${essai ? 'essayées dans /tmp' : 'étalonnées'} (originaux dans _suivi/images-brutes/)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await principal();
