<script>
	import ArrowRight from '~icons/ph/arrow-right-bold';

	/**
	 * The service lines as an index rather than a grid of cards.
	 *
	 * Every other page renders a list of titled blocks as bordered cards, so this
	 * one deliberately does not: hairline-ruled rows at display size, which flood
	 * with the service's own accent on hover. The rest state is uniform on
	 * purpose — an index should read as a set — and the colour arrives on contact.
	 */
	let { services = [] } = $props();

	/*
	 * `accent` has been sitting on every service in the content file unused. The
	 * hover inks are group-hover variants so they only apply once the flood is
	 * actually behind the text; at rest the row is ordinary ink on paper.
	 */
	const accents = {
		void: {
			flood: 'var(--color-void)',
			title: 'group-hover:text-void-ink',
			body: 'group-hover:text-void-muted',
			ring: 'group-hover:border-void-ink group-hover:text-void-ink'
		},
		violet: {
			flood: 'var(--color-violet)',
			title: 'group-hover:text-white',
			body: 'group-hover:text-white/85',
			ring: 'group-hover:border-white group-hover:text-white'
		},
		lime: {
			flood: 'var(--color-lime)',
			title: 'group-hover:text-ink',
			body: 'group-hover:text-ink-muted',
			ring: 'group-hover:border-ink group-hover:text-ink'
		},
		// Blush is a mid-tone, so its secondary text stays near full ink —
		// ink-muted on blush is only 2.26:1.
		blush: {
			flood: 'var(--color-blush)',
			title: 'group-hover:text-ink',
			body: 'group-hover:text-ink/90',
			ring: 'group-hover:border-ink group-hover:text-ink'
		}
	};

	const inkFor = (service) => accents[service.accent] ?? accents.violet;
</script>

<div class="border-b border-line">
	{#each services as service, i (service.slug)}
		{@const ink = inkFor(service)}
		<a
			href="/services/{service.slug}"
			style:--flood={ink.flood}
			style:--rest="transparent"
			class="group flood row block border-t border-line py-9 md:py-12">
			<div
				class="grid gap-5 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)_minmax(0,auto)] md:items-center md:gap-10">
				<p class={['label tabular-nums transition-colors duration-300 ease-out-expo', ink.body]}>
					{String(i + 1).padStart(2, '0')}
				</p>

				<div>
					<h2
						class={[
							'text-4xl font-medium transition-colors duration-300 ease-out-expo',
							ink.title
						]}>
						{service.name}
					</h2>
					<p
						class={[
							'mt-2 max-w-xl text-lg text-ink-muted transition-colors duration-300 ease-out-expo',
							ink.body
						]}>
						{service.tagline}
					</p>
				</div>

				<div class="flex items-center gap-6 md:justify-end">
					<div class="md:text-right">
						<p class={['transition-colors duration-300 ease-out-expo', ink.title]}>
							<span
								class={['text-ink-soft transition-colors duration-300 ease-out-expo', ink.body]}>
								From
							</span>
							<span class="font-medium">{service.startingAt}{service.priceSuffix ?? ''}</span>
						</p>
						<p
							class={[
								'mt-1 text-sm text-ink-soft transition-colors duration-300 ease-out-expo',
								ink.body
							]}>
							{service.timeline}
						</p>
					</div>

					<span
						class={[
							'flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-[border-color,color,transform] duration-300 ease-out-expo group-hover:translate-x-1',
							ink.ring
						]}>
						<ArrowRight class="size-4" />
					</span>
				</div>
			</div>
		</a>
	{/each}
</div>

<style>
	/*
	 * The row indents into its own flood on hover. Horizontal padding is safe to
	 * animate here where vertical is not: growing a row's height under the cursor
	 * makes the rows below it chase the pointer.
	 */
	.row {
		transition: padding-inline 420ms var(--ease-out-expo);
	}

	@media (hover: hover) and (pointer: fine) {
		.row:hover {
			padding-inline: 1.75rem;
		}
	}
</style>
