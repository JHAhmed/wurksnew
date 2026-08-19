/**
 * Case studies.
 *
 * Everything here is drawn from work that actually shipped. Where a field would
 * need a number we cannot verify (traffic lift, conversion rate, revenue), it is
 * left out rather than invented. See `year: null` and the absence of a metrics
 * block. Fill those in and they become the strongest thing on the page.
 */

export const projects = [
	{
		slug: 'transforma',
		title: 'Transforma',
		client: 'Transforma',
		category: 'Website',
		industry: 'Scholarly & educational publishing',
		location: 'India, serving global publishers',
		year: null,
		featured: true,
		accent: 'violet',
		flagship: true,
		summary:
			'A full digital presence for a publishing services company with six products and twenty years of history.',
		excerpt:
			'Transforma has been doing this since 2002, processes millions of pages, and sells six separate products to some of the most conservative buyers in the world. All of that had to fit on one site without feeling like a catalogue.',
		image: '/work/transforma.webp',
		imageAlt: 'The Transforma website, intelligent publishing for global scale',
		// TODO: swap to https://www.transforma.in/ once the domain goes live.
		link: 'https://transforma-in.pages.dev/',
		linkLabel: 'View live site',
		services: ['Web design', 'Web development', 'Motion', 'Content architecture'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' },
			{ id: 'cloudflare', label: 'Cloudflare Pages' }
		],
		role: 'Design & build, end to end',
		timeline: 'Multi-phase engagement',
		challenge:
			'Transforma sells to scholarly and educational publishers, who are careful, technical, and slow to switch vendors. The company had two decades of credibility, six products, three service lines and a global client list, and no single place that made sense of any of it. The site had to carry an enormous amount of information while still reading as a modern software company rather than an outsourcing vendor.',
		approach: [
			{
				title: 'Structure before surface',
				body: 'We mapped the whole offering first: products, services, technology, company. Six products became one navigable ecosystem, each with its own audience named on the card, so a production manager and a journal editor can both find their way in seconds.'
			},
			{
				title: 'Proof stated in numbers',
				body: 'Twenty years, fifteen million pages, a hundred partners. These sit near the top rather than buried in an about page, because in this industry track record is the product.'
			},
			{
				title: 'Motion that carries the eye, not the page',
				body: 'The site moves, but every piece of motion is doing a job: leading the reader through the ecosystem, revealing structure, marking transitions. Nothing loops for decoration.'
			},
			{
				title: 'Built to keep growing',
				body: 'Product pages, demo pages, news and events all share a component system, so the site can expand as products ship without a redesign each time.'
			}
		],
		delivered: [
			'Full multi-page site across products, services and company',
			'Product ecosystem with six individual offerings',
			'Design system supporting ongoing expansion',
			'Scroll-choreographed sections throughout',
			'Demo request and enquiry routing',
			'Performance and SEO groundwork'
		]
	},
	{
		slug: 'audire',
		title: 'Audire',
		client: 'Audire',
		category: 'Website',
		industry: 'AV & home automation',
		location: 'India',
		year: null,
		featured: true,
		accent: 'void',
		summary: 'A complete redesign for one of India’s leading high-end AV and automation companies.',
		excerpt:
			'Audire sells calm, expensive, invisible technology. The old site sold none of that. We rebuilt it around motion and restraint, so the site feels like the product.',
		image: '/work/audire.webp',
		imageAlt: 'The redesigned Audire website shown on a laptop',
		link: 'https://audire-updated.vercel.app/',
		linkLabel: 'View live site',
		services: ['Web design', 'Web development', 'Motion'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'gsap', label: 'GSAP' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' },
			{ id: 'vercel', label: 'Vercel' }
		],
		role: 'Design & build, end to end',
		timeline: 'Full redesign',
		challenge:
			'Audire occupies the top end of a market where most competitors present themselves with stock photography and spec sheets. The brand’s actual product, discreet and beautifully engineered, was being described rather than demonstrated. The site had to convince an architect or a homeowner spending lakhs that this studio understood restraint.',
		approach: [
			{
				title: 'Design for the room, not the spec sheet',
				body: 'We led with atmosphere over feature lists. Large imagery, generous negative space, and typography with enough confidence to sit still. Specifications stayed. They moved below the point where the visitor had already been persuaded.'
			},
			{
				title: 'Motion as the demonstration',
				body: 'GSAP-driven scroll choreography carries the visitor through each system rather than dropping them into a grid. The animation is the argument: this is what considered engineering feels like.'
			},
			{
				title: 'Built to stay fast under all that motion',
				body: 'Every animated sequence is compositor-friendly and torn down when off-screen, so the experience holds up on a mid-range phone as well as a studio display.'
			}
		],
		delivered: [
			'Full visual identity applied across the site',
			'Scroll-choreographed product and systems pages',
			'Responsive layouts from 360px to ultrawide',
			'Enquiry routing for high-intent leads'
		]
	},
	{
		slug: 'metromale-clinic',
		title: 'Metromale Clinic',
		client: 'Metromale Clinic & Fertility Center',
		category: 'Mobile app',
		industry: 'Healthcare',
		location: 'Chennai',
		year: null,
		featured: true,
		accent: 'violet',
		summary:
			'A patient app for appointments, content and products, plus the admin panel that runs it.',
		excerpt:
			'Healthcare apps are usually where good design goes to die. This one had to be usable by an anxious patient on a bad connection, and by clinic staff with no training.',
		image: '/work/metromale.webp',
		imageAlt: 'Screens from the Metromale Clinic patient app',
		link: 'https://play.google.com/store/apps/details?id=com.metromaleclinic.metromale',
		linkLabel: 'View on Google Play',
		services: ['Product design', 'App development', 'Admin tooling'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'capacitor', label: 'Capacitor' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' }
		],
		role: 'Product design, app build, admin panel',
		timeline: 'Multi-phase engagement',
		challenge:
			'The clinic needed patients to book appointments, read trustworthy content and buy products without calling the front desk. Staff needed to manage all of it without a developer in the loop. Two very different audiences, one codebase, and a subject matter where a confusing interface actively costs people their health.',
		approach: [
			{
				title: 'One codebase, two surfaces',
				body: 'SvelteKit with Capacitor let us ship a genuine mobile app and a companion web admin from a shared foundation. A fraction of the cost of two native builds, with none of the usual hybrid sluggishness.'
			},
			{
				title: 'Designed for the worst case',
				body: 'Large touch targets, plain language, and flows that survive a dropped connection mid-booking. We designed the error states before the happy path, because in healthcare those are the ones that matter.'
			},
			{
				title: 'An admin panel staff actually use',
				body: 'Appointments, content and catalogue are all editable by the clinic without friction or training. Nothing routes back through us to change a price or publish an article.'
			}
		],
		delivered: [
			'Published Android application',
			'Appointment booking and management',
			'Content library and product catalogue',
			'Web admin panel for clinic staff'
		]
	},
	{
		slug: 'daystar-solar',
		title: 'Daystar Solar',
		client: 'Daystar Solar',
		category: 'Website',
		industry: 'Renewable energy',
		location: 'India',
		year: null,
		featured: true,
		accent: 'lime',
		summary: 'A rebuilt website tuned around one job: turning visitors into qualified leads.',
		excerpt:
			'Solar is a considered purchase with a long decision window. The site’s job was to answer questions in order, and make the enquiry the obvious next step.',
		image: '/work/daystar-solar.webp',
		imageAlt: 'The Daystar Solar website homepage',
		link: 'https://daystarsolar.co.in/',
		linkLabel: 'View live site',
		services: ['Web design', 'Web development', 'CMS'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' },
			{ id: 'contentful', label: 'Contentful' },
			{ id: 'vercel', label: 'Vercel' }
		],
		role: 'Redesign & rebuild',
		timeline: 'Full redesign',
		challenge:
			'The previous site treated every visitor identically, whether they were a homeowner comparing quotes or a business evaluating a rooftop installation. Content was static, slow to update, and the path to an enquiry was buried.',
		approach: [
			{
				title: 'Sequence the objections',
				body: 'We mapped the questions a solar buyer asks. Cost, savings, subsidies, installation, warranty. Then laid the page out in that order. The enquiry form appears at the point the visitor is ready, not before.'
			},
			{
				title: 'Content the team can move',
				body: 'Contentful drives the pages that change often, so projects, offers and copy update without a deploy.'
			},
			{
				title: 'Fast enough for a rural 4G connection',
				body: 'Optimised routing, compressed imagery and minimal client JavaScript. The site is quick on the connections the customers actually have.'
			}
		],
		delivered: [
			'Full site redesign and rebuild',
			'CMS-driven content for the team',
			'Restructured lead capture journey',
			'Performance and SEO groundwork'
		]
	},
	{
		slug: 'zinda-education',
		title: 'Zinda Education',
		client: 'Zinda Education',
		category: 'Website',
		industry: 'Education',
		location: 'India',
		year: null,
		featured: false,
		accent: 'violet',
		summary: 'A minimal education site carrying a full student application system behind it.',
		excerpt:
			'A clean front end doing quiet, heavy lifting: a multi-field student application, validation, and an admin panel to review every submission.',
		image: '/work/zinda.webp',
		imageAlt: 'The Zinda Education website',
		link: 'https://zindaeducation.com/',
		linkLabel: 'View live site',
		services: ['Web design', 'Web development', 'Admin tooling'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' },
			{ id: 'appwrite', label: 'Appwrite' }
		],
		role: 'Design, build & admin panel',
		timeline: 'Full build',
		challenge:
			'Prospective students needed to apply online without abandoning a long form halfway, and staff needed to review applications without a spreadsheet. The institution also wanted a presence that felt current rather than institutional.',
		approach: [
			{
				title: 'A long form that does not feel long',
				body: 'The application is broken into stages with visible progress and forgiving validation, so a mistake at step four never costs the work done at step one.'
			},
			{
				title: 'Review tooling from day one',
				body: 'Every submission lands in an admin panel built for scanning quickly. Filterable, readable, exportable.'
			},
			{
				title: 'Restraint as a signal of quality',
				body: 'Clean typography and generous spacing to separate the institution from the cluttered norm in the category.'
			}
		],
		delivered: [
			'Marketing site and programme pages',
			'Multi-step student application form',
			'Admin panel for reviewing applications',
			'Performance-first build'
		]
	},
	{
		slug: 'hijrah-portal',
		title: 'Hijrah Portal',
		client: 'Proflo Biz Intelligence Solutions',
		category: 'Web app',
		industry: 'SaaS',
		location: 'India',
		year: null,
		featured: false,
		accent: 'void',
		wip: true,
		summary: 'A clean, minimal SaaS portal with a full admin layer behind it.',
		excerpt:
			'A software product, not a brochure. It gets operated daily, so every decision was made for the tenth use rather than the first.',
		image: '/work/hijrah.webp',
		imageAlt: 'The Hijrah Portal interface',
		link: 'https://hijrah-portal.vercel.app/',
		linkLabel: 'View the work in progress',
		services: ['Product design', 'Web app development'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'appwrite', label: 'Appwrite' }
		],
		role: 'Product design & development',
		timeline: 'Ongoing',
		challenge:
			'Proflo needed a product surface that felt credible to business customers, with an administrative layer capable of running the whole operation behind it. On a startup budget and timeline.',
		approach: [
			{
				title: 'Design for the tenth use',
				body: 'Marketing sites are designed for first impressions; tools are designed for repetition. Density, keyboard reach and predictable placement took priority over decoration.'
			},
			{
				title: 'Appwrite for speed of build',
				body: 'Auth, data and storage handled by Appwrite so the budget went into the product surface rather than rebuilding infrastructure.'
			}
		],
		delivered: [
			'Product interface and design system',
			'Administrative panel',
			'Authentication and data layer'
		]
	},
	{
		slug: 'ur-design',
		title: 'UR Design',
		client: 'UR Design Ltd',
		category: 'Website',
		industry: 'Design & build',
		location: 'United Kingdom',
		year: null,
		featured: false,
		accent: 'lime',
		summary: 'A UK design-and-build studio, rebuilt around a streamlined path to enquiry.',
		excerpt:
			'Proof the studio travels: a UK client, a minimal rebuild, and a user journey shortened until the enquiry was never more than a scroll away.',
		image: '/work/urdesign.webp',
		imageAlt: 'The UR Design website',
		link: 'https://urdesignltd.co.uk/',
		linkLabel: 'View live site',
		services: ['Web design', 'Web development'],
		stack: [
			{ id: 'svelte', label: 'SvelteKit' },
			{ id: 'tailwindcss', label: 'Tailwind CSS' },
			{ id: 'vercel', label: 'Vercel' }
		],
		role: 'Redesign & rebuild',
		timeline: 'Full redesign',
		challenge:
			'A design-led company whose website undersold the work. It needed to look like the standard of the projects in the portfolio, and get prospective clients to an enquiry with less wandering.',
		approach: [
			{
				title: 'Let the work carry the page',
				body: 'Project imagery given room to breathe, with typography and structure receding so the portfolio does the persuading.'
			},
			{
				title: 'Shorten the path',
				body: 'The route from landing to enquiry was cut down and repeated at each natural decision point, without resorting to interruption.'
			}
		],
		delivered: [
			'Full redesign and rebuild',
			'Portfolio presentation system',
			'Streamlined enquiry journey',
			'Performance-focused implementation'
		]
	}
];

export const categories = ['All', ...new Set(projects.map((p) => p.category))];

export function getProject(slug) {
	return projects.find((p) => p.slug === slug);
}

/** The next project in the list, wrapping around. Used by case-study footers. */
export function getNextProject(slug) {
	const i = projects.findIndex((p) => p.slug === slug);
	if (i === -1) return projects[0];
	return projects[(i + 1) % projects.length];
}

export const featuredProjects = projects.filter((p) => p.featured);
