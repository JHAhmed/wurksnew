<script>
	import { getLenis, prefersReducedMotion } from '#lib/motion';

	/**
	 * Continuous scrolling band. Pass an `entry` snippet to control how each item
	 * renders; without one it falls back to plain text with a dot separator.
	 *
	 * Driven by the Web Animations API rather than a CSS keyframe, because the
	 * band surges with the reader's scroll and `playbackRate` is the only knob
	 * that scales a running animation without restarting its timing. Reassigning
	 * a CSS `animation-duration` mid-flight makes it jump.
	 *
	 * One constraint on `items`: the loop is two identical passes, and the second
	 * only covers the first's exit if a single pass is at least as wide as the
	 * container. Hand it too few items and a gap opens at the right edge on wide
	 * screens — repeat the list rather than trimming it.
	 */
	let { items = [], speed = 42, tone = 'light', direction = 'left', entry } = $props();

	const tones = {
		light: { dot: 'bg-violet', text: 'text-ink-muted' },
		dark: { dot: 'bg-lime', text: 'text-void-muted' },
		violet: { dot: 'bg-lime', text: 'text-white/85' }
	};

	let palette = $derived(tones[tone] ?? tones.light);

	const keyOf = (item) => item?.name ?? item;

	/** @type {HTMLElement} */
	let root;

	$effect(() => {
		if (!root || prefersReducedMotion()) return;

		const teardown = [];

		const from = direction === 'right' ? '-100%' : '0%';
		const to = direction === 'right' ? '0%' : '-100%';

		const lanes = [...root.querySelectorAll('[data-lane]')].map((lane) =>
			lane.animate([{ transform: `translateX(${from})` }, { transform: `translateX(${to})` }], {
				duration: speed * 1000,
				iterations: Infinity,
				easing: 'linear'
			})
		);

		teardown.push(() => lanes.forEach((a) => a.cancel()));

		/*
		 * Pausing on hover is what makes the logo-to-name swap usable at all: you
		 * cannot hover a target that is still sliding away from the cursor.
		 *
		 * Bound here rather than in the markup deliberately. As markup handlers
		 * they make the wrapper an interactive element that owes a role and a
		 * keyboard path, which would be a lie — it is a pointer-only refinement,
		 * and nothing is lost without it, because each mark already carries its
		 * client name in the image's alt text.
		 */
		const pause = () => lanes.forEach((a) => a.pause());
		const resume = () => lanes.forEach((a) => a.play());

		root.addEventListener('pointerenter', pause);
		root.addEventListener('pointerleave', resume);
		teardown.push(() => {
			root.removeEventListener('pointerenter', pause);
			root.removeEventListener('pointerleave', resume);
		});

		const lenis = getLenis();

		if (lenis) {
			let target = 1;
			let current = 1;

			const onScroll = ({ velocity }) => {
				target = 1 + Math.min(Math.abs(velocity) * 0.09, 3.2);
			};

			lenis.on('scroll', onScroll);

			let frame = requestAnimationFrame(function loop() {
				// Two lerps: one easing the rate toward the target, one bleeding the
				// target back to rest. Without the second the band stays fast after a
				// flick, because no further scroll events arrive to bring it down.
				current += (target - current) * 0.09;
				target += (1 - target) * 0.055;

				for (const lane of lanes) {
					if (lane.playState === 'running') lane.playbackRate = current;
				}

				frame = requestAnimationFrame(loop);
			});

			teardown.push(() => {
				cancelAnimationFrame(frame);
				lenis.off('scroll', onScroll);
			});
		}

		return () => teardown.forEach((fn) => fn());
	});
</script>

<!-- Two identical passes so the loop is seamless; the second is hidden from AT. -->
{#snippet pass(hidden)}
	<ul
		data-lane
		class="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
		aria-hidden={hidden ? 'true' : undefined}>
		{#each items as item (keyOf(item))}
			<li
				class={[
					'flex items-center gap-10 text-lg font-medium whitespace-nowrap md:gap-16',
					palette.text
				]}>
				{#if entry}
					{@render entry(item)}
				{:else}
					{item}
					<span class={['size-1.5 shrink-0 rounded-full', palette.dot]}></span>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<div bind:this={root} class="marquee relative flex overflow-hidden">
	{@render pass(false)}
	{@render pass(true)}
</div>

<style>
	@media (prefers-reduced-motion: reduce) {
		/* No animation is created at all, so the band becomes a scrollable row. */
		.marquee {
			overflow-x: auto;
		}
	}
</style>
