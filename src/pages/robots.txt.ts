import type { APIRoute } from 'astro';
import { lien } from '../lib/url';

/* Tous les robots sont admis, y compris ceux des assistants IA (ChatGPT, Claude, Perplexity…).
   L'aperçu reste ouvert lui aussi : un robot doit lire la page pour y voir « noindex ». */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(lien('/sitemap-index.xml'), site)}\n`);
