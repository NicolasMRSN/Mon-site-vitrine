/** Informations légales et techniques. Les champs vides s'affichent « À compléter » sur le site. */
export const config = {
  nom: 'Nicolas Marsan',
  marque: 'MARSAN SIGNATURE',
  email: 'contact@marsan-signature.fr',
  statut: '', // ex. « Entrepreneur individuel (micro-entreprise) »
  siret: '',
  adresse: '', // adresse professionnelle ou de domiciliation
  telephone: '',
  tva: '', // numéro de TVA, ou « TVA non applicable, article 293 B du CGI »
  mediateur: '', // médiateur de la consommation (clients particuliers)
  /** Profils publics (LinkedIn, GitHub…) : aident les moteurs à relier le site à la bonne personne. */
  profils: [] as string[],
  /** Mesure d'audience Matomo. Vide : aucun cookie et aucun bandeau. */
  matomoUrl: '', // ex. « https://marsan-signature.fr/stats/ »
  matomoId: '1',
};
export const legalIncomplet = (['statut', 'siret', 'adresse', 'telephone', 'tva', 'mediateur'] as const).filter((k) => !config[k]);
