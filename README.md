# Pranay Gupta — Personal Website

A modern dark, minimal portfolio and writing site built with [Astro](https://astro.build) and ready to deploy on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Build the production site:

```bash
npm run build
npm run preview
```

## Content Structure

- **Profile & links:** Edit [`src/data/site.ts`](src/data/site.ts) (including the *What I Do*, *Why I Do It*, and *Beyond The Office* cards).
- **Projects / Case Studies:** Add Markdown files to `src/content/projects/`.
- **Blog Posts / Writing:** Add Markdown files to `src/content/blog/`.

Each new Markdown file automatically appears on the home page, its index page (with tag filtering), and its own dedicated route.

## Deploying to GitHub Pages

1. Create a GitHub repository (e.g. `<your-username>.github.io` for a root site, or `portfolio` for a project site).
2. In [`astro.config.mjs`](astro.config.mjs), update `site` (and add `base: '/<repo>'` if using a project repo).
3. Push this folder to the `main` branch.
4. In GitHub: **Settings → Pages → Source → GitHub Actions**.

The included workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) will automatically build and deploy on every push to `main`.
