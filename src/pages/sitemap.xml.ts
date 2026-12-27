import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/url';

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}

export const GET: APIRoute = async ({ site }) => {
  const baseSite = site ?? new URL('https://pranaygupta08.github.io');
  const projects = await getCollection('projects');
  const posts = await getCollection('blog');

  const entries: SitemapEntry[] = [
    { path: '/', changefreq: 'monthly', priority: '1.0' },
    { path: '/projects/', changefreq: 'monthly', priority: '0.8' },
    { path: '/blog/', changefreq: 'monthly', priority: '0.8' },
    ...projects.map((project) => ({
      path: `/projects/${project.id}/`,
      lastmod: project.data.date.toISOString().split('T')[0],
      changefreq: 'yearly',
      priority: '0.7',
    })),
    ...posts.map((post) => ({
      path: `/blog/${post.id}/`,
      lastmod: post.data.date.toISOString().split('T')[0],
      changefreq: 'yearly',
      priority: '0.7',
    })),
  ];

  const urls = entries
    .map(({ path, lastmod, changefreq, priority }) => {
      const loc = new URL(withBase(path), baseSite).toString();
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
