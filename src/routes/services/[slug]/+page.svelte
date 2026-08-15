<script>
	import { Accordion, Button, CtaBand, Seo, Sticker, WorkCard } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { contact, services, site } from '#lib/content';
	import { breadcrumbSchema, faqSchema } from '#lib/seo';
	import ArrowRight from '~icons/ph/arrow-right-bold';
	import Check from '~icons/ph/check-bold';

	let { data } = $props();
	let { service, related } = $derived(data);

	let others = $derived(services.filter((s) => s.slug !== service.slug));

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

<section class="shell pb-14 md:pb-20">
	<a
		href="/services"
		class="group inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 ease-out-expo hover:text-ink">
		<ArrowRight
			class="size-3 rotate-180 transition-transform duration-200 ease-out-expo group-hover:-translate-x-1" />
		All services
	</a>

	<p class="label mt-10">Services</p>

	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-6 max-w-4xl text-6xl font-medium">
		{service.name}
	</h1>

	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 70 })}
		class="mt-7 max-w-3xl text-2xl text-ink-muted">
		{service.tagline}
	</p>

	<div
		data-reveal
		{@attach reveal({ y: 14, delay: 140 })}
		class="mt-10 flex flex-wrap items-center gap-3">
		<Button href="/start" size="lg" badge>Start a project</Button>
		<Sticker tone="paper" rotate={-2}>
			From {service.startingAt}{service.priceSuffix ?? ''} · {service.timeline}
		</Sticker>
	</div>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
		<h2 class="label md:pt-3">The short version</h2>
		<p
			data-reveal
			{@attach reveal({ y: 16 })}
			class="max-w-3xl text-2xl leading-relaxed font-medium text-balance">
			{service.intro}
		</p>
	</div>
</section>

<section class="shell band">
	<div class="grid gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
		<h2 class="label md:pt-2">This is for you if</h2>

		<ul {@attach revealGroup({ y: 14, stagger: 60 })} class="flex max-w-3xl flex-col gap-4">
			{#each service.forWho as item (item)}
				<li data-reveal class="flex items-start gap-4 border-b border-line pb-4 text-xl">
					<span class="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-violet"></span>
					{item}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
		<h2 class="label md:pt-2">What you get</h2>

		<div {@attach revealGroup({ y: 18, stagger: 70 })} class="grid max-w-4xl gap-4 sm:grid-cols-2">
			{#each service.deliverables as item (item.title)}
				<div data-reveal class="rounded-xl border border-line bg-surface p-6 md:p-7">
					<div class="flex items-center gap-3">
						<span
							class="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
							<Check class="size-3.5" />
						</span>
						<h3 class="text-lg font-medium">{item.title}</h3>
					</div>
					<p class="mt-3 text-ink-muted">{item.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

{#if related.length}
	<section class="shell band">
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
	</section>
{/if}

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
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
</section>

<section class="shell band">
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
</section>

<CtaBand />
