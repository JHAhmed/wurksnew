<script>
	import ArrowUpRight from '~icons/ph/arrow-up-right-bold';
	import { revealGroup } from '#lib/motion';

	/**
	 * The studio's own products, as full-width cards that alternate sides.
	 *
	 * Each card is half copy, half picture, and the picture swaps sides from one
	 * product to the next so the pair reads as a sequence rather than a repeat.
	 * On narrow screens both stack picture-first.
	 *
	 * Colour lives in the picture half only: Unicarus's phones sit on a lime
	 * ground and Stucky's notes keep their own paper. The copy half stays
	 * neutral, so the colour identifies the product and doesn't decorate the card.
	 *
	 * Each article carries the product's slug as its id, which is what the
	 * navbar's Studio dropdown links to.
	 */
	let { products = [] } = $props();

	const fade = 'transition-colors duration-300 ease-out-expo';
</script>

<div {@attach revealGroup({ y: 24, stagger: 110 })} class="flex flex-col gap-6 md:gap-8">
	{#each products as product (product.slug)}
		{@const media = product.media}
		<article id={product.slug} data-reveal class="scroll-mt-32">
			<a
				href={product.href}
				target="_blank"
				rel="noopener"
				class="group grid overflow-hidden rounded-xl border border-line-strong bg-surface transition-[border-color] duration-300 ease-out-expo hover:border-ink md:grid-cols-2">
				<div
					style:background-color={media.ground}
					class={[
						'relative min-h-72 overflow-hidden sm:min-h-96 md:min-h-136',
						product.imageSide === 'right' ? 'md:order-last' : 'md:order-first'
					]}>
					{#if media.kind === 'phones'}
						<!--
							Two phones, back one smaller and set right, both running off the
							bottom edge. On hover they rise at different rates, which reads as
							depth for the cost of two translates.
						-->
						{@const [back, front] = media.images}
						<img
							src={back.src}
							alt={back.alt}
							width={back.width}
							height={back.height}
							loading="lazy"
							decoding="async"
							class="phone phone-back absolute bottom-0 left-[47%] w-[42%] max-w-64" />
						<img
							src={front.src}
							alt={front.alt}
							width={front.width}
							height={front.height}
							loading="lazy"
							decoding="async"
							class="phone phone-front absolute bottom-0 left-[11%] w-[46%] max-w-72" />
					{:else}
						{@const image = media.images[0]}
						<img
							src={image.src}
							alt={image.alt}
							width={image.width}
							height={image.height}
							loading="lazy"
							decoding="async"
							class="cover absolute inset-0 size-full object-cover" />
					{/if}
				</div>

				<div class="flex flex-col p-7 sm:p-10 lg:p-14">
					<p class="label text-ink-soft">{product.platform} · {product.price}</p>

					<h3 class="mt-6 text-4xl font-medium md:text-5xl">{product.name}</h3>
					<p class="mt-5 text-xl font-medium">{product.tagline}</p>
					<p class="mt-3 max-w-md text-lg text-ink-muted">{product.description}</p>

					<div
						class="mt-10 flex items-center justify-between gap-6 border-t border-line pt-6 md:mt-auto">
						<p class={['text-ink-soft group-hover:text-ink', fade]}>
							{product.href.replace('https://', '')}
							<span class="sr-only">(opens in a new tab)</span>
						</p>
						<span
							class="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-[background-color,border-color,color,transform] duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
							<ArrowUpRight class="size-4" />
						</span>
					</div>
				</div>
			</a>
		</article>
	{/each}
</div>

<style>
	/*
	 * `translate` and `scale` are their own properties, so the resting offsets
	 * and the hover motion never overwrite each other through `transform`.
	 */
	.phone,
	.cover {
		transition:
			translate 600ms var(--ease-out-expo),
			scale 600ms var(--ease-out-expo);
	}

	.phone-back {
		translate: 0 18%;
	}

	.phone-front {
		translate: 0 12%;
	}

	@media (hover: hover) and (pointer: fine) {
		:global(.group:hover) .phone-back {
			translate: 0 15%;
		}

		:global(.group:hover) .phone-front {
			translate: 0 7%;
		}

		:global(.group:hover) .cover {
			scale: 1.03;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.phone,
		.cover {
			transition: none;
		}
	}
</style>
