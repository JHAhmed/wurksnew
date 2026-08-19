<script>
	import { Accordion, Button, CtaBand, Seo, Sticker } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { carePlan, faqs, internationalNote, priceFactors, tiers } from '#lib/content';
	import { faqSchema } from '#lib/seo';
	import Check from '~icons/ph/check-bold';

	// The same FAQ set also renders on /services, but the markup lives here only.
	// Pricing is where the cost questions belong, and one canonical home keeps
	// two URLs from claiming identical Q&A.
	const jsonLd = faqSchema(faqs);
</script>

<Seo
	title="Pricing"
	description="What a website costs at Wurks Studio. Starting points for landing pages, business websites, web apps and care plans, and what moves the final number."
	{jsonLd} />

<section class="shell pb-14 md:pb-20">
	<p class="label">Pricing</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
		What this actually costs.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted">
		Starting points, not a menu. Every project gets a fixed quote after one conversation. But you
		shouldn't have to book a call just to find out whether we're in your range.
	</p>
</section>

<section class="shell pb-20 md:pb-28">
	<div {@attach revealGroup({ y: 20, stagger: 70 })} class="grid gap-4 lg:grid-cols-3">
		{#each tiers as tier (tier.id)}
			<div
				data-reveal
				class={[
					'flex h-full flex-col rounded-xl border bg-surface p-7 md:p-9',
					tier.popular ? 'border-ink shadow-subtle' : 'border-line'
				]}>
				<!--
					The flag sits on its own row above the name. Beside it, the longer
					names and the label fought for the same line and the label wrapped
					into a blob. The reserved height keeps all three headings aligned.
				-->
				<div class="mb-4 flex min-h-7 items-start">
					{#if tier.popular}
						<Sticker tone="lime" rotate={-2} class="px-3 py-1 text-xs">Most asked for</Sticker>
					{/if}
				</div>

				<!-- Two lines reserved so the price rows line up across all three cards. -->
				<h2 class="text-2xl font-medium sm:min-h-[2.5em]">{tier.name}</h2>

				<!--
					"From" sits above the figure rather than beside it: inline, the longest
					price (₹1,20,000) pushed past the edge of the card.
				-->
				<div class="mt-7">
					<p class="label">From</p>
					<p class="mt-2 text-3xl font-medium tracking-tight tabular-nums">{tier.startingAt}</p>
					<p class="mt-3 text-sm text-ink-soft">{tier.timeline}</p>
				</div>

				<p class="mt-6 text-ink-muted">{tier.description}</p>

				<ul class="mt-8 mb-9 flex flex-col gap-3.5 border-t border-line pt-7">
					{#each tier.includes as item (item)}
						<li class="flex items-start gap-3 text-sm">
							<span
								class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
								<Check class="size-2.5" />
							</span>
							<span class="text-ink-muted">{item}</span>
						</li>
					{/each}
				</ul>

				<div class="mt-auto">
					<Button
						href="/start"
						variant={tier.popular ? 'primary' : 'outline'}
						class="w-full"
						badge={tier.popular}>
						Start a project
					</Button>
				</div>
			</div>
		{/each}
	</div>

	<!-- Care plan sits apart: it is ongoing, not a project. -->
	<div
		data-reveal
		{@attach reveal({ y: 18 })}
		class="mt-4 flex flex-col gap-8 rounded-xl border border-line bg-sunken p-7 md:flex-row md:items-center md:justify-between md:p-10">
		<div class="max-w-xl">
			<h2 class="text-2xl font-medium">{carePlan.name}</h2>
			<p class="mt-3 text-ink-muted">{carePlan.description}</p>
			<ul class="mt-5 flex flex-wrap gap-x-6 gap-y-2">
				{#each carePlan.includes as item (item)}
					<li class="flex items-center gap-2 text-sm text-ink-soft">
						<span class="size-1 rounded-full bg-violet"></span>
						{item}
					</li>
				{/each}
			</ul>
		</div>

		<div class="flex shrink-0 flex-col items-start gap-4 md:items-end">
			<div class="md:text-right">
				<p class="label text-left">From</p>
				<p class="mt-2 flex items-baseline gap-1">
					<span class="text-4xl font-medium tracking-tight tabular-nums"
						>{carePlan.startingAt}</span>
					<span class="text-ink-soft">{carePlan.suffix}</span>
				</p>
			</div>
			<Button href="/contact" variant="outline" arrow>Ask about care plans</Button>
		</div>
	</div>

	<p
		data-reveal
		{@attach reveal({ y: 12, delay: 80 })}
		class="mt-8 max-w-3xl text-sm text-ink-soft">
		{internationalNote}
	</p>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
		<div>
			<p class="label">Straight answers</p>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-3xl font-medium">
				What moves the number.
			</h2>
			<p class="mt-6 text-ink-muted">
				Two projects with the same page count can differ by three times. These are the reasons, in
				rough order of impact.
			</p>
		</div>

		<ol {@attach revealGroup({ y: 16, stagger: 60 })} class="flex flex-col gap-5">
			{#each priceFactors as factor, i (factor.title)}
				<li data-reveal class="flex gap-5 border-b border-line pb-5">
					<span class="label shrink-0 pt-1 text-violet">{String(i + 1).padStart(2, '0')}</span>
					<div>
						<h3 class="text-lg font-medium">{factor.title}</h3>
						<p class="mt-2 text-ink-muted">{factor.body}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="shell band">
	<div class="grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
		<div>
			<p class="label">Questions</p>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-3xl font-medium">
				Before you ask.
			</h2>
		</div>
		<div><Accordion items={faqs} idPrefix="pricing-faq" /></div>
	</div>
</section>

<CtaBand
	title="Get a fixed quote."
	lead="One conversation, then a written proposal with a fixed scope and a fixed price. No obligation, and no pressure if it isn't a fit." />
