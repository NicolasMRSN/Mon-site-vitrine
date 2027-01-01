/** Informations légales et techniques. Les champs vides s'affichent « À compléter » sur le site. */
export const config = {
  nom: 'Nicolas Marsan',
  marque: 'MARSAN SIGNATURE',
  email: '', // « contact@marsan-signature.fr » une fois la boîte créée. Vide : aucune adresse n'est affichée.
  /** Clé Web3Forms (publique par nature) : envoie le formulaire par e-mail tant que le site n'est pas chez OVH.
      L'adresse de réception n'apparaît nulle part dans le code. Vide : le formulaire passe par contact.php. */
  cleFormulaire: 'bd8cc69f-4d45-45e6-93b6-b820c9266b08',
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
export const legalIncomplet = (['email', 'statut', 'siret', 'adresse', 'telephone', 'tva', 'mediateur'] as const).filter((k) => !config[k]);
