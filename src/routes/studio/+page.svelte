<script>
	import {
		Button,
		ClientMark,
		CtaBand,
		Marquee,
		ScrollText,
		Seo,
		Testimonials
	} from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { clients, contact, facts, principles, site } from '#lib/content';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: site.name,
		url: site.url,
		email: contact.email,
		telephone: `+${contact.phone.replace('+', '')}`,
		foundingDate: String(site.founded),
		address: {
			'@type': 'PostalAddress',
			addressLocality: site.locality,
			addressRegion: site.region,
			addressCountry: site.country
		},
		sameAs: [contact.linkedin]
	};
</script>

<Seo
	title="Studio"
	description="Wurks Studio is a small web design and development studio in Chennai, building fast, considered websites and web apps since {site.founded}."
	{jsonLd}
/>

<section class="shell pb-14 md:pb-20">
	<p class="label">The studio</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
		Small studio. Chennai. Unreasonable about details.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted"
	>
		Wurks Studio designs and builds for the web. We work with a small number of clients at a time,
		which is the only honest way to give a project the attention it needs.
	</p>
</section>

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

<section class="shell band">
	<div class="grid gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
		<h2 class="label md:pt-2">Why we exist</h2>

		<div class="flex max-w-3xl flex-col gap-7 text-xl leading-relaxed text-ink-muted">
			<p data-reveal {@attach reveal({ y: 16 })}>
				Most business websites in India are built to be delivered, not to be used. They load slowly,
				say everything at once, and leave the visitor to work out what matters. It's not a taste
				problem. Nobody was accountable for the result.
			</p>
			<p data-reveal {@attach reveal({ y: 16, delay: 60 })}>
				We started Wurks because the alternative shouldn't be expensive or foreign. A business in
				Chennai should be able to get a site as considered as anything coming out of London or
				Berlin, from people who'll pick up the phone.
			</p>
			<p data-reveal {@attach reveal({ y: 16, delay: 120 })}>
				That means restraint, not emptiness. Everything on a page should be earning its place. That
				includes the parts that make a cautious buyer feel safe: real prices, real timelines, real
				names, a real reply.
			</p>
		</div>
	</div>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell">
		<p class="label">What we hold to</p>
		<div {@attach revealGroup({ y: 18, stagger: 70 })} class="mt-10 grid gap-4 md:grid-cols-2">
			{#each principles as principle (principle.title)}
				<div data-reveal class="rounded-xl border border-line bg-surface p-7 md:p-9">
					<h3 class="text-2xl font-medium">{principle.title}</h3>
					<p class="mt-4 text-lg text-ink-muted">{principle.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="shell band">
	<ScrollText class="max-w-5xl text-4xl leading-[1.28] font-medium tracking-tight text-balance">
		Good design isn't decoration. It isn't emptiness either. It's the decision about what deserves
		attention, made on purpose, by someone who cares whether it works.
	</ScrollText>
</section>

<section class="border-y border-line bg-sunken py-8 md:py-10">
	<p class="label shell mb-7">Studios and businesses we've worked with</p>
	<Marquee items={clients}>
		{#snippet entry(client)}
			<ClientMark {client} />
		{/snippet}
	</Marquee>
</section>

<section class="shell band">
	<p class="label">In their words</p>
	<div class="mt-10"><Testimonials /></div>

	<div data-reveal {@attach reveal({ y: 12 })} class="mt-12 flex flex-wrap gap-3">
		<Button href="/work" variant="outline" arrow>See the work</Button>
		<Button href="/contact" variant="ghost">Contact the studio</Button>
	</div>
</section>

<CtaBand />
