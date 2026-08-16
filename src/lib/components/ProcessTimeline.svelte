<script>
	import { setupGsap } from '#lib/motion/gsap.js';
	import { prefersReducedMotion } from '#lib/motion';
	import Check from '~icons/ph/check-bold';

	/**
	 * The five steps as an actual timeline rather than five identical cards.
	 *
	 * A violet rail fills as the reader travels down it and each node lights as it
	 * is passed, so the page reports progress through the sequence it is
	 * describing. On desktop the steps alternate sides, which keeps the eye moving
	 * instead of running down a single column of near-identical blocks.
	 */
	let { steps = [] } = $props();

	let current = $state(1);

	/** @type {HTMLElement} */
	let root;
	/** @type {HTMLElement} */
	let list;
	/** @type {HTMLElement} */
	let rail;
	/** @type {HTMLElement} */
	let fill;

	const pad = (n) => String(n).padStart(2, '0');

	$effect(() => {
		if (!root || !list || !rail || !fill) return;

		/*
		 * Pin the rail between the centre of the first node and the centre of the
		 * last, measured rather than guessed: the steps are different heights, so
		 * there is no CSS inset that lands on the last node. Rects are read against
		 * `root` because each node's offsetParent is its own list item.
		 *
		 * The element carries a sane top/bottom in CSS as well, so a no-JS render
		 * still draws a sensible line.
		 */
		const measure = () => {
			const nodes = [...list.querySelectorAll('[data-node]')];
			if (nodes.length < 2) return;

			const base = root.getBoundingClientRect();
			const first = nodes[0].getBoundingClientRect();
			const last = nodes[nodes.length - 1].getBoundingClientRect();

			const top = first.top - base.top + first.height / 2;
			const end = last.top - base.top + last.height / 2;

			rail.style.top = `${top}px`;
			rail.style.bottom = 'auto';
			rail.style.height = `${end - top}px`;
		};

		measure();

		const nodes = [...list.querySelectorAll('[data-node]')];

		if (prefersReducedMotion()) {
			// No scrub to follow, so show the sequence complete rather than empty.
			fill.style.transform = 'scaleY(1)';
			current = steps.length;

			window.addEventListener('resize', measure);
			return () => window.removeEventListener('resize', measure);
		}

		const ctx = setupGsap();
		if (!ctx) return;

		const { gsap, ScrollTrigger } = ctx;

		const fillTween = gsap.fromTo(
			fill,
			{ scaleY: 0 },
			{
				scaleY: 1,
				ease: 'none',
				scrollTrigger: {
					trigger: rail,
					start: 'top 55%',
					end: 'bottom 60%',
					scrub: 0.5,
					invalidateOnRefresh: true
				}
			}
		);

		// Each node lights as the fill reaches it, and unlights on the way back up,
		// so scrubbing in either direction stays truthful. The nodes render from
		// `current` rather than being written to directly, which keeps the lit
		// state in the markup where the compiler can see it.
		const triggers = nodes.map((node, i) =>
			ScrollTrigger.create({
				trigger: node,
				start: 'top 58%',
				onEnter: () => (current = i + 1),
				onLeaveBack: () => (current = Math.max(1, i))
			})
		);

		ScrollTrigger.addEventListener('refresh', measure);

		return () => {
			ScrollTrigger.removeEventListener('refresh', measure);
			fillTween.scrollTrigger?.kill();
			fillTween.kill();
			triggers.forEach((t) => t.kill());
			ctx.detach?.();
		};
	});
</script>

<div bind:this={root} class="relative">
	<!--
		Follows the reader down the sequence and stops with it, because it is sticky
		inside this wrapper rather than the viewport.
	-->
	<div class="pointer-events-none sticky top-28 z-10 mb-10 hidden justify-end md:flex">
		<p class="label tabular-nums">
			<span class="text-violet">{pad(current)}</span> / {pad(steps.length)}
		</p>
	</div>

	<div
		bind:this={rail}
		aria-hidden="true"
		class="rail absolute left-5 w-px bg-line md:left-1/2 md:-translate-x-1/2">
		<div bind:this={fill} class="fill h-full w-full origin-top bg-violet"></div>
	</div>

	<ol bind:this={list} class="relative">
		{#each steps as step, i (step.number)}
			{@const left = i % 2 === 0}
			<!--
				The row stays full width and only its contents are constrained to a
				half. The node is centred against the row, so anchoring it to a
				half-width list item would park it on the quarter line instead of the
				rail.
			-->
			<li class="relative pb-14 md:pb-24">
				<span
					data-node
					class:lit={i + 1 <= current}
					class="node absolute top-0 left-0 flex size-10 items-center justify-center rounded-full text-sm font-medium tabular-nums md:left-1/2 md:-translate-x-1/2">
					{step.number}
				</span>

				<div
					class={[
						'flex flex-col gap-4 pl-16',
						left ? 'md:w-1/2 md:items-end md:pr-16 md:pl-0 md:text-right' : 'md:ml-auto md:w-1/2'
					]}>
					<div class={['flex flex-wrap items-center gap-3', left && 'md:flex-row-reverse']}>
						<h2 class="text-2xl font-medium md:text-3xl">{step.title}</h2>
						<span
							class="inline-flex rounded-full border border-line-strong px-3 py-1 text-xs text-ink-soft">
							{step.duration}
						</span>
					</div>

					<p class="max-w-lg text-ink-muted">{step.body}</p>

					<ul class={['mt-2 flex flex-col gap-2.5', left && 'md:items-end']}>
						{#each step.detail as item (item)}
							<li
								class={[
									'flex items-start gap-3 text-sm text-ink-muted',
									left && 'md:flex-row-reverse md:text-right'
								]}>
								<span
									class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
									<Check class="size-2.5" />
								</span>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	/*
	 * Defaults that hold up before the measuring effect runs, and if it never does.
	 * JS replaces both with exact values pinned to the first and last node.
	 */
	.rail {
		top: 1.25rem;
		bottom: 3.5rem;
	}

	.fill {
		transform: scaleY(0);
	}

	.node {
		background-color: var(--color-paper);
		border: 1px solid var(--color-line-strong);
		color: var(--color-ink-soft);
		transition:
			background-color 320ms var(--ease-out-expo),
			border-color 320ms var(--ease-out-expo),
			color 320ms var(--ease-out-expo),
			scale 320ms var(--ease-spring);
	}

	/*
	 * Without JavaScript the rail stays grey and only the first node is lit, which
	 * is a coherent static timeline rather than a broken animated one.
	 */
	.node.lit {
		background-color: var(--color-violet);
		border-color: var(--color-violet);
		color: #fff;
		scale: 1.08;
	}
</style>
