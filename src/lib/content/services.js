/**
 * Service lines. Each one is a standalone landing page with its own audience,
 * objections and call to action, so a single precise link can be sent to a
 * prospect, and each can rank on its own terms.
 */
export const services = [
	{
		slug: 'web-design',
		name: 'Web design',
		short: 'Design',
		tagline: 'Interfaces that look expensive and behave obviously.',
		intro:
			'Design is not decoration applied at the end. It is the decision about what a visitor sees first, what they understand without being told, and what they do next. We make those decisions on purpose, then draw them.',
		accent: 'violet',
		startingAt: '₹15,000',
		timeline: '1–3 weeks',
		forWho: [
			'You have a business that looks smaller online than it is',
			'Your site was built from a template and it shows',
			'You are launching something and the first impression matters'
		],
		deliverables: [
			{
				title: 'Interface design',
				body: 'Every screen, every state, drawn to the pixel. Not a homepage mockup and a shrug at the rest.'
			},
			{
				title: 'Design system',
				body: 'Type scale, colour, spacing and components defined as a system, so the site stays consistent as it grows.'
			},
			{
				title: 'Responsive layouts',
				body: 'Designed at phone, tablet and desktop widths. Most of your visitors are on a phone. We design for them first.'
			},
			{
				title: 'Microinteractions',
				body: 'Hover, focus, loading and error states, all specified. These are the details that separate considered work from competent work.'
			}
		],
		faqs: [
			{
				q: 'Do I need a brand before you can design my site?',
				a: 'No. If you have a logo and some sense of how you want to come across, that is enough to start. We will build the visual system around it.'
			},
			{
				q: 'Will I see designs before anything is built?',
				a: 'Always. Nothing gets built until you have seen and approved the design. Revisions happen at the design stage, where they are cheap.'
			}
		],
		relatedWork: ['audire', 'ur-design']
	},
	{
		slug: 'web-development',
		name: 'Web development',
		short: 'Development',
		tagline: 'Fast sites, built properly, that you can actually update.',
		intro:
			'A site that takes six seconds to load on a phone has already lost. We build with SvelteKit and ship the least JavaScript we can, so the site stays quick on the connections your customers actually have.',
		accent: 'void',
		startingAt: '₹15,000',
		timeline: '2–5 weeks',
		forWho: [
			'Your current site is slow and you can feel it costing you',
			'You need to update content without calling a developer',
			'You have a design and need it built exactly as drawn'
		],
		deliverables: [
			{
				title: 'Production build',
				body: 'SvelteKit, deployed and monitored, built to the design without approximation.'
			},
			{
				title: 'Content management',
				body: 'The parts that change often become editable by you. The parts that do not stay fast and static.'
			},
			{
				title: 'Performance & SEO groundwork',
				body: 'Semantic markup, metadata, structured data, sitemaps, image optimisation and Core Web Vitals attended to as part of the build, not sold back to you later.'
			},
			{
				title: 'Integrations',
				body: 'Payments, email, CRM, analytics, WhatsApp, maps. Wired up and tested.'
			}
		],
		faqs: [
			{
				q: 'Can you work with my existing design or Figma file?',
				a: 'Yes. If you arrive with a finished design we can build it directly, which usually shortens the timeline and the cost.'
			},
			{
				q: 'Who owns the code?',
				a: 'You do, on final payment. It is handed over in a repository in your name with no lock-in.'
			}
		],
		relatedWork: ['daystar-solar', 'ur-design']
	},
	{
		slug: 'web-apps',
		name: 'Web apps & portals',
		short: 'Apps',
		tagline: 'Software your team runs the business on.',
		intro:
			'For when a website is not enough. Dashboards, admin panels, booking systems, member portals, internal tools. Designed for the tenth use rather than the first, because that is where the time actually goes.',
		accent: 'violet',
		startingAt: '₹1,20,000',
		timeline: '6–12 weeks',
		forWho: [
			'Your operations run on spreadsheets and WhatsApp messages',
			'You need customers to book, apply, or manage something themselves',
			'You are building a product and need the first real version'
		],
		deliverables: [
			{
				title: 'Product design',
				body: 'Flows, screens and states mapped before a line is written. Including the empty, loading and error cases that usually get skipped.'
			},
			{
				title: 'Application build',
				body: 'Authentication, roles, data and business logic, built on Appwrite or Supabase so the budget goes into your product rather than into rebuilding infrastructure.'
			},
			{
				title: 'Admin tooling',
				body: 'The panel your team uses daily, designed with the same care as the customer-facing side.'
			},
			{
				title: 'Mobile where it makes sense',
				body: 'Capacitor lets one well-built codebase reach the app stores without the cost of separate native builds.'
			}
		],
		faqs: [
			{
				q: 'Can you take over a half-finished project?',
				a: 'Sometimes. We will review the existing code and tell you whether continuing or restarting is genuinely cheaper. Including when the answer costs us work.'
			},
			{
				q: 'What happens after launch?',
				a: 'Most app clients move onto a care plan for ongoing fixes, changes and support. It is optional, never bundled in silently.'
			}
		],
		relatedWork: ['metromale-clinic', 'hijrah-portal', 'zinda-education']
	},
	{
		slug: 'care-and-growth',
		name: 'Care & growth',
		short: 'Care',
		tagline: 'The part most studios disappear after.',
		intro:
			'A website is not a delivery. It is an asset. Care plans cover the updates, fixes, monitoring and steady improvements that keep it earning, so you are not hunting for a developer every time something needs changing.',
		accent: 'lime',
		startingAt: '₹5,000',
		priceSuffix: '/month',
		timeline: 'Monthly, cancel anytime',
		forWho: [
			'Your site works but nobody is looking after it',
			'You want changes made without a quote every time',
			'You need someone accountable when something breaks'
		],
		deliverables: [
			{
				title: 'Updates & fixes',
				body: 'A monthly allowance of content and design changes, handled without a new quote each time.'
			},
			{
				title: 'Monitoring & uptime',
				body: 'We find out the site is down before you do, and before your customers do.'
			},
			{
				title: 'Performance & SEO upkeep',
				body: 'Ongoing attention to speed, search visibility and technical health as the site grows.'
			},
			{
				title: 'Reporting',
				body: 'A plain-language monthly note on what changed, what it did, and what is worth doing next.'
			}
		],
		faqs: [
			{
				q: 'Do I have to take a care plan?',
				a: 'No. Every project can be handed over complete and self-sufficient. The plan exists because most clients would rather not think about it.'
			},
			{
				q: 'Can you look after a site you did not build?',
				a: 'Usually yes, after a short technical review to see what we would be taking on.'
			}
		],
		relatedWork: ['daystar-solar', 'audire']
	}
];

export function getService(slug) {
	return services.find((s) => s.slug === slug);
}
