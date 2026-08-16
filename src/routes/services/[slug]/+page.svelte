<script>
	import {
		Accordion,
		Band,
		Button,
		CtaBand,
		PageHeader,
		Seo,
		Sticker,
		WorkCard
	} from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { contact, services, site } from '#lib/content';
	import { breadcrumbSchema, faqSchema } from '#lib/seo';
	import ArrowRight from '~icons/ph/arrow-right-bold';

	let { data } = $props();
	let { service, related } = $derived(data);

	let others = $derived(services.filter((s) => s.slug !== service.slug));

	/*
	 * The numerals carry the service's accent as a filled chip rather than as text
	 * colour: lime is unreadable as type on any of our light grounds, so tinting
	 * the text would have meant dropping the accent on one of the four pages.
	 */
	const chips = {
		void: 'bg-void text-void-ink',
		violet: 'bg-violet text-white',
		lime: 'bg-lime text-ink',
		blush: 'bg-blush text-ink'
	};

	// Only the two dark accents take a light back link; lime and blush are fill
	// colours and carry ink, the same rule the Band grounds follow. Blush needs a
	// heavier ink than lime — it is a mid-tone, and ink/70 on it is only 3.85:1.
	const backInks = {
		void: 'text-white/85',
		violet: 'text-white/85',
		lime: 'text-ink/70',
		blush: 'text-ink/90'
	};

	let chip = $derived(chips[service.accent] ?? chips.violet);
	let backInk = $derived(backInks[service.accent] ?? backInks.violet);

	// Three graphs on one page: what the service is, where it sits in the site,
	// and the questions it answers. Each service carries its own FAQ set, so
	// unlike the shared list on /pricing these are unique per URL.
	let jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			serviceType: service.name,
			description: service.intro,
			provider: { '@type': 'Organization', name: site.name, url: site.url },
			areaServed: site.locality,
			offers: {
				'@type': 'Offer',
				priceCurrency: 'INR',
				price: service.startingAt.replace(/[^\d]/g, ''),
				description: `Starting from ${service.startingAt}${service.priceSuffix ?? ''}`
			}
		},
		breadcrumbSchema([
			{ name: 'Services', path: '/services' },
			{ name: service.name, path: `/services/${service.slug}` }
		]),
		...(service.faqs?.length ? [faqSchema(service.faqs)] : [])
	]);
</script>

<Seo
	title={service.name}
	description="{service.tagline} {service.intro.slice(
		0,
		110
	)}… From {service.startingAt}{service.priceSuffix ?? ''}."
	{jsonLd} />

<PageHeader
	variant="accent"
	accent={service.accent}
	label="Services"
	title={service.name}
	lead={service.tagline}>
	{#snippet topline()}
		<a
			href="/services"
			class={[
				'group inline-flex items-center gap-2 text-sm font-medium transition-opacity duration-200 ease-out-expo hover:opacity-100',
				backInk
			]}>
			<ArrowRight
				class="size-3 rotate-180 transition-transform duration-200 ease-out-expo group-hover:-translate-x-1" />
			All services
		</a>
	{/snippet}

	<div
		data-reveal
		{@attach reveal({ y: 14, delay: 140 })}
		class="mt-10 flex flex-wrap items-center gap-3">
		<Button href="/start" size="lg" badge>Start a project</Button>
		<Sticker tone="paper" rotate={-2}>
			From {service.startingAt}{service.priceSuffix ?? ''} · {service.timeline}
		</Sticker>
	</div>
</PageHeader>

<!-- The intro reads as a statement across the page, not as a note in a margin. -->
<Band tone="sunken">
	<p class="label">The short version</p>
	<p
		data-reveal
		{@attach reveal({ y: 16 })}
		class="mt-8 max-w-4xl text-2xl leading-relaxed font-medium text-balance md:text-3xl">
		{service.intro}
	</p>
</Band>

<!-- Ruled columns rather than a bulleted list: the same content, read across. -->
<Band tone="paper">
	<p class="label">This is for you if</p>

	<ul
		{@attach revealGroup({ y: 16, stagger: 70 })}
		class="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
		{#each service.forWho as item, i (item)}
			<li data-reveal class="flex flex-col gap-4 border-t-2 border-ink pt-5">
				<span
					class={[
						'flex size-7 items-center justify-center rounded-md text-xs font-medium tabular-nums',
						chip
					]}>
					{String(i + 1).padStart(2, '0')}
				</span>
				<p class="text-xl text-balance">{item}</p>
			</li>
		{/each}
	</ul>
</Band>

<!--
	Deliverables as numbered blocks. The case studies render their equivalent
	section as a card grid, which is exactly what this page used to do too.
-->
<Band tone="sunken">
	<p class="label">What you get</p>

	<div
		{@attach revealGroup({ y: 20, stagger: 70 })}
		class="mt-12 grid gap-x-14 gap-y-11 md:grid-cols-2">
		{#each service.deliverables as item, i (item.title)}
			<div data-reveal class="flex gap-5 md:gap-7">
				<span
					class={[
						'mt-1 flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-medium tabular-nums',
						chip
					]}>
					{String(i + 1).padStart(2, '0')}
				</span>

				<div>
					<h2 class="text-xl font-medium md:text-2xl">{item.title}</h2>
					<p class="mt-3 text-ink-muted">{item.body}</p>
				</div>
			</div>
		{/each}
	</div>
</Band>

{#if related.length}
	<Band tone="paper">
		<p class="label">{service.name} in practice</p>
		<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-4xl font-medium">
			Projects where this is the work.
		</h2>

		<div class="mt-14 flex flex-col gap-16 md:gap-20">
			{#each related as project (project.slug)}
				<div data-reveal {@attach reveal({ y: 24, blur: 8 })}>
					<WorkCard {project} size="lg" />
				</div>
			{/each}
		</div>
	</Band>
{/if}

<!-- The one gutter layout left on this page: it genuinely suits an accordion. -->
<Band tone="sunken">
	<div class="grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
		<div>
			<p class="label">Questions</p>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-3xl font-medium">
				About {service.name.toLowerCase()}.
			</h2>
			<p class="mt-6 text-ink-muted">
				Not covered here? Message us on
				<a
					href={contact.whatsapp}
					target="_blank"
					rel="noopener noreferrer"
					class="font-medium text-violet underline underline-offset-4">WhatsApp</a>
				{contact.responseTime}.
			</p>
		</div>

		<div><Accordion items={service.faqs} idPrefix="{service.slug}-faq" /></div>
	</div>
</Band>

<Band tone="paper">
	<p class="label">Also from the studio</p>
	<div {@attach revealGroup({ y: 14, stagger: 60 })} class="mt-8 grid gap-4 md:grid-cols-3">
		{#each others as other (other.slug)}
			<a
				data-reveal
				href="/services/{other.slug}"
				class="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-6 transition-[border-color] duration-200 ease-out-expo hover:border-line-strong">
				<span>
					<span class="block font-medium">{other.name}</span>
					<span class="mt-1 block text-sm text-ink-soft"
						>From {other.startingAt}{other.priceSuffix ?? ''}</span>
				</span>
				<ArrowRight
					class="size-4 shrink-0 text-ink-soft transition-transform duration-200 ease-out-expo group-hover:translate-x-1" />
			</a>
		{/each}
	</div>
</Band>

<CtaBand />
