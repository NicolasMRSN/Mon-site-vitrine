/** Ajoute le sous-dossier éventuel du site (vide chez OVH, « /nom-du-depot » sur GitHub Pages). */
export const lien = (chemin: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + chemin;
/** Version d'aperçu : non référencée, formulaire désactivé. */
export const apercu = import.meta.env.PUBLIC_APERCU === '1';
