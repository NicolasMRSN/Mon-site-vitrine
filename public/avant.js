/* Chargé avant l'affichage : masque l'ouverture le temps de lancer son animation. */
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && !location.hash) document.documentElement.classList.add('ouverture');
