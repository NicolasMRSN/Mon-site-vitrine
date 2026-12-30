const b = document.getElementById('cookies');
const CLE = 'marsan-audience', SIX_MOIS = 182 * 864e5;
const lire = () => { try { const v = JSON.parse(localStorage.getItem(CLE)); return v && Date.now() - v.le < SIX_MOIS ? v.choix : null; } catch { return null; } };
const charger = () => {
  if (window._paq) return;
  const u = b.dataset.url;
  window._paq = [['trackPageView'], ['enableLinkTracking'], ['setTrackerUrl', u + 'matomo.php'], ['setSiteId', b.dataset.id]];
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: u + 'matomo.js' }));
};
const effacer = () => document.cookie.split(';').forEach((c) => { const n = c.split('=')[0].trim(); if (n.startsWith('_pk_')) document.cookie = `${n}=;path=/;max-age=0`; });
if (b) {
  const choix = lire();
  if (choix === 'oui') charger(); else if (!choix) b.hidden = false;
  b.addEventListener('click', (e) => {
    const c = e.target.closest('[data-choix]')?.dataset.choix;
    if (!c) return;
    try { localStorage.setItem(CLE, JSON.stringify({ choix: c, le: Date.now() })); } catch {}
    b.hidden = true;
    if (c === 'oui') charger(); else { effacer(); if (window._paq) location.reload(); }
  });
  document.querySelector('[data-cookies]')?.addEventListener('click', () => { b.hidden = false; b.querySelector('button').focus(); });
}
