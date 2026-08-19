<script>
	import {
		Band,
		Button,
		CtaBand,
		Hero,
		ScrollText,
		SectionHeading,
		Seo,
		ServiceTiles,
		Testimonials,
		TrustBand,
		WorkStack
	} from '#lib/components';
	import { countUp, reveal, revealGroup } from '#lib/motion';
	import { facts, featuredProjects, services, site, steps } from '#lib/content';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		name: site.name,
		image: `${site.url}${site.ogImage}`,
		'@id': `${site.url}/`,
		url: `${site.url}/`,
		telephone: '+919342601256',
		priceRange: '₹₹',
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.streetAddress,
			addressLocality: site.locality,
			postalCode: site.postalCode,
			addressRegion: site.region,
			addressCountry: site.country
		},
		geo: { '@type': 'GeoCoordinates', ...site.geo },
		areaServed: { '@type': 'City', name: site.locality },
		description: site.description,
		sameAs: ['https://www.linkedin.com/company/wurks-studio']
	};
</script>

<Seo
	description="Wurks Studio is a minimalist web design and development studio in Chennai. We build fast, considered websites and web apps that don't look like templates."
	{jsonLd} />

<Hero />

<!--
	The page argues in one order: who trusts us, what we made for them, what they
	said about it, and only then what you could buy. Proof before the menu.
-->
<TrustBand />

<!-- Selected work: the strongest hook, so it comes early. -->
<Band tone="paper">
	<SectionHeading label="Selected work" title="Things we've shipped.">
		<div data-reveal {@attach reveal({ y: 12, delay: 160 })} class="mt-2">
			<Button href="/work" variant="outline" arrow>All projects</Button>
		</div>
	</SectionHeading>

	<div class="mt-14">
		<WorkStack projects={featuredProjects} />
	</div>
</Band>

<!-- Testimonials land straight after the work they are talking about. -->
<Band tone="void">
	<SectionHeading
		label="In their words"
		tone="dark"
		title="What it's like on the other side of the project." />

	<div class="mt-12"><Testimonials tone="dark" /></div>
</Band>

<!-- Services, once there is a reason to care what they cost. -->
<Band tone="paper">
	<SectionHeading
		label="What we do"
		title="Four ways we work with you."
		lead="Pick the one that matches where you are. Each links to exactly what's included, what it costs, and how long it takes." />

	<div class="mt-14">
		<ServiceTiles {services} />
	</div>

	<p data-reveal {@attach reveal({ y: 12, delay: 120 })} class="mt-8 max-w-2xl text-ink-muted">
		Every project gets a fixed quote after one conversation. Starting points are on the <a
			href="/pricing"
			class="font-medium text-ink underline underline-offset-4 transition-colors duration-200 ease-out-expo hover:text-violet"
			>pricing page</a
		>.
	</p>
</Band>

<!-- Philosophy: the scroll-scrubbed statement. -->
<Band tone="sunken">
	<p class="label">Our philosophy</p>
	<ScrollText
		class="mt-8 max-w-5xl text-4xl leading-[1.28] font-medium tracking-tight text-balance">
		Good design looks effortless. That is the hard part. Everything on the page has to earn its
		place, and everything underneath it has to hold up.
	</ScrollText>

	<div class="mt-10">
		<Button href="/process" variant="outline" badge>What that means in practice</Button>
	</div>
</Band>

<!-- Facts: the density the local audience actually scans for. -->
<Band tone="paper" size="flush" border={true} shell={false}>
	<div
		{@attach revealGroup({ y: 16, stagger: 60 })}
		class="shell grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
		{#each facts as fact (fact.label)}
			<div
				data-reveal
				class="flex flex-col gap-2 px-2 py-10 md:items-center md:px-6 md:py-14 md:text-center">
				<p {@attach countUp()} class="text-4xl font-medium tabular-nums">{fact.value}</p>
				<p class="text-sm text-ink-muted">{fact.label}</p>
			</div>
		{/each}
	</div>
</Band>

<!-- Process teaser -->
<Band tone="sunken" border="bottom">
	<SectionHeading
		label="How it works"
		title="Five steps, no mystery."
		lead="You always know what's happening, what's next, and what it costs. That's most of what makes a project painless." />

	<ol
		{@attach revealGroup({ y: 16, stagger: 60 })}
		class="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
		{#each steps as step (step.number)}
			<li data-reveal class="flex flex-col gap-3 bg-surface p-6 md:p-7">
				<span class="label text-violet">{step.number}</span>
				<h3 class="text-lg font-medium">{step.title}</h3>
				<p class="text-sm text-ink-soft">{step.duration}</p>
			</li>
		{/each}
	</ol>

	<div data-reveal {@attach reveal({ y: 12 })} class="mt-10">
		<Button href="/process" variant="outline" arrow>See the full process</Button>
	</div>
</Band>

<CtaBand />
