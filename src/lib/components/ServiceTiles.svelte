<script>
	import { revealGroup } from '#lib/motion';
	import ArrowRight from '~icons/ph/arrow-right-bold';

	/**
	 * The four service lines as tiles.
	 *
	 * Deliberately monochrome: the colour on this page belongs to the trust band
	 * and the dark testimonial block, and four coloured cards in a row competed
	 * with both. What keeps them from reading as plain is the oversized numeral
	 * clipped by the card edge and the ink wipe on hover, neither of which spends
	 * a hue to do its job.
	 */
	let { services = [] } = $props();
</script>

<div {@attach revealGroup({ y: 22, stagger: 80 })} class="grid gap-4 md:grid-cols-2">
	{#each services as service, i (service.slug)}
		<a
			data-reveal
			href="/services/{service.slug}"
			style:--rest="var(--color-surface)"
			style:--flood="var(--color-ink)"
			class="group flood relative flex flex-col overflow-hidden rounded-xl border border-line p-7 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-1 hover:border-ink md:p-9">
			<!-- Clipped by the tile's own edge, so it reads as a mark rather than a label. -->
			<!-- <span
				aria-hidden="true"
				class="pointer-events-none absolute -top-5 -right-2 text-[6.5rem] leading-none font-medium text-line-strong tabular-nums transition-colors duration-500 ease-out-expo group-hover:text-white/10 md:text-[8.5rem]">
				{String(i + 1).padStart(2, '0')}
			</span> -->

			<h3
				class="relative text-2xl font-medium transition-colors duration-300 ease-out-expo group-hover:text-paper md:text-3xl">
				{service.name}
			</h3>

			<p
				class="relative mt-3 max-w-sm text-lg text-ink-muted transition-colors duration-300 ease-out-expo group-hover:text-paper/75">
				{service.tagline}
			</p>

			<div
				class="relative mt-8 flex items-end justify-between gap-6 border-t border-line pt-5 transition-colors duration-300 ease-out-expo group-hover:border-white/20 md:mt-10">
				<div>
					<p
						class="text-sm text-ink transition-colors duration-300 ease-out-expo group-hover:text-paper">
						<span
							class="text-ink-soft transition-colors duration-300 ease-out-expo group-hover:text-paper/70">
							From
						</span>
						<span class="font-medium">{service.startingAt}{service.priceSuffix ?? ''}</span>
					</p>
					<p
						class="mt-1 text-sm text-ink-soft transition-colors duration-300 ease-out-expo group-hover:text-paper/75">
						{service.timeline}
					</p>
				</div>

				<span
					class="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-[border-color,color,transform] duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-paper group-hover:text-paper">
					<ArrowRight class="size-4 -rotate-45" />
				</span>
			</div>
		</a>
	{/each}
</div>
