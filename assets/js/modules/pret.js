/* Pont entre les modules de la bibliothèque (qui attendent pret([...]) de leur socle) et le socle du site :
   GSAP et ScrollTrigger sont déjà chargés par les balises defer du head, avant ce module. */
const html = document.documentElement;
let attente = null;
function rafraichir() {
  clearTimeout(attente);
  attente = setTimeout(() => { const ST = window.ScrollTrigger; if (ST) { ST.sort(); ST.refresh(); } }, 60);
}
export const socle = {
  get gsap() { return window.gsap; },
  get ScrollTrigger() { return window.ScrollTrigger; },
  get calme() { return false; },
  get souris() { return matchMedia('(hover: hover) and (pointer: fine)').matches; },
  get telephone() { return innerWidth < 700; },
  rafraichir,
};
export async function pret() {
  if (!window.gsap) await new Promise((ok) => addEventListener('load', ok, { once: true }));
  if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
  html.classList.add('modules-prets');
  return socle;
}
