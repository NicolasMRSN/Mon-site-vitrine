import type { APIRoute } from 'astro';
import { config } from '../config';
import { lien } from '../lib/url';

export const GET: APIRoute = () =>
  new Response(JSON.stringify({
    name: config.marque, short_name: 'MARSAN', lang: 'fr', start_url: lien('/'), scope: lien('/'), display: 'browser',
    background_color: '#F2F0EA', theme_color: '#F2F0EA',
    icons: [192, 512].map((n) => ({ src: lien(`/icone-${n}.png`), sizes: `${n}x${n}`, type: 'image/png' })),
  }));
