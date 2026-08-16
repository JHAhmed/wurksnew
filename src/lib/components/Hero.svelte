<script>
	import Button from './Button.svelte';
	import Sticker from './Sticker.svelte';
	import { prefersReducedMotion } from '#lib/motion';
	import { splitChars, scramble } from '#lib/motion/text.js';
	import Sparkle from '~icons/octicon/sparkle-fill-24';
	import HeartStraight from '~icons/ph/heart-straight-fill';
	import { scale } from 'svelte/transition';

	const EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';

	/** @type {HTMLElement} */
	let root;

	/**
	 * One choreographed sequence rather than three independent loops. The original
	 * looped forever, which competed with reading the headline. Here it plays once
	 * on load, and the expanding "o" replays on hover so the charm survives
	 * without the distraction.
	 */
	$effect(() => {
		if (!root || prefersReducedMotion()) return;

		const teardown = [];

		// 1. Headline lines rise out of their masks.
		const lines = [...root.querySelectorAll('[data-line]')];
		lines.forEach((line, i) => {
			line.removeAttribute('data-reveal');
			line.animate(
				[
					{ opacity: 0, transform: 'translateY(105%)' },
					{ opacity: 1, transform: 'translateY(0)' }
				],
				{ duration: 900, delay: 80 + i * 110, easing: EXPO, fill: 'both' }
			);
		});

		// 2. The sub-line and actions follow the headline, not each other.
		const tail = [...root.querySelectorAll('[data-tail]')];
		tail.forEach((el, i) => {
			el.removeAttribute('data-reveal');
			el.animate(
				[
					{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(5px)' },
					{ opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' }
				],
				{ duration: 760, delay: 560 + i * 90, easing: EXPO, fill: 'both' }
			);
		});

		// 3. The expanding "o". Kept inline so it pushes the surrounding letters
		// apart, which is the whole charm of it. A single animation is held on to
		// and cancelled before replaying, so repeated hovers can't stack and fight.
		const expander = root.querySelector('[data-expander]');
		/** @type {Animation | null} */
		let stretchAnim = null;

		const stretch = () => {
			if (!expander) return;
			if (stretchAnim?.playState === 'running') return;
			stretchAnim?.cancel();
			/*
				A spring rather than a smooth in-and-out. It springs open past its
				resting width, wobbles once at full stretch, then contracts with a
				small undershoot before settling. Two symmetric keyframes and one
				easing curve read as mechanical, which is what made it look linear.
			*/
			stretchAnim = expander.animate(
				[
					{ width: 'var(--o-size)', easing: 'cubic-bezier(0.34, 1.5, 0.5, 1)' },
					{ width: 'var(--o-stretch)', offset: 0.36, easing: 'cubic-bezier(0.4, 0, 0.5, 1)' },
					{
						width: 'calc(var(--o-stretch) * 0.94)',
						offset: 0.5,
						easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)'
					},
					{ width: 'var(--o-stretch)', offset: 0.62, easing: 'cubic-bezier(0.5, 0, 0.4, 1)' },
					{
						width: 'calc(var(--o-size) * 0.95)',
						offset: 0.88,
						easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)'
					},
					{ width: 'var(--o-size)' }
				],
				{ duration: 1500 }
			);
		};

		const stretchTimer = setTimeout(stretch, 760);
		teardown.push(() => {
			clearTimeout(stretchTimer);
			stretchAnim?.cancel();
		});

		const word = root.querySelector('[data-modern]');
		word?.addEventListener('pointerenter', stretch);
		teardown.push(() => word?.removeEventListener('pointerenter', stretch));

		// 4. "Agency" lifts letter by letter.
		const agency = root.querySelector('[data-agency]');
		if (agency) {
			const { chars, restore } = splitChars(agency);
			teardown.push(restore);
			chars.forEach((char, i) =>
				char.animate(
					[
						{ transform: 'translateY(0)' },
						{ transform: 'translateY(-0.32em)', offset: 0.45 },
						{ transform: 'translateY(0)' }
					],
					{ duration: 950, delay: 780 + i * 55, easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)' }
				)
			);
		}

		// 5. "Digital" starts as noise and resolves out of it.
		const target = root.querySelector('[data-scramble]');
		if (target) teardown.push(scramble(target, { duration: 1900, hold: 700 }));

		// 6. The heart badge scales up and fades in after the rest of the headline is done.
		const heart = root.querySelector('[data-heart]');
		if (heart) {
			heart.animate(
				[
					{ opacity: 0, transform: 'scale(0)' },
					{
						opacity: 1,
						transform: 'scale(1.26)',
						offset: 0.42,
						easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)'
					},
					{
						opacity: 1,
						transform: 'scale(1)',
						offset: 0.7,
						easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
					}
				],
				{ duration: 500, delay: 1200, fill: 'both' }
			);
		}

		return () => teardown.forEach((fn) => fn());
	});
</script>

<section bind:this={root} class="shell relative pt-6 pb-16 md:pt-10 md:pb-24">
	<p data-tail data-reveal class="label">
		Minimalist web design &amp; development. Chennai, India.
	</p>

	<!--
		text-wrap is forced back to normal here. The base layer balances headings,
		and re-balancing the whole h1 on every frame of the "o" width animation is
		what made it judder.
	-->
	<h1
		class="no-balance mt-7 text-6xl font-medium uppercase md:mt-9"
		aria-label="The modern agency redefining digital solutions">
		<span class="block overflow-hidden pb-[0.08em]">
			<span data-line data-reveal class="block" aria-hidden="true">
				The <span data-modern class="whitespace-nowrap"
					>M<span
						data-expander
						style="--o-size: 0.78em; --o-stretch: 2.1em"
						class="mx-[0.02em] inline-block h-[0.72em] w-(--o-size) rounded-full border-[0.090em] border-current align-baseline"
					></span
					>DERN</span>
				<Sparkle
					class="inline-block size-[0.42em] animate-[spin_10s_linear_infinite] align-[0.12em] text-violet" />
			</span>
		</span>

		<span class="block overflow-hidden pb-[0.08em]">
			<span data-line data-reveal class="block text-violet" aria-hidden="true">
				<span data-agency class="inline-block">AGENCY</span>
			</span>
		</span>

		<span class="block overflow-hidden pb-[0.08em]">
			<span data-line data-reveal class="block" aria-hidden="true">
				REDEFINING <br class="sm:hidden" /><span class="font-normal italic"><span data-scramble>DIGITAL</span></span> SOLUTIONS
			</span>
		</span>
	</h1>

	<div class="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
		<p data-tail data-reveal class="max-w-xl text-lg text-ink-muted md:text-xl">
			We build websites that stand out. Fast, clear, and impossible to mistake for a template.
		</p>

		<div data-tail data-reveal class="flex shrink-0 flex-wrap items-center gap-3">
			<Button href="/start" size="lg" badge>Start a project</Button>
			<Button href="/work" variant="outline" size="lg" arrow>See the work</Button>
		</div>
	</div>

	<div data-tail data-reveal class="mt-10">
		<Sticker tone="lime" rotate={0} class="relative hover:rotate-2">
			Based in Chennai, India
			<HeartStraight data-heart class="absolute -top-2 -right-2 size-6 rotate-20 text-blush" />
		</Sticker>
	</div>
</section>

<!-- <style>
	[data-heart] {
		opacity: 0;
		transform: scale(0);
	}
</style> -->
