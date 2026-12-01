/* Effets propres à RG eConcept (le reste vient du socle : ouverture, voile, en-tête, bibliothèque d'effets).
   Effets du plan : filets-air (filets aspirés dans le conduit), jauge (essai à maintenir, v2), levee (soupape et courbe),
   cinquante-mesures (répétabilité), eclate (vue éclatée, module), tubes (écran du logiciel), came (SmartCams),
   carte-ateliers (Réalisations), synoptique (SmartFlow), composeur (Tarifs) ; carrousels et mini-composeur (v2). */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const virgule = (n, d = 1) => n.toFixed(d).replace('.', ',');
const retour = () => etat.arrivee === 'retour' || document.documentElement.classList.contains('secours');

/* ---------- Filets d'air aspirés dans le conduit (ouverture de l'accueil) ---------- */
function filets() {
  const cv = $('.hero-filets');
  if (!cv) return;
  const hero = cv.parentElement, img = $('.hero-media img', hero), ctx = cv.getContext('2d');
  const portrait = matchMedia('(max-width: 760px) and (orientation: portrait)');
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, lignes = [], souris = null, attire = 0, temps = 0;
  /* Point d'aspiration, dans le repère de l'image source (entre les deux conduits). */
  const port = () => (portrait.matches ? { x: 0.56, y: 0.58 } : { x: 0.62, y: 0.55 });
  function mesurer() {
    W = hero.clientWidth; H = hero.clientHeight; dpr = Math.min(1.5, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const iw = img.naturalWidth || 1792, ih = img.naturalHeight || 1008, s = Math.max(W / iw, H / ih);
    const dw = iw * s, dh = ih * s;
    const pos = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const p = port();
    cx = (W - dw) * (isNaN(pos[0]) ? 0.5 : pos[0]) + p.x * dw;
    cy = (H - dh) * (isNaN(pos[1]) ? 0.5 : pos[1]) + p.y * dh;
    const n = W < 761 ? 16 : 30;
    lignes = Array.from({ length: n }, (_, i) => ({ y0: H * (0.08 + 0.86 * (i / (n - 1))), ph: (i * 0.618) % 1, v: 0.1 + ((i * 37) % 11) / 80, dy: 0 }));
  }
  const pt = (L, t) => {
    const x0 = -30, y0 = L.y0 + L.dy, x1 = cx * 0.42, y1 = y0, x2 = cx * 0.82, y2 = cy + (y0 - cy) * 0.22, u = 1 - t;
    return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * cx, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * cy];
  };
  hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const r = hero.getBoundingClientRect(); souris = e.clientY - r.top; } }, { passive: true });
  hero.addEventListener('pointerleave', () => { souris = null; });
  mesurer();
  new ResizeObserver(() => mesurer()).observe(hero);
  img.addEventListener('load', mesurer);
  boucle(cv, (dt) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    /* Régime de l'essai (0 au repos, 1 à 28 "H2O) : l'air file jusqu'à cinq fois plus vite et s'éclaire. */
    const r = essai.r, t = (temps += dt * (0.7 + 3.6 * r));
    attire += ((souris == null ? 0 : 1) - attire) * Math.min(1, dt * 3);
    ctx.lineCap = 'round';
    for (const L of lignes) {
      /* La souris courbe doucement les filets voisins, puis ils reviennent. */
      const cible = souris == null ? 0 : (souris - L.y0) * 0.22 * Math.exp(-(((souris - L.y0) / 160) ** 2));
      L.dy += (cible * attire - L.dy) * Math.min(1, dt * 4);
      ctx.strokeStyle = `rgba(186, 217, 234, ${(0.07 + r * 0.08).toFixed(3)})`; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = 0; k <= 24; k++) { const [x, y] = pt(L, k / 24); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      for (let d = 0; d < 3; d++) {
        const a = (L.ph + t * L.v + d / 3) % 1, b = Math.min(1, a + 0.05 + a * 0.06);
        ctx.strokeStyle = `rgba(186, 217, 234, ${(Math.sin(Math.PI * a) * (0.62 + r * 0.38)).toFixed(3)})`;
        ctx.lineWidth = 1.1 + a * (0.9 + r * 0.9);
        ctx.beginPath();
        for (let k = 0; k <= 6; k++) { const [x, y] = pt(L, a + (b - a) * (k / 6)); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
    }
    /* Lueur du conduit. */
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * (0.16 + r * 0.06));
    g.addColorStop(0, `rgba(186, 217, 234, ${(0.14 + r * 0.2).toFixed(3)})`); g.addColorStop(1, 'rgba(186, 217, 234, 0)');
    ctx.fillStyle = g; ctx.fillRect(cx - W * 0.2, cy - H * 0.2, W * 0.4, H * 0.4);
  });
}

/* ---------- Essai à maintenir (objet d'ouverture de l'accueil) ----------
   Maintenir la jauge (souris, doigt, Espace ou Entrée) : le régime monte, la pression grimpe à 28 "H2O, les filets
   accélèrent, le débit se calcule (proportionnel à la racine de la pression) et sa courbe se trace. Relâcher : tout
   retombe. Un simple clic lance un essai court. Au téléphone, une petite vibration au départ et à la consigne. */
const JAUGE_FIN = 28, JAUGE_MAX = 40, DEBIT_FIN = 67.1;
const essai = { r: 0, cible: 0, auto: 0, consigne: false, lance: false };
function jaugeA(v) {
  const arc = $('[data-jauge-arc]'), val = $('[data-jauge-valeur]');
  if (!arc) return;
  arc.style.strokeDasharray = `${(70 * Math.max(0, v) / JAUGE_MAX).toFixed(2)} 100`;
  val.textContent = virgule(Math.max(0, v));
}
function essaiAffichage(p) {
  const d = DEBIT_FIN * Math.sqrt(Math.max(0, p) / JAUGE_FIN);
  const deb = $('[data-essai-debit]'), tr = $('[data-essai-trace]'), pt = $('[data-essai-point]');
  if (!deb) return;
  deb.textContent = virgule(d);
  const x = (q) => 6 + (q / JAUGE_FIN) * 150, y = (q) => 54 - Math.sqrt(q / JAUGE_FIN) * 46, pts = [];
  const n = Math.max(1, Math.round((p / JAUGE_FIN) * 24));
  for (let i = 0; i <= n; i++) { const q = (p * i) / n; pts.push(`${x(q).toFixed(1)} ${y(q).toFixed(1)}`); }
  tr.setAttribute('d', 'M' + pts.join(' L'));
  pt.setAttribute('cx', x(p).toFixed(1)); pt.setAttribute('cy', y(p).toFixed(1));
}
function essaiJauge() {
  const bloc = $('[data-essai]'), bouton = $('[data-essai-bouton]');
  if (!bloc || !bouton) return;
  const etat = $('[data-essai-etat]', bloc), annonce = $('[data-essai-annonce]', bloc);
  const T = { invite: etat.textContent, enCours: bouton.dataset.enCours, retombe: bouton.dataset.retombe, fini: bouton.dataset.fini };
  const vibrer = (m) => { try { navigator.vibrate?.(m); } catch {} };
  let appui = 0, pMax = 0; essai.manuel = false;
  const ecrireEtat = (t) => { if (etat.textContent !== t) etat.textContent = t; };
  const demarrer = () => {
    if (essai.cible === 1) return;
    essai.cible = 1; essai.consigne = false; essai.lance = true; essai.manuel = true; appui = performance.now(); pMax = 0;
    bloc.removeAttribute('data-repos'); bouton.classList.add('est-active'); ecrireEtat(T.enCours); vibrer(12);
  };
  const arreter = () => {
    if (essai.cible === 0) return;
    /* Clic bref : l'essai va quand même jusqu'à la consigne, puis retombe. */
    if (performance.now() - appui < 320) { essai.auto = 1.5; return; }
    essai.cible = 0; bouton.classList.remove('est-active'); ecrireEtat(T.retombe);
    annonce.textContent = `${virgule(pMax)} "H2O, ${virgule(DEBIT_FIN * Math.sqrt(pMax / JAUGE_FIN))} CFM`;
  };
  bouton.addEventListener('pointerdown', (e) => { if (e.button > 0) return; e.preventDefault(); try { bouton.setPointerCapture(e.pointerId); } catch {} demarrer(); });
  bouton.addEventListener('pointerup', arreter);
  bouton.addEventListener('pointercancel', arreter);
  bouton.addEventListener('lostpointercapture', arreter);
  bouton.addEventListener('contextmenu', (e) => e.preventDefault());
  bouton.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); demarrer(); } });
  bouton.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); arreter(); } });
  bouton.addEventListener('click', (e) => e.preventDefault());
  boucle(bloc, (dt, t) => {
    if (essai.auto > 0 && (essai.auto -= dt) <= 0) { essai.auto = 0; essai.cible = 0; bouton.classList.remove('est-active'); ecrireEtat(T.retombe); }
    /* Montée en environ 1,6 s, descente un peu plus rapide. */
    const v = essai.cible ? 0.9 : 1.35;
    essai.r += (essai.cible - essai.r) * Math.min(1, dt * v * 1.8);
    if (Math.abs(essai.cible - essai.r) < 0.002) essai.r = essai.cible;
    const p = JAUGE_FIN * (1 - Math.pow(1 - essai.r, 2)) + (essai.r > 0.9 ? Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.05 : 0);
    pMax = Math.max(pMax, p);
    if (essai.cible && !essai.consigne && essai.r > 0.97) { essai.consigne = true; if (essai.manuel) vibrer([8, 40, 8]); }
    if (!essai.cible && essai.r < 0.01 && essai.lance && !bloc.hasAttribute('data-repos')) { bloc.setAttribute('data-repos', ''); ecrireEtat(T.fini); }
    /* Au repos, l'aiguille tremble à peine (capteur sous tension). */
    const repos = essai.r < 0.01 ? Math.abs(Math.sin(t * 1.7)) * 0.2 : 0;
    jaugeA(p + repos); essaiAffichage(Math.max(0, p));
  });
}
/* Intro : démonstration (la pression monte à la consigne puis retombe), et l'invitation prend le relais. */
function demonstration() {
  if (!$('[data-essai]')) return;
  essai.cible = 1; essai.lance = true; essai.manuel = false; $('[data-essai-bouton]')?.classList.add('est-active');
  setTimeout(() => { essai.cible = 0; $('[data-essai-bouton]')?.classList.remove('est-active'); }, 2300);
}

/* ---------- Entrée du premier écran (intro et arrivée par le voile) ---------- */
function entreeHero(tl, a) {
  if (!$('.hero-titre')) return;
  tl.set('.hero-titre', { opacity: 1 }, a)
    .fromTo('.hero-titre .hl', { yPercent: 135 }, { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, a)
    .fromTo('.hero-surtitre, .hero-texte, .hero-actions, .hero-info', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, a + 0.15);
}

/* ---------- Comment ça marche : la soupape se lève, l'air accélère, la courbe se trace ---------- */
function levee() {
  const sc = $('.principe');
  if (!sc) return;
  const soupape = $('[data-soupape]', sc), trace = $('[data-courbe]', sc), point = $('[data-courbe-point]', sc), txt = $('[data-levee]', sc);
  const etapes = $$('.etapes li', sc), airs = $$('[data-air]', sc), cote = $('[data-cote]', sc), coteBas = $('[data-cote-bas]', sc);
  const L = trace.getTotalLength(), pts = Array.from({ length: 101 }, (_, i) => trace.getPointAtLength((L * i) / 100));
  let leve = 0, decal = 0;
  const debit = (l) => (l < 7 ? l / 7 * 0.82 : 0.82 + (1 - Math.exp(-(l - 7) / 2)) * 0.18);
  const rendre = (p) => {
    leve = Math.max(0, Math.min(12, ((p - 0.06) / 0.86) * 12));
    soupape.setAttribute('transform', `translate(0 ${(leve * 2.4).toFixed(2)})`);
    if (cote) { const yb = (246 + leve * 2.4).toFixed(1); cote.setAttribute('d', `M356 246V${yb}`); coteBas.setAttribute('d', `M350 ${yb}H362`); }
    const q = leve / 12, s = pts[Math.round(q * 100)];
    trace.style.strokeDashoffset = String(1 - q);
    point.setAttribute('cx', s.x.toFixed(1)); point.setAttribute('cy', s.y.toFixed(1));
    txt.textContent = virgule(leve);
    const n = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
    etapes.forEach((li, i) => li.classList.toggle('est-active', i === n));
  };
  rendre(0);
  boucle(sc, (dt) => { decal -= dt * 60 * debit(leve); airs.forEach((a, i) => { a.style.strokeDashoffset = String((decal * (1 - i * 0.12)) % 100); a.style.opacity = leve < 0.2 ? '0.12' : ''; }); });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (min-height: 601px)', () => {
    const st = ST.create({ trigger: sc, start: 'top top', end: 'bottom bottom', scrub: 0.4, onUpdate: (s) => rendre(s.progress) });
    return () => st.kill();
  });
  mm.add('(max-width: 900px), (max-height: 600px)', () => {
    const st = ST.create({ trigger: $('.principe-visuel', sc), start: 'top 80%', end: 'bottom 35%', scrub: 0.4, onUpdate: (s) => rendre(s.progress) });
    return () => st.kill();
  });
}

/* ---------- Cinquante mesures qui tombent autour de la moyenne ---------- */
function cinquante() {
  const fig = $('.nuage');
  if (!fig) return;
  const pts = $$('.nuage-pt', fig);
  if (retour()) { gsap.set(pts, { opacity: 1 }); return; }
  ST.create({
    trigger: fig, start: 'top 78%', once: true,
    onEnter: () => pts.forEach((c, i) => {
      const cy = +c.getAttribute('cy');
      gsap.fromTo(c, { opacity: 0, attr: { cy: cy - 120 } }, { opacity: 1, attr: { cy }, duration: 0.7, delay: i * 0.035, ease: 'bounce.out' });
    }),
  });
}

/* ---------- Écran du logiciel : les tubes montent comme des manomètres ---------- */
function tubes() {
  const ecran = $('.ecran-logiciel');
  if (!ecran) return;
  const t = $$('.tube i', ecran);
  const vivre = () => boucle(ecran, (dt, s) => t.forEach((el, i) => { const v = +el.parentElement.style.getPropertyValue('--v'); el.style.transform = `scaleY(${(v + Math.sin(s * 1.6 + i * 1.3) * 0.025).toFixed(3)})`; }));
  if (retour()) { vivre(); return; }
  ST.create({
    trigger: ecran, start: 'top 88%', once: true,
    onEnter: () => gsap.fromTo(t, { scaleY: 0 }, { scaleY: (i, el) => +el.parentElement.style.getPropertyValue('--v'), duration: 1.3, stagger: 0.1, ease: 'power3.out', onComplete: vivre }),
  });
}

/* ---------- Modules de la bibliothèque ---------- */
function modules() {
  const vec = $('[data-module="vue-eclatee"]');
  if (!vec) return;
  import('./modules/vue-eclatee.js?v=2').then((m) => m.init(vec, { ecart: 46, longueur: .8, recomposer: false, largeurMin: 900, hauteurMin: 600 })).catch((e) => console.error(e));
  const airs = $$('[data-air-piece]', vec); let d = 0;
  boucle($('.vec__plan', vec), (dt) => { d -= dt * 26; airs.forEach((a) => { a.style.strokeDashoffset = String(d % 100); }); });
}

/* ---------- SmartFlow : synoptique admission / échappement ---------- */
function synoptique() {
  const fig = $('.syno-figure');
  if (!fig) return;
  const flux = $$('[data-flux]', fig), boutons = $$('.bascule-bouton'), textes = $$('[data-mode-texte]');
  let sens = 1, decal = 0;
  boutons.forEach((b) => b.addEventListener('click', () => {
    const m = b.dataset.mode; sens = m === 'ech' ? -1 : 1; fig.dataset.sens = m;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    textes.forEach((t) => { t.hidden = t.dataset.modeTexte !== m; });
  }));
  boucle(fig, (dt) => { decal -= dt * 28 * sens; flux.forEach((f, i) => { f.style.strokeDashoffset = String((decal * (1 + i * 0.3)) % 100); }); });
}

/* ---------- SmartFlow : convertisseur d'unités ---------- */
function convertisseur() {
  const f = $('[data-convertisseur]');
  if (!f) return;
  const H2O = 2.49089, LS = 0.471947, M3H = 1.699011;            /* 1 "H2O en mbar, 1 CFM en l/s et en m³/h */
  const lire = (el) => parseFloat(String(el.value).replace(/\s/g, '').replace(',', '.'));
  const ecrire = (u, v, d) => { const el = $(`[data-unite="${u}"]`, f); if (el && document.activeElement !== el) el.value = isFinite(v) ? virgule(v, d) : ''; };
  f.addEventListener('input', (e) => {
    const u = e.target.dataset.unite, v = lire(e.target);
    if (!isFinite(v)) return;
    if (u === 'h2o') ecrire('mbar', v * H2O, 1);
    if (u === 'mbar') ecrire('h2o', v / H2O, 1);
    const cfm = u === 'cfm' ? v : u === 'ls' ? v / LS : u === 'm3h' ? v / M3H : null;
    if (cfm != null) { ecrire('cfm', cfm, 1); ecrire('ls', cfm * LS, 1); ecrire('m3h', cfm * M3H, 1); }
  });
}

/* ---------- Visionneuse des captures du logiciel ---------- */
function visionneuse() {
  const dlg = $('.visionneuse');
  if (!dlg || !dlg.showModal) return;
  const img = $('[data-visionneuse-img]', dlg), leg = $('[data-visionneuse-legende]', dlg);
  let depuis = null;
  $$('[data-visionneuse]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); depuis = a;
    const alt = $('img', a)?.alt || '';
    img.src = a.getAttribute('href'); img.alt = alt; leg.textContent = alt;
    dlg.showModal();
  }));
  $('[data-fermer]', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => depuis && depuis.focus());
}

/* ---------- SmartCams : la came tourne, le comparateur lit, le profil se trace ---------- */
const leveeCame = (deg) => { const d = ((deg % 360) + 360) % 360 - 180; return Math.abs(d) > 70 ? 0 : 10 * Math.pow(Math.cos((d / 70) * Math.PI / 2), 2); };
function came() {
  const sc = $('.came');
  if (!sc) return;
  const rot = $('[data-came-rotation]', sc), pous = $('[data-poussoir]', sc), profil = $('[data-profil]', sc);
  const tA = $('[data-angle]', sc), tL = $('[data-levee-came]', sc), tP = $('[data-points]', sc);
  const rendre = (p) => {
    const a = Math.max(0, Math.min(360, p * 360)), l = leveeCame(a);
    rot.setAttribute('transform', `rotate(${(-a).toFixed(2)})`);
    pous.setAttribute('transform', `translate(0 ${(10 - l * 5.2).toFixed(2)})`);
    tA.textContent = virgule(a); tL.textContent = virgule(l, 2);
    const n = Math.round(a / 0.6), pts = [];
    for (let i = 0; i <= n; i += 5) { const x = i * 0.6; pts.push(`${x.toFixed(1)} ${(110 - leveeCame(x) * 9.5).toFixed(1)}`); }
    profil.setAttribute('d', pts.length > 1 ? 'M' + pts.join(' L') : '');
    tP.textContent = String(n);
  };
  rendre(retour() ? 1 : 0);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (min-height: 601px)', () => { const st = ST.create({ trigger: sc, start: 'top top', end: 'bottom bottom', scrub: 0.4, onUpdate: (s) => rendre(s.progress) }); return () => st.kill(); });
  mm.add('(max-width: 900px), (max-height: 600px)', () => { const st = ST.create({ trigger: $('.came-visuel', sc), start: 'top 80%', end: 'bottom 30%', scrub: 0.4, onUpdate: (s) => rendre(s.progress) }); return () => st.kill(); });
}

/* ---------- Réalisations et contact : les points s'allument, les arcs partent de Trets ---------- */
function cartes() {
  const c = $('.ouv-carte .carte');
  if (c) {
    const arcs = $$('.carte-arc', c), pts = $$('.carte-point', c);
    const jouer = () => {
      if (retour()) return;
      gsap.fromTo(arcs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.16, ease: 'power2.inOut' });
      gsap.fromTo(pts, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.16, delay: 0.7, ease: 'back.out(2)' });
    };
    quand('pret', jouer);
  }
  $$('.carte-onde').forEach((o, i) => { const lente = o.classList.contains('carte-onde--lente'); boucle(o, (dt, t) => { const k = ((t * (lente ? 0.45 : 0.6) + i * 0.17) % 1); o.style.transform = `scale(${(1 + k * (lente ? 3 : 2.2)).toFixed(3)})`; o.style.opacity = String((1 - k).toFixed(3)); }); });
}

/* ---------- Tarifs : composeur (module), préréglé par l'adresse, sélection gardée pour le contact ---------- */
function composeur() {
  const cdf = $('[data-module="composeur-de-formule"]');
  if (!cdf) return;
  const q = new URLSearchParams(location.search);
  const banc = q.get('banc'), opts = (q.get('options') || '').split(',').filter(Boolean);
  if (banc) { const r = $(`input[name="base"][value="${CSS.escape(banc)}"]`, cdf); if (r) r.checked = true; }
  opts.forEach((o) => { const c = $(`input[name="options"][value="${CSS.escape(o)}"]`, cdf); if (c) c.checked = true; });
  let attente = 0;
  cdf.addEventListener('composeur:change', (e) => {
    try { sessionStorage.setItem('rge:selection', e.detail.resume || ''); } catch {}
    /* Les groupes masqués changent la hauteur de la page : on recale les scènes liées au défilement. */
    clearTimeout(attente); attente = setTimeout(() => ST && ST.refresh(), 120);
  });
  import('./modules/composeur-de-formule.js?v=2').then((m) => m.init(cdf, { parUnite: null, textes: { total: 'Total estimé', surDemande: 'sur devis', inclus: 'gratuit', indisponible: 'Pas avec cette base' } })).catch((e) => console.error(e));
}

/* ---------- Tarifs : filtres de la liste de prix (gardés dans l'adresse) ---------- */
function filtresPrix() {
  const btns = $$('[data-filtre]');
  if (!btns.length) return;
  const lignes = $$('.table-prix tbody tr');
  const appliquer = (f, anime) => {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    lignes.forEach((tr) => { const ok = f === 'tous' || tr.dataset.famille === f; tr.hidden = !ok; if (ok && anime) { tr.classList.add('entre'); requestAnimationFrame(() => requestAnimationFrame(() => tr.classList.remove('entre'))); } });
    if (ST) ST.refresh();
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtre; appliquer(f, true);
    const u = new URL(location.href); if (f === 'tous') u.searchParams.delete('famille'); else u.searchParams.set('famille', f);
    history.replaceState(history.state, '', u);
  }));
  const f0 = new URLSearchParams(location.search).get('famille');
  if (f0 && btns.some((b) => b.dataset.filtre === f0)) appliquer(f0, false);
}

/* ---------- Carrousels (ateliers, options, galerie) : boutons précédent / suivant et compteur ---------- */
function carrousels() {
  $$('[data-carrousel]').forEach((car) => {
    const piste = $('[data-carrousel-piste]', car), boutons = $$('[data-carrousel-pas]', car), compte = $('[data-carrousel-compte]', car);
    if (!piste) return;
    const cartes = [...piste.children];
    const pas = () => (cartes[1] ? cartes[1].offsetLeft - cartes[0].offsetLeft : piste.clientWidth);
    const maj = () => {
      const fin = piste.scrollWidth - piste.clientWidth - 2;
      boutons.forEach((b) => b.setAttribute('aria-disabled', String(+b.dataset.carrouselPas < 0 ? piste.scrollLeft <= 2 : piste.scrollLeft >= fin)));
      if (compte) { const i = Math.min(cartes.length, Math.round(piste.scrollLeft / pas()) + 1); compte.textContent = `${String(i).padStart(2, '0')} / ${String(cartes.length).padStart(2, '0')}`; }
    };
    boutons.forEach((b) => b.addEventListener('click', () => piste.scrollBy({ left: +b.dataset.carrouselPas * pas(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));
    piste.addEventListener('scroll', maj, { passive: true });
    new ResizeObserver(maj).observe(piste);
    maj();
  });
}

/* ---------- Accueil : mini-composeur (base, options les plus demandées, total, liens préremplis) ---------- */
function miniComposeur() {
  const f = $('[data-mini-composeur]');
  if (!f) return;
  const total = $('[data-mini-total]', f), lien = $('[data-mini-lien]', f), devis = $('[data-mini-devis]', f);
  const fmt = (n) => new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/[\u202f\u00a0]/g, ' ');
  const affiche = { v: +String(total.textContent).replace(/\D/g, '') || 0 };
  const calculer = () => {
    const base = $('input[name="mini-base"]:checked', f);
    const id = base.value;
    $$('.mini-option', f).forEach((l) => { const ok = l.dataset.avec.split(' ').includes(id); l.hidden = !ok; if (!ok) $('input', l).checked = false; });
    const opts = $$('input[name="mini-options"]:checked', f);
    const somme = +base.dataset.prixBase + opts.reduce((a, o) => a + +o.dataset.prixOption, 0);
    gsap.to(affiche, { v: somme, duration: 0.6, ease: 'power2.out', overwrite: true, onUpdate: () => { total.textContent = fmt(affiche.v); } });
    const q = new URLSearchParams({ banc: id }); if (opts.length) q.set('options', opts.map((o) => o.value).join(','));
    lien.href = lien.getAttribute('href').split('?')[0] + '?' + q.toString().replace(/%2C/g, ',');
    const resume = [base.closest('label').querySelector('b').textContent, ...opts.map((o) => o.closest('label').querySelector('b').textContent)].join(' + ') + ` : ${fmt(somme)} €`;
    devis.dataset.resume = resume;
  };
  f.addEventListener('change', calculer);
  devis.addEventListener('click', () => { try { sessionStorage.setItem('rge:selection', devis.dataset.resume || ''); } catch {} });
  calculer();
}

/* ---------- Contact : la sélection du composeur remplit la demande ---------- */
function selectionContact() {
  const t = $('[data-selection]');
  if (!t) return;
  let s = ''; try { s = sessionStorage.getItem('rge:selection') || ''; } catch {}
  if (s && !t.value) t.value = s;
}

demarrer({
  preparer() {
    if (!gsap) return;
    filets();
    essaiJauge();
    levee();
    cinquante();
    tubes();
    modules();
    synoptique();
    convertisseur();
    visionneuse();
    came();
    cartes();
    composeur();
    filtresPrix();
    selectionContact();
    carrousels();
    miniComposeur();
  },
  /* Intro (moins de 3 s) : la marque ronde du logo glisse jusqu'à la jauge, le panneau s'ouvre en cercle depuis elle,
     le titre monte ligne à ligne et la jauge fait une démonstration d'essai (28 pouces d'eau), puis invite à maintenir. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 })
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.8);
    versObjet(tl, { a: 0.95 });
    entreeHero(tl, 1.4);
    tl.call(demonstration, null, 1.55);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-titre, .hero-titre .hl, .hero-surtitre, .hero-texte, .hero-actions, .hero-info', { clearProps: 'transform,opacity' });
    $('[data-essai]')?.setAttribute('data-repos', '');
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    entreeHero(tl, 0);
    tl.call(demonstration, null, 0.2);
  },
});

quand('retour', () => $('[data-essai]')?.setAttribute('data-repos', ''));
