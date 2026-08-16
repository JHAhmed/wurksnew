<script>
	import Band from './Band.svelte';
	import { reveal } from '#lib/motion';

	/**
	 * The page intro. The composition was right but identical on all eight pages,
	 * which is a large part of why the site stopped announcing which page you were
	 * on. Same ingredients, four arrangements — pick one per page.
	 *
	 * - `stack`    the original: label, title, lead, stacked left
	 * - `split`    title left at full size, lead and any aside in a right column
	 * - `oversize` label as a ruled corner mark, outsized title, lead as a caption
	 * - `accent`   full-bleed tinted ground, driven by the item's own accent colour
	 */
	let {
		label = '',
		title = '',
		lead = '',
		variant = 'stack',
		accent = 'violet',
		class: klass = '',
		children,
		aside,
		/** Rendered above the label — a breadcrumb or back link. */
		topline
	} = $props();

	/*
	 * Text colours for the tinted `accent` variant, per ground. The whites sit at
	 * 85% rather than the 70% that reads right by eye: violet is dark enough that
	 * 70% white measures 4.07:1, just under the 4.5:1 this design holds itself to
	 * for small text, and the label is 11px.
	 */
	const inks = {
		violet: { label: 'text-white/85', lead: 'text-white/85' },
		void: { label: 'text-void-muted', lead: 'text-void-muted' },
		lime: { label: 'text-ink/70', lead: 'text-ink-muted' },
		/*
		 * Blush is a mid-tone where lime is near-white, so it cannot borrow lime's
		 * inks: ink-muted on blush measures 2.26:1 and even ink/70 only reaches
		 * 3.85:1. Secondary text on blush has to stay close to full ink.
		 */
		blush: { label: 'text-ink/90', lead: 'text-ink/90' }
	};

	let ink = $derived(inks[accent] ?? inks.violet);
</script>

{#if variant === 'accent'}
	<!--
		Bleeds up behind the floating nav pill so the colour reaches the top of the
		window. The offsets mirror the `pt-28 md:pt-36` that +layout.svelte uses to
		clear that pill — if it changes, this has to change with it.
	-->
	<Band
		tone={accent}
		size="flush"
		shell={false}
		border="bottom"
		class={['-mt-28 pt-28 md:-mt-36 md:pt-36', klass]}>
		<div class="shell pt-12 pb-14 md:pt-16 md:pb-20">
			{#if topline}
				<div class="mb-9">{@render topline()}</div>
			{/if}

			{#if label}
				<p class={['label', ink.label]}>{label}</p>
			{/if}

			<h1
				data-reveal
				{@attach reveal({ y: 18 })}
				class="mt-6 max-w-4xl text-3xl font-medium md:text-5xl">
				{title}
			</h1>

			{#if lead}
				<p
					data-reveal
					{@attach reveal({ y: 14, delay: 70 })}
					class={['mt-7 max-w-3xl text-2xl', ink.lead]}>
					{lead}
				</p>
			{/if}

			{@render children?.()}
		</div>
	</Band>
{:else if variant === 'split'}
	<section class={['shell pb-14 md:pb-20', klass]}>
		{#if label}
			<p class="label">{label}</p>
		{/if}

		<div
			class="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end md:gap-16">
			<h1 data-reveal {@attach reveal({ y: 18 })} class="text-3xl font-medium md:text-5xl">
				{title}
			</h1>

			<div class="flex flex-col gap-6 md:pb-2">
				{#if lead}
					<p data-reveal {@attach reveal({ y: 14, delay: 80 })} class="text-lg text-ink-muted">
						{lead}
					</p>
				{/if}
				{@render aside?.()}
			</div>
		</div>

		{@render children?.()}
	</section>
{:else if variant === 'oversize'}
	<section class={['shell pb-14 md:pb-20', klass]}>
		<!-- The label becomes a ruled corner mark rather than a stacked eyebrow. -->
		<div class="flex items-baseline justify-between gap-8 border-b border-line pb-5">
			{#if label}
				<p class="label">{label}</p>
			{/if}
			{@render aside?.()}
		</div>

		<h1
			data-reveal
			{@attach reveal({ y: 20 })}
			class="mt-10 max-w-5xl text-3xl font-medium md:text-5xl">
			{title}
		</h1>

		{#if lead}
			<p
				data-reveal
				{@attach reveal({ y: 14, delay: 90 })}
				class="mt-8 max-w-xl text-lg text-ink-muted">
				{lead}
			</p>
		{/if}

		{@render children?.()}
	</section>
{:else}
	<section class={['shell pb-14 md:pb-20', klass]}>
		{#if label}
			<p class="label">{label}</p>
		{/if}

		<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
			{title}
		</h1>

		{#if lead}
			<p
				data-reveal
				{@attach reveal({ y: 14, delay: 80 })}
				class="mt-6 max-w-2xl text-lg text-ink-muted">
				{lead}
			</p>
		{/if}

		{@render children?.()}
	</section>
{/if}
