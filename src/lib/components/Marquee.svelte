<script>
	/**
	 * Continuous scrolling band. Pass an `entry` snippet to control how each item
	 * renders; without one it falls back to plain text with a dot separator.
	 */
	let { items = [], speed = 42, tone = 'light', entry } = $props();

	let dotTone = $derived(tone === 'dark' ? 'bg-lime' : 'bg-violet');
	let textTone = $derived(tone === 'dark' ? 'text-void-muted' : 'text-ink-muted');

	const keyOf = (item) => item?.name ?? item;
</script>

<!-- Two identical passes so the loop is seamless; the second is hidden from AT. -->
{#snippet pass(hidden)}
	<ul
		class="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
		aria-hidden={hidden ? 'true' : undefined}
	>
		{#each items as item (keyOf(item))}
			<li
				class={[
					'flex items-center gap-10 text-lg font-medium whitespace-nowrap md:gap-16',
					textTone
				]}
			>
				{#if entry}
					{@render entry(item)}
				{:else}
					{item}
					<span class={['size-1.5 shrink-0 rounded-full', dotTone]}></span>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<div class="marquee relative flex overflow-hidden" style:--speed="{speed}s">
	{@render pass(false)}
	{@render pass(true)}
</div>

<style>
	.marquee > :global(ul) {
		animation: scroll var(--speed) linear infinite;
	}

	/*
	 * Pausing on hover is what makes the logo-to-name swap usable at all. You
	 * cannot hover a target that is still sliding away from the cursor.
	 */
	@media (hover: hover) and (pointer: fine) {
		.marquee:hover > :global(ul) {
			animation-play-state: paused;
		}
	}

	@keyframes scroll {
		to {
			transform: translateX(-100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee {
			overflow-x: auto;
		}

		.marquee > :global(ul) {
			animation: none;
		}
	}
</style>
