<script>
	import TechIcon from './TechIcon.svelte';
	import { setupGsap } from '#lib/motion/gsap.js';
	import { prefersReducedMotion } from '#lib/motion';
	import ArrowUpRight from '~icons/ph/arrow-up-right-bold';

	let { projects = [] } = $props();

	/** @type {HTMLElement} */
	let root;

	/*
	 * The stacking itself is plain CSS `position: sticky`: each card parks a
	 * little lower than the one before, so earlier cards stay visible as a stack
	 * of edges. GSAP only adds the departure — as the next card climbs over it,
	 * the one underneath drops back and tilts, which is what sells them as
	 * physical cards rather than stacked divs.
	 */
	$effect(() => {
		if (!root || prefersReducedMotion()) return;

		const ctx = setupGsap();
		if (!ctx) return;

		const { gsap, ScrollTrigger } = ctx;
		const cards = [...root.querySelectorAll('[data-card]')];
		const tweens = [];

		cards.forEach((card, i) => {
			const next = cards[i + 1];
			if (!next) return;

			tweens.push(
				gsap.to(card.querySelector('[data-card-inner]'), {
					scale: 0.93,
					// Alternate the lean so the stack looks shuffled, not fanned.
					rotate: i % 2 === 0 ? -2.2 : 1.8,
					yPercent: -3,
					ease: 'none',
					scrollTrigger: {
						/*
						 * Keyed to this card's own natural position, not the next card's.
						 * Every card here is sticky, so once one parks its rendered
						 * position stops advancing and any trigger reading from it
						 * freezes partway. Start where this card parks, and run for as
						 * long as the next card takes to climb over it.
						 */
						trigger: card,
						start: () => `top ${stickyTop(card)}`,
						end: () => `+=${next.offsetHeight}`,
						scrub: 0.6,
						invalidateOnRefresh: true
					}
				})
			);
		});

		/** The offset this card sticks at, read back from the CSS. */
		function stickyTop(card) {
			return parseFloat(getComputedStyle(card).top) || 0;
		}

		// Lazily-loaded imagery lands after first layout and shifts every
		// measurement below it, so re-measure once the page has fully settled.
		const onLoad = () => ScrollTrigger.refresh();
		if (document.readyState === 'complete') ScrollTrigger.refresh();
		else window.addEventListener('load', onLoad, { once: true });

		return () => {
			window.removeEventListener('load', onLoad);
			tweens.forEach((t) => {
				t.scrollTrigger?.kill();
				t.kill();
			});
			ctx.detach?.();
		};
	});
</script>

<div bind:this={root} class="work-stack">
	{#each projects as project, i (project.slug)}
		<article
			data-card
			style:--i={i}
			style:z-index={i + 1}
			class="work-stack__item sticky pb-6 md:pb-10"
		>
			<a
				data-card-inner
				href="/work/{project.slug}"
				class="group block origin-top rounded-2xl border-2 border-ink bg-surface p-4 shadow-[6px_6px_0_var(--color-ink)] transition-[box-shadow,translate] duration-200 ease-out-expo hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[10px_10px_0_var(--color-violet)] md:p-6"
			>
				<div
					class="grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-10"
				>
					<div class="relative overflow-hidden rounded-xl border-2 border-ink bg-sunken">
						<img
							src={project.image}
							alt={project.imageAlt}
							loading={i === 0 ? 'eager' : 'lazy'}
							decoding="async"
							class="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
						/>

						{#if project.flagship}
							<span
								class="absolute top-3 left-3 rounded-full border-2 border-ink bg-lime px-3 py-1 text-micro font-medium tracking-[0.16em] text-ink uppercase"
							>
								Flagship
							</span>
						{/if}
						{#if project.wip}
							<span
								class="absolute top-3 right-3 rounded-full border-2 border-ink bg-surface px-3 py-1 text-micro font-medium tracking-[0.16em] text-ink uppercase"
							>
								In progress
							</span>
						{/if}
					</div>

					<div class="flex flex-col gap-5 md:pr-4">
						<div>
							<p class="label">{project.category} · {project.industry}</p>
							<h3 class="mt-3 text-4xl font-medium">{project.title}</h3>
						</div>

						<p class="text-ink-muted">{project.summary}</p>

						<ul class="flex flex-wrap items-center gap-3">
							{#each project.stack.slice(0, 4) as tech (tech.id)}
								<li
									class="flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-ink-muted"
								>
									<TechIcon id={tech.id} class="size-3.5" />
									{tech.label}
								</li>
							{/each}
						</ul>

						<span
							class="mt-1 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-medium transition-[background-color,color] duration-200 ease-out-expo group-hover:bg-ink group-hover:text-paper"
						>
							Read the case study
							<ArrowUpRight
								class="size-3.5 transition-transform duration-200 ease-out-expo group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
							/>
						</span>
					</div>
				</div>
			</a>
		</article>
	{/each}
</div>

<style>
	.work-stack__item {
		/* Each card parks lower than the last, leaving the earlier ones peeking out. */
		top: calc(7rem + var(--i) * 1.15rem);
	}

	@media (width < 48rem) {
		.work-stack__item {
			top: calc(6rem + var(--i) * 0.75rem);
		}
	}

	/*
	 * Sticky positioning is disorienting when motion is unwelcome, so the stack
	 * falls back to an ordinary list.
	 */
	@media (prefers-reduced-motion: reduce) {
		.work-stack__item {
			position: static;
		}
	}
</style>
