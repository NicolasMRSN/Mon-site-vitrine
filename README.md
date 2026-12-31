# Site MARSAN SIGNATURE

Site statique Astro, en français et en anglais, prévu pour un hébergement web OVH (Apache et PHP).

    npm install
    npm run dev      # aperçu local
    npm run build    # produit le dossier dist/

## Où modifier quoi
- `src/textes.ts` : tous les textes, dans les deux langues.
- `src/config.ts` : statut, SIRET, adresse, téléphone, TVA, médiateur, Matomo. La construction signale les champs légaux encore vides.
- `src/styles/site.css` : couleurs et mise en page.
- `src/lib/dessins.js` : illustrations. À remplacer par de vraies captures quand elles existent.
- `email` et `cleFormulaire`, dans `src/config.ts` : adresse affichée et clé Web3Forms du formulaire. Une fois chez OVH, renseigner `email` et vider `cleFormulaire` pour repasser par `contact.php`.
- `public/contact.php` : formulaire (destinataire, limite de 5 envois par heure et par adresse IP).

## Mise en ligne chez OVH
1. Réserver `marsan-signature.fr` et `.com`, puis créer la boîte `contact@marsan-signature.fr`.
2. Déclarer les deux domaines, avec et sans `www`, en multisite vers `www/`, et activer le certificat SSL sur les quatre. Le `.htaccess` redirige tout vers `https://marsan-signature.fr`.
3. Choisir PHP 8.1 ou plus récent.
4. Remplir `src/config.ts`, construire, puis envoyer le contenu de `dist/` dans `www/`, fichier caché `.htaccess` compris.
5. Vérifier SPF, DKIM et DMARC, puis envoyer un message de test depuis le formulaire.

## Aperçu sur GitHub Pages
Chaque envoi sur `main` met à jour l'aperçu (`.github/workflows/pages.yml`). Cette version n'est pas référencée par les moteurs de recherche et son formulaire est désactivé.

## Référencement
- Titres et descriptions : `titre` et `description` dans `src/textes.ts`.
- `src/lib/donnees.ts` : données structurées schema.org, tirées des textes et de `src/config.ts`. Ajouter les profils publics dans `profils`.
- `robots.txt`, `llms.txt`, `site.webmanifest` et `sitemap-index.xml` sont produits à la construction, avec la bonne adresse. Google n'utilise pas `llms.txt` ; il sert à d'autres outils.
- Les mentions légales, la confidentialité et la page 404 sont en `noindex`, donc absentes du sitemap.
- Une fois le domaine en ligne : déclarer le site dans Google Search Console et Bing Webmaster Tools, puis y envoyer `https://marsan-signature.fr/sitemap-index.xml`.

## Mesure d'audience
Installer Matomo dans `www/stats/`, puis renseigner `matomoUrl`. Un bandeau demande alors l'accord du visiteur avant tout chargement.
