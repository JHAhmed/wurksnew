<script>
	import {
		Band,
		Button,
		ClientMark,
		CtaBand,
		Marquee,
		PageHeader,
		ProductPanels,
		ScrollText,
		SectionHeading,
		Seo,
		Sticker,
		Testimonials
	} from '#lib/components';
	import { countUp, reveal, revealGroup } from '#lib/motion';
	import { clients, contact, facts, principles, products, site } from '#lib/content';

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

	// A little rotation each way so the group reads as laid down by hand rather
	// than as a grid that happens to be crooked.
	const tilts = ['-1.1deg', '0.9deg', '0.7deg', '-0.8deg'];
</script>

<Seo
	title="Studio"
	description="Wurks Studio is a small web design and development studio in Chennai, building fast, considered websites and web apps since {site.founded}."
	{jsonLd} />

<PageHeader
	variant="split"
	label="The studio"
	title="Small studio. Chennai. Unreasonable about details."
	lead="Wurks Studio designs and builds for the web. We work with a small number of clients at a time, which is the only honest way to give a project the attention it needs.">
	{#snippet aside()}
		<div><Sticker tone="blush" rotate={-2}>Founded {site.founded}</Sticker></div>
	{/snippet}
</PageHeader>

<Band tone="sunken" size="flush" shell={false}>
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

<Band tone="paper">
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
</Band>

<!--
	The studio's own products. Deliberately not on /work: those are client case
	studies, and these have no client. `id` is the target of the footer link.
-->
<Band tone="sunken" id="products" class="scroll-mt-24">
	<SectionHeading
		label="Made in the studio"
		title="Things we built because we wanted them to exist."
		lead="Not client work. Two small products we designed, built and still look after ourselves. Both free." />
	<div class="mt-12"><ProductPanels {products} /></div>
</Band>

<!--
	The same `principles` array renders on /process as a ruled list. Here it is
	sticker cards, so the two pages never resolve into the same picture.
-->
<Band tone="paper">
	<p class="label">What we hold to</p>
	<div
		{@attach revealGroup({ y: 20, stagger: 80 })}
		class="mt-12 grid gap-6 md:grid-cols-2 md:gap-7">
		{#each principles as principle, i (principle.title)}
			<div data-reveal class="card-sticker p-7 md:p-9" style:--tilt={tilts[i % tilts.length]}>
				<h2 class="text-2xl font-medium">{principle.title}</h2>
				<p class="mt-4 text-lg text-ink-muted">{principle.body}</p>
			</div>
		{/each}
	</div>
</Band>

<!-- Dark punctuation: the one moment on this page that stops the page being paper. -->
<Band tone="void">
	<p class="label text-void-muted">In principle</p>
	<ScrollText
		class="mt-8 max-w-5xl text-4xl leading-[1.28] font-medium tracking-tight text-balance">
		Good design isn't decoration. It isn't emptiness either. It's the decision about what deserves
		attention, made on purpose, by someone who cares whether it works.
	</ScrollText>
</Band>

<Band tone="paper" size="sm" shell={false} border="bottom">
	<p class="label shell mb-7">Studios and businesses we've worked with</p>
	<Marquee items={clients}>
		{#snippet entry(client)}
			<ClientMark {client} />
		{/snippet}
	</Marquee>
</Band>

<Band tone="sunken">
	<SectionHeading label="In their words" title="What it's like to work with us." />
	<div class="mt-12"><Testimonials /></div>

	<div data-reveal {@attach reveal({ y: 12 })} class="mt-12 flex flex-wrap gap-3">
		<Button href="/work" variant="outline" arrow>See the work</Button>
		<Button href="/contact" variant="ghost">Contact the studio</Button>
	</div>
</Band>

<CtaBand />
