import { defineConfig } from 'astro/config';

// Set `site` to your GitHub Pages URL (e.g. https://<username>.github.io).
// If deploying to a project repo (https://<username>.github.io/<repo>/),
// also set `base: '/<repo>'`.
export default defineConfig({
  site: 'https://pranaygupta08.github.io',
  base: '/about-me',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
