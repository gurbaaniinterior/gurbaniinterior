// Local prototype sitemap readiness; domain is deliberately loopback until approval.
import type { APIRoute } from 'astro';
import { projects, services, origin } from '../data/site';
export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/work/',
    '/services/',
    '/about/',
    '/reviews/',
    '/contact/',
    '/online-interior-design-consultation/',
    '/interior-designer-in-sirsa-haryana/',
    ...projects.map((p) => `/projects/${p.slug}/`),
    ...services.map((s) => `/services/${s.slug}/`),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${origin}${p}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
