import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // SITE et BASE ne servent qu'à l'aperçu GitHub Pages.
  site: process.env.SITE || 'https://marsan-signature.fr',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (p) => !/mentions-legales|confidentialite|legal|privacy/.test(p),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
    }),
  ],
  // Aucun script ni style en ligne : la politique de sécurité du .htaccess les interdit.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
