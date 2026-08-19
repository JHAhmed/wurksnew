/**
 * Starting-from pricing.
 *
 * These are the confirmed floors. They have to stay in step with `startingAt`
 * on the matching service in services.js, which is what the service pages read
 * from, and with the USD line below.
 */
export const tiers = [
	{
		id: 'landing',
		name: 'Landing page',
		startingAt: '₹30,000',
		timeline: '1–2 weeks',
		description:
			'One page that does one job. For launches, campaigns, portfolios and businesses that need a credible presence quickly.',
		includes: [
			'Single page, designed to the pixel',
			'Mobile, tablet and desktop layouts',
			'Enquiry form and WhatsApp routing',
			'Basic SEO and analytics setup',
			'Deployed and live'
		],
		popular: false
	},
	{
		id: 'website',
		name: 'Business website',
		startingAt: '₹60,000',
		timeline: '3–5 weeks',
		description:
			'A full site with room to grow. Several pages, editable content, and a considered path to enquiry.',
		includes: [
			'Five to eight designed pages',
			'Content management for what changes',
			'Structured lead capture journey',
			'SEO groundwork and structured data',
			'Performance tuned for real connections',
			'One month of post-launch support'
		],
		popular: true
	},
	{
		id: 'app',
		name: 'Web app or portal',
		startingAt: '₹1,20,000',
		timeline: '6–12 weeks',
		description:
			'Software rather than a website. Dashboards, booking systems, member portals, admin panels, and the mobile builds that go with them.',
		includes: [
			'Product design across every state',
			'Authentication, roles and data layer',
			'Admin tooling for your team',
			'Mobile app build where it applies',
			'Staging environment throughout',
			'Handover and team walkthrough'
		],
		popular: false
	}
];

export const carePlan = {
	name: 'Care plan',
	startingAt: '₹6,000',
	suffix: '/month',
	description:
		'Ongoing updates, monitoring and improvements once you are live. Optional on every project, cancel any time.',
	includes: [
		'A monthly allowance of changes',
		'Uptime monitoring and fixes',
		'Performance and SEO upkeep',
		'Plain-language monthly report'
	]
};

/**
 * The same starting points in USD, for prospects outside India.
 *
 * Deliberately the same money rather than an international premium: this line
 * sits directly beneath the rupee figures, so anyone who converts one into the
 * other finds them agreeing. Rounded up from roughly ₹88 to the dollar, and
 * worth revisiting if the rate moves far.
 */
export const internationalNote =
	'Working with us from outside India? Landing pages start at $350, business websites at $700, web apps at $1,500. Quoted and invoiced in USD.';

/** What actually moves a quote up or down, stated so nobody has to guess. */
export const priceFactors = [
	{
		title: 'How many pages, and how different they are',
		body: 'Ten pages built from three layouts is a much smaller job than five pages that each need their own design.'
	},
	{
		title: 'Whether content is ready',
		body: 'Copy and images in hand shortens the timeline noticeably. If they are not ready, we can help. That gets scoped separately.'
	},
	{
		title: 'How much has to be editable',
		body: 'Every part of the site you want to change yourself adds build time. We usually recommend making less editable than people expect.'
	},
	{
		title: 'Custom functionality',
		body: 'Payments, bookings, logins, dashboards and integrations are the largest single factor in a quote.'
	},
	{
		title: 'Motion and interaction',
		body: 'The scroll choreography and interaction work we are known for takes real time. Optional, and worth it when the brand calls for it.'
	}
];
