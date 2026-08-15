<script>
	import { setupGsap } from '#lib/motion/gsap.js';
	import { prefersReducedMotion } from '#lib/motion';

	let { class: klass = '', children } = $props();

	/** @type {HTMLElement} */
	let el;

	/**
	 * Word-by-word reveal tied to scroll position, so the statement resolves as
	 * the reader travels through it. Carried over from the original site, but scoped
	 * and torn down properly so it can't leak ScrollTriggers between routes.
	 */
	$effect(() => {
		if (!el || prefersReducedMotion()) return;

		const ctx = setupGsap();
		if (!ctx) return;

		const { gsap, SplitText } = ctx;
		const split = SplitText.create(el, { type: 'words' });

		const tween = gsap.from(split.words, {
			opacity: 0.14,
			filter: 'blur(3px)',
			y: 6,
			stagger: 0.3,
			duration: 1.6,
			ease: 'power2.out',
			scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 58%', scrub: 1 }
		});

		return () => {
			tween.scrollTrigger?.kill();
			tween.kill();
			split.revert();
			ctx.detach?.();
		};
	});
</script>

<div bind:this={el} class={klass}>{@render children()}</div>
