import { textes, type Langue } from '../textes';
import { config } from '../config';
import { lien } from './url';

/** Données structurées schema.org de l'accueil. Elles ne disent rien de plus que la page visible. */
export function donnees(langue: Langue, site: URL) {
  const t = textes[langue];
  const abs = (chemin: string) => new URL(chemin, site).href;
  const racine = abs(lien('/'));
  const page = abs(t.accueil);
  const id = (nom: string) => ({ '@id': `${racine}#${nom}` });
  const profils = config.profils.length ? { sameAs: config.profils } : {};
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', ...id('site'), name: config.marque, url: racine, inLanguage: ['fr', 'en'], publisher: id('entreprise') },
      {
        // Google attend une adresse pour une entreprise locale : ce type attend donc qu'elle soit renseignée.
        '@type': config.adresse ? 'ProfessionalService' : 'Organization', ...id('entreprise'),
        name: config.marque, url: racine, ...(config.email && { email: config.email }), description: t.description,
        logo: abs(lien('/icone-512.png')), image: abs(lien('/partage.png')), founder: id('nicolas-marsan'), ...profils,
        ...(config.adresse && { address: config.adresse }), ...(config.telephone && { telephone: config.telephone }),
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${page}#contact`, ...(config.email && { email: config.email }), availableLanguage: ['fr', 'en'] },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: t.servicesT,
          itemListElement: t.services.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, provider: id('entreprise') } })),
        },
      },
      {
        '@type': 'Person', ...id('nicolas-marsan'), name: config.nom, jobTitle: t.metier, description: t.bio.join(' '), worksFor: id('entreprise'), ...profils,
        alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'EPITECH' }, { '@type': 'CollegeOrUniversity', name: langue === 'fr' ? 'Université Tongji' : 'Tongji University' }],
      },
      { '@type': 'WebPage', '@id': `${page}#page`, url: page, name: t.titre, description: t.description, inLanguage: langue, isPartOf: id('site'), about: id('entreprise') },
      {
        '@type': 'FAQPage', '@id': `${page}#questions`, inLanguage: langue, isPartOf: { '@id': `${page}#page` },
        mainEntity: t.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
      },
    ],
  };
}
