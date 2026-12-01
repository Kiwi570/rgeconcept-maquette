/* « Plan technique sur graphite » (v2) : motifs communs aux trois schémas (coupe de culasse, vue éclatée, synoptique).
   Grille fine de 20 unités et hachures de coupe à 45°, posées dans les <defs> de chaque SVG. */
import { brut } from '../../outils/gabarit.mjs';

export const grillePlan = (id) => brut(`<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(186,217,234,.07)" stroke-width="1"/></pattern>`);
export const hachures = (id) => brut(`<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="rgba(143,163,176,.32)" stroke-width="1.2"/></pattern>`);
