<script>
	import { Accordion, CtaBand, Seo } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { faqs, services } from '#lib/content';
	import ArrowRight from '~icons/ph/arrow-right-bold';
</script>

<Seo
	title="Services"
	description="Web design, web development, web apps and portals, and ongoing care. What Wurks Studio does, what's included, what it costs and how long it takes."
/>

<section class="shell pb-14 md:pb-20">
	<p class="label">Services</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
		Four things we do, done properly.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted"
	>
		No endless service menu. These are the four engagements we're genuinely good at. What's
		included, what it costs and how long it takes is stated up front on each one.
	</p>
</section>

<section class="shell pb-20 md:pb-28">
	<div {@attach revealGroup({ y: 20, stagger: 70 })} class="flex flex-col gap-4">
		{#each services as service (service.slug)}
			<a
				data-reveal
				href="/services/{service.slug}"
				class="group grid gap-8 rounded-xl border border-line bg-surface p-7 transition-[border-color,box-shadow] duration-200 ease-out-expo hover:border-line-strong hover:shadow-subtle md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto] md:items-start md:gap-12 md:p-10"
			>
				<div>
					<h2 class="text-3xl font-medium">{service.name}</h2>
					<p class="mt-3 text-ink-muted">{service.tagline}</p>

					<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
						<p>
							<span class="text-ink-soft">From</span>
							<span class="font-medium">{service.startingAt}{service.priceSuffix ?? ''}</span>
						</p>
						<p class="text-ink-soft">{service.timeline}</p>
					</div>
				</div>

				<ul class="grid gap-x-8 gap-y-3 sm:grid-cols-2">
					{#each service.deliverables as item (item.title)}
						<li class="flex items-start gap-2.5 text-sm text-ink-muted">
							<span class="mt-[0.55em] size-1 shrink-0 rounded-full bg-violet"></span>
							{item.title}
						</li>
					{/each}
				</ul>

				<span
					class="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-[background-color,border-color,color] duration-200 ease-out-expo group-hover:border-violet group-hover:bg-violet group-hover:text-white"
				>
					<ArrowRight class="size-4" />
				</span>
			</a>
		{/each}
	</div>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
		<div>
			<p class="label">Common questions</p>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-3xl font-medium">
				The things people ask before getting in touch.
			</h2>
		</div>

		<div><Accordion items={faqs} idPrefix="services-faq" /></div>
	</div>
</section>

<CtaBand />
