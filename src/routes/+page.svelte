<script>
	import {
		Button,
		ClientMark,
		CtaBand,
		Hero,
		Marquee,
		ScrollText,
		SectionHeading,
		Seo,
		Testimonials,
		WorkStack
	} from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { clients, facts, featuredProjects, services, site, steps } from '#lib/content';
	import ArrowRight from '~icons/ph/arrow-right-bold';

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
	description="Wurks Studio is a minimalist web design and development studio in Chennai. We build fast, considered websites and web apps. From ₹15,000. See our work."
	{jsonLd}
/>

<Hero />

<!-- Proof immediately after the hero: the studio's claim, then other people's. -->
<section class="shell pb-16 md:pb-24">
	<Testimonials />
</section>

<section class="border-y border-line bg-sunken py-8 md:py-10">
	<p class="label shell mb-7">Trusted by</p>
	<Marquee items={clients}>
		{#snippet entry(client)}
			<ClientMark {client} />
		{/snippet}
	</Marquee>
</section>

<!-- Philosophy: the scroll-scrubbed statement. -->
<section class="shell band">
	<p class="label">Our philosophy</p>
	<ScrollText
		class="mt-8 max-w-5xl text-4xl leading-[1.28] font-medium tracking-tight text-balance"
	>
		Good design looks effortless. That is the hard part. Everything on the page has to earn its
		place, and everything underneath it has to hold up.
	</ScrollText>

	<div class="mt-10">
		<Button href="/process" variant="outline" badge>What that means in practice</Button>
	</div>
</section>

<!-- Services -->
<section class="band border-t border-line bg-sunken">
	<div class="shell">
		<SectionHeading
			label="What we do"
			title="Four ways we work with you."
			lead="Pick the one that matches where you are. Each links to exactly what's included, what it costs, and how long it takes."
		/>

		<div
			{@attach revealGroup({ y: 20, stagger: 70 })}
			class="mt-14 grid gap-4 md:grid-cols-2"
		>
			{#each services as service (service.slug)}
				<a
					data-reveal
					href="/services/{service.slug}"
					class="group flex h-full flex-col rounded-xl border border-line bg-surface p-7 hover:border-line-strong hover:shadow-subtle md:p-9"
				>
					<div class="flex items-start justify-between gap-6">
						<h3 class="text-2xl font-medium">{service.name}</h3>
						<span
							class="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-[background-color,border-color,color] duration-200 ease-out-expo group-hover:border-violet group-hover:bg-violet group-hover:text-white"
						>
							<ArrowRight class="size-3.5" />
						</span>
					</div>

					<p class="mt-3 text-lg text-ink-muted">{service.tagline}</p>

					<div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
						<p class="text-sm">
							<span class="text-ink-soft">From</span>
							<span class="font-medium">{service.startingAt}{service.priceSuffix ?? ''}</span>
						</p>
						<p class="text-sm text-ink-soft">{service.timeline}</p>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Selected work -->
<section class="shell band">
	<SectionHeading label="Selected work" title="Things we've shipped.">
		<div data-reveal {@attach reveal({ y: 12, delay: 160 })} class="mt-2">
			<Button href="/work" variant="outline" arrow>All projects</Button>
		</div>
	</SectionHeading>

	<div class="mt-14">
		<WorkStack projects={featuredProjects} />
	</div>
</section>

<!-- Facts: the density the local audience actually scans for. -->
<section class="border-y border-line bg-sunken">
	<div
		{@attach revealGroup({ y: 16, stagger: 60 })}
		class="shell grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x"
	>
		{#each facts as fact (fact.label)}
			<div
				data-reveal
				class="flex flex-col gap-2 px-2 py-10 md:items-center md:px-6 md:py-14 md:text-center"
			>
				<p class="text-4xl font-medium">{fact.value}</p>
				<p class="text-sm text-ink-muted">{fact.label}</p>
			</div>
		{/each}
	</div>
</section>

<!-- Process teaser -->
<section class="shell band">
	<SectionHeading
		label="How it works"
		title="Five steps, no mystery."
		lead="You always know what's happening, what's next, and what it costs. That's most of what makes a project painless."
	/>

	<ol
		{@attach revealGroup({ y: 16, stagger: 60 })}
		class="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5"
	>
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
</section>

<CtaBand />
