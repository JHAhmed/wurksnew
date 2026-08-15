import { projects, services, site } from '#lib/content';

export const prerender = true;

const staticRoutes = [
	{ path: '/', priority: '1.0', changefreq: 'monthly' },
	{ path: '/work', priority: '0.9', changefreq: 'monthly' },
	{ path: '/services', priority: '0.9', changefreq: 'monthly' },
	{ path: '/process', priority: '0.7', changefreq: 'yearly' },
	{ path: '/pricing', priority: '0.8', changefreq: 'monthly' },
	{ path: '/studio', priority: '0.7', changefreq: 'yearly' },
	{ path: '/contact', priority: '0.8', changefreq: 'yearly' },
	{ path: '/legal/terms-and-conditions', priority: '0.2', changefreq: 'yearly' }
];

export function GET() {
	const urls = [
		...staticRoutes,
		...services.map((s) => ({
			path: `/services/${s.slug}`,
			priority: '0.8',
			changefreq: 'monthly'
		})),
		...projects.map((p) => ({ path: `/work/${p.slug}`, priority: '0.7', changefreq: 'monthly' }))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ path, priority, changefreq }) =>
			`\t<url>\n\t\t<loc>${site.url}${path}</loc>\n\t\t<changefreq>${changefreq}</changefreq>\n\t\t<priority>${priority}</priority>\n\t</url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
