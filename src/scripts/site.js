/* Ouverture : les deux moitiés du titre partent du centre, l'application s'ouvre entre elles. */
const T = 1600, DELAI = 450, COURBE = 'cubic-bezier(.7,0,.15,1)';
function ouvrir() {
  const s = document.querySelector('.hero');
  if (!s || !document.documentElement.classList.contains('ouverture')) return;
  const q = (x) => s.querySelector(x), r = (e) => e.getBoundingClientRect();
  const a = q('.h1a'), b = q('.h1b'), o = q('.ob'), W = r(q('.in')), O = r(o), A = r(a), B = r(b);
  const x = W.left + W.width / 2, etroit = matchMedia('(max-width:759px),(max-height:500px)').matches, y = Math.min(O.top + O.height * 0.42, innerHeight * 0.5) - (A.height + B.height) / 2;
  // Sur téléphone, les lignes partent alignées à gauche : le titre reste lisible même sur trois lignes.
  const xa = etroit ? A.left : x - A.width / 2, xb = etroit ? A.left : x - B.width / 2;
  const anims = [], jouer = (e, k, opt = {}) => anims.push(e.animate(k, { fill: 'backwards', easing: COURBE, duration: T, delay: DELAI, ...opt }));
  // Les positions sont calculées pour cette largeur : si elle change (rotation, inspecteur), on passe à l'état final.
  const large = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== large) anims.forEach((n) => n.finish()); });
  jouer(a, [{ transform: `translate(${xa - A.left}px,${y - A.top}px)` }, { transform: 'none' }]);
  jouer(b, [{ transform: `translate(${xb - B.left}px,${y + A.height - B.top}px)` }, { transform: 'none' }]);
  jouer(o, [{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'none' }]);
  s.querySelectorAll('[data-k]').forEach((g) => jouer(g, [{ transform: `translateY(${g.dataset.k * 74}px)` }, { transform: 'none' }], { delay: DELAI + T * 0.45, duration: T * 0.9 }));
  jouer(q('.ld'), [{ opacity: 0 }, { opacity: 1 }], { delay: DELAI + T * 0.9, duration: 400, easing: 'ease-out' });
  document.documentElement.classList.remove('ouverture');
}
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(ouvrir);

/* Menu mobile */
const menu = document.querySelector('.menu');
menu?.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.open) { menu.open = false; menu.querySelector('summary').focus(); } });
document.addEventListener('click', (e) => { if (menu?.open && !menu.contains(e.target)) menu.open = false; });

/* Formulaire de contact */
const f = document.querySelector('form.form');
if (f) {
  const etat = f.querySelector('[role=status]'), bouton = f.querySelector('button'), libelle = bouton.textContent;
  f.noValidate = true;
  f.elements.t.value = Date.now();
  const verifier = (c) => {
    const v = c.validity, err = document.getElementById(c.id + '-err');
    err.textContent = v.valueMissing || !c.value.trim() ? f.dataset.vide : v.typeMismatch ? f.dataset.mail : '';
    c.setAttribute('aria-invalid', err.textContent ? 'true' : 'false');
    return !err.textContent;
  };
  const champs = [...f.querySelectorAll('[required]')];
  champs.forEach((c) => c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') verifier(c); }));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const faux = champs.filter((c) => !verifier(c));
    if (faux.length) { faux[0].focus(); return; }
    if (f.dataset.apercu) { etat.textContent = f.dataset.apercu; return; }
    bouton.disabled = true; bouton.textContent = f.dataset.envoi; etat.textContent = '';
    try {
      const cle = f.dataset.cle, d = new FormData(f);
      // Relais Web3Forms : pas de contrôle côté serveur, donc le champ piège est vérifié ici.
      if (cle && d.get('site')) { etat.textContent = f.dataset.ok; f.reset(); throw null; }
      if (cle) {
        ['site', 't', 'langue'].forEach((n) => d.delete(n));
        d.set('subject', `[Contact] ${d.get('nom')}`); d.set('from_name', 'MARSAN SIGNATURE');
      }
      const r = await fetch(f.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      const rep = await r.json();
      if (!r.ok || !(cle ? rep.success : rep.ok)) throw new Error();
      etat.textContent = f.dataset.ok; f.reset(); f.elements.t.value = Date.now();
    } catch (err) { if (err) etat.textContent = f.dataset.ko; }
    bouton.disabled = false; bouton.textContent = libelle;
  });
}
