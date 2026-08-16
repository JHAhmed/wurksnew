<script>
	/**
	 * A client's logo that dissolves into their name on hover.
	 *
	 * Falls back to a wordmark when no logo file is set, so the band reads
	 * correctly before any artwork has been supplied. The swap is a crossfade
	 * through blur rather than a straight cut, which hides the fact that the two
	 * marks are different shapes and sizes.
	 */
	let { client, tone = 'light' } = $props();

	/*
	 * `violet` is not just `dark` with a different name: on a saturated ground the
	 * warm grey that reads as recessive on near-black turns muddy, so the marks go
	 * to plain white and carry more of it.
	 */
	const tones = {
		light: { mark: 'text-ink-soft', name: 'text-violet', logo: 'logo' },
		dark: { mark: 'text-void-muted', name: 'text-lime', logo: 'logo logo-invert' },
		violet: { mark: 'text-white', name: 'text-lime', logo: 'logo logo-bright' }
	};

	let palette = $derived(tones[tone] ?? tones.light);
</script>

<span class="client relative inline-flex h-8 items-center justify-center whitespace-nowrap md:h-12">
	<span class={['mark inline-flex h-full items-center', palette.mark]}>
		{#if client.logo}
			<img
				src={client.logo}
				alt="{client.name} logo"
				loading="lazy"
				decoding="async"
				class={['h-full w-auto object-contain', palette.logo]} />
		{:else}
			<span class="text-lg font-medium tracking-tight">{client.name}</span>
		{/if}
	</span>

	<span
		aria-hidden="true"
		class={['name absolute top-1/2 left-1/2 text-lg font-medium tracking-tight', palette.name]}>
		{client.name}
	</span>
</span>

<style>
	.mark {
		transition:
			filter 320ms var(--ease-out-expo),
			opacity 320ms var(--ease-out-expo),
			transform 320ms var(--ease-out-expo);
	}

	/*
	 * Every logo is flattened to a single ink silhouette. These files came from
	 * the clients' own sites in wildly different states — full colour, pale grey,
	 * white-on-transparent — and a trust band reads as one system or not at all.
	 * brightness(0) collapses any opaque pixel to black while keeping the alpha,
	 * so it fixes all three cases with one rule.
	 */
	.logo {
		filter: brightness(0);
		opacity: 0.62;
	}

	.logo-invert {
		filter: brightness(0) invert(1);
		opacity: 0.75;
	}

	/*
	 * On the violet ground the marks are the only light in the band, so they hold
	 * near-full strength. Anything dimmer starts to look like it failed to load.
	 */
	.logo-bright {
		filter: brightness(0) invert(1);
		opacity: 0.92;
	}

	.name {
		/* Centred by transform so it can overlay a logo of any width. */
		transform: translate(-50%, -50%) scale(1.06);
		opacity: 0;
		filter: blur(5px);
		transition:
			filter 320ms var(--ease-out-expo),
			opacity 320ms var(--ease-out-expo),
			transform 320ms var(--ease-out-expo);
	}

	@media (hover: hover) and (pointer: fine) {
		.client:hover .mark {
			filter: blur(6px);
			opacity: 0;
			transform: scale(0.96);
		}

		.client:hover .name {
			transform: translate(-50%, -50%) scale(1);
			opacity: 1;
			filter: blur(0);
		}
	}
</style>
