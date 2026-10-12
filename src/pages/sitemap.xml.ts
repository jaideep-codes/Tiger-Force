import type { APIRoute } from 'astro';
import { articles } from '../data/site';

export const prerender = false;

const pages = ['/', '/gallery', '/clients', '/documents', '/contact', ...articles.map((article) => `/${article.slug}`)];

export const GET: APIRoute = ({ site, url }) => {
  const origin = site?.origin ?? url.origin;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
