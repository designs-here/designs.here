// The sitemap: every page worth finding in a search. Sign-in, the account
// area and the picture used for link previews are left out.
import type { APIRoute } from 'astro';
import { designs } from '../data/designs';
import { shipped } from '../data/shipped';
import { topics } from '../data/topics';
import { builds } from '../data/builds';

const pages = ['/', '/designs/', '/shipped/', '/pro/', '/skills/', '/mcp/', ...builds.map((build) => `/build/${build.slug}/`), '/affiliates/', ...topics.map((topic) => `/${topic.slug}/`), '/licence/', '/terms/', '/privacy/'];

export const GET: APIRoute = ({ site }) => {
  const entries = [
    ...pages.map((path) => ({ path, date: '' })),
    ...designs.map((design) => ({ path: `/designs/${design.slug}/`, date: shipped[design.slug] ?? '' })),
  ];
  const urls = entries
    .map(({ path, date }) => `  <url><loc>${new URL(path, site).href}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
