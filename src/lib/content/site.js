import { products } from './products.js';

export const site = {
	name: 'Wurks Studio',
	// www is the canonical host: it is what the DNS actually serves and what
	// Google has indexed, while the bare domain 308s here. Every canonical,
	// og:url, sitemap entry and JSON-LD id is built from this, so it must match
	// the host that answers with a 200 or we publish a canonical that redirects.
	url: 'https://www.wurks.studio',
	tagline: 'Minimalist web design & development',
	description:
		'Wurks Studio is a web design and development studio in Chennai. We build fast, considered websites and web apps for businesses that want to be taken seriously online.',
	locality: 'Chennai',
	region: 'TN',
	country: 'IN',
	postalCode: '600012',
	streetAddress: 'Jamalia, Perambur High Road',
	geo: { latitude: 13.1143, longitude: 80.2435 },
	founded: 2020,
	ogImage: '/ogimage.png'
};

export const contact = {
	email: 'haneef@wurks.studio',
	phoneDisplay: '+91 93426 01256',
	phone: '+919342601256',
	whatsapp:
		'https://wa.me/919342601256?text=Hi%20Wurks%20Studio%2C%20I%27d%20like%20to%20talk%20about%20a%20project.',
	linkedin: 'https://www.linkedin.com/company/wurks-studio',
	// Set the expectation explicitly. It is one of the strongest trust signals a
	// small studio has, and it costs nothing to honour.
	responseTime: 'Replies within one working day'
};

export const nav = [
	{ name: 'Work', href: '/work' },
	{ name: 'Services', href: '/services' },
	{ name: 'Process', href: '/process' },
	{ name: 'Pricing', href: '/pricing' },
	{
		name: 'Studio',
		href: '/studio',
		// Rendered as a dropdown under the Studio link. The product entries are
		// built from products.js so the anchors always match the ids on /studio.
		children: [
			{ name: 'The studio', note: 'Who we are and how we work', href: '/studio' },
			...products.map((p) => ({
				name: p.name,
				note: p.navNote,
				href: `/studio#${p.slug}`
			}))
		]
	}
];

export const footerNav = [
	{
		title: 'Studio',
		links: [
			{ name: 'About', href: '/studio' },
			{ name: 'Process', href: '/process' },
			{ name: 'Pricing', href: '/pricing' },
			{ name: 'Our products', href: '/studio#products' },
			{ name: 'Contact', href: '/contact' }
		]
	},
	{
		title: 'Services',
		links: [
			{ name: 'Web design', href: '/services/web-design' },
			{ name: 'Web development', href: '/services/web-development' },
			{ name: 'Web apps & portals', href: '/services/web-apps' },
			{ name: 'Care & growth', href: '/services/care-and-growth' }
		]
	},
	{
		title: 'Work',
		links: [
			{ name: 'All projects', href: '/work' },
			{ name: 'Audire', href: '/work/audire' },
			{ name: 'Metromale Clinic', href: '/work/metromale-clinic' },
			{ name: 'Daystar Solar', href: '/work/daystar-solar' }
		]
	}
];

/**
 * Studio facts carried over from the previous site. Kept in one place so they
 * only ever need updating once.
 */
export const facts = [
	{ value: '5+', label: 'Years building for the web' },
	{ value: '20+', label: 'Projects delivered' },
	{ value: '6–12', label: 'Week typical project cycle' },
	{ value: '1 day', label: 'Typical reply time' }
];

/**
 * Clients for the trust band.
 *
 * `logo` points at a file in static/clients/. The four that exist were pulled
 * from the clients' own sites; the rest fall back to a styled wordmark until
 * artwork is supplied, so the band reads correctly either way.
 *
 * The marquee renders every mark in a single ink colour, which is why a
 * white-on-transparent file (UR Design) and a pale one (Daystar) both work.
 * Any new file just needs a transparent background and trimmed edges.
 */
export const clients = [
	{ name: 'Transforma', logo: '/clients/transforma.svg' },
	{ name: 'Audire', logo: '/clients/audire.svg' },
	{ name: 'Daystar Solar', logo: '/clients/daystar-solar.png' },
	{ name: 'UR Design', logo: '/clients/ur-design.svg' },
	{ name: 'Metromale Clinic', logo: '/clients/metromale-clinic.png' },
	// { name: 'Zinda Education', logo: '/clients/zinda-education.svg' },
	{ name: 'Proflo Biz Intelligence', logo: '/clients/pbis.webp' }
	// { name: 'CloudCam', logo: '/clients/cloudcam.svg' },
	// { name: 'Baseline Studio', logo: '/clients/baseline-studio.svg' }
];
