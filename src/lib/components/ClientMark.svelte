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

	let markTone = $derived(tone === 'dark' ? 'text-void-muted' : 'text-ink-soft');
	let nameTone = $derived(tone === 'dark' ? 'text-lime' : 'text-violet');
</script>

<span class="client relative inline-flex h-9 items-center justify-center whitespace-nowrap">
	<span class={['mark inline-flex h-full items-center', markTone]}>
		{#if client.logo}
			<img
				src={client.logo}
				alt="{client.name} logo"
				loading="lazy"
				decoding="async"
				class={['logo h-full w-auto object-contain', tone === 'dark' && 'logo-invert']}
			/>
		{:else}
			<span class="text-lg font-medium tracking-tight">{client.name}</span>
		{/if}
	</span>

	<span
		aria-hidden="true"
		class={['name absolute top-1/2 left-1/2 text-lg font-medium tracking-tight', nameTone]}
	>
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
