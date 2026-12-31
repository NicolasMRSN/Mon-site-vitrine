import type { APIRoute } from 'astro';
import { textes } from '../textes';
import { config } from '../config';

/* Résumé du site pour les assistants IA, tiré de textes.ts : il suit donc chaque modification du site. */
export const GET: APIRoute = ({ site }) => {
  const abs = (chemin: string) => new URL(chemin, site).href;
  const { fr, en } = textes;
  const corps = [
    `# ${config.marque}`,
    `> ${fr.description}`,
    `${fr.metier} : ${config.nom}. Contact : ${config.email || `${abs(fr.accueil)}#contact`}. ${fr.delai}`,
    `## Pages\n\n- [Accueil](${abs(fr.accueil)}): ${fr.description}\n- [English version](${abs(en.accueil)}): ${en.description}`,
    `## Services\n\n${fr.services.map(([n, d]) => `- ${n} : ${d}`).join('\n')}`,
    `## ${fr.projetsT}\n\n${fr.projets.map(([, n, g, d]) => `- ${n} (${g}) : ${d}`).join('\n')}`,
    `## Méthode\n\n${fr.methode.map(([n, d], i) => `${i + 1}. ${n} : ${d}`).join('\n')}`,
    `## À propos\n\n${fr.bio.join('\n\n')}`,
    `## ${fr.faqT}\n\n${fr.faq.map(([q, r]) => `### ${q}\n\n${r}`).join('\n\n')}`,
  ].join('\n\n');
  return new Response(corps + '\n');
};
