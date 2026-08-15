/**
 * Reveal primitives.
 *
 * Elements opt in by carrying `data-reveal`, which app.css hides only when JS is
 * running and motion is welcome. The attachment then plays them in and drops the
 * attribute. No JS, or reduced motion, means the content was never hidden at all.
 *
 * Built on IntersectionObserver + the Web Animations API rather than a library.
 * These fire on nearly every element on the site, so they should cost nothing.
 */

const DEFAULTS = {
	y: 14,
	x: 0,
	blur: 6,
	scale: 1,
	rotate: 0,
	delay: 0,
	duration: 900,
	easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
	/*
	 * threshold stays at 0 and the trigger line is set with a negative bottom
	 * margin instead. A ratio-based threshold is unreachable for any element
	 * taller than a few viewports, which silently strands long sections.
	 */
	margin: '0px 0px -12% 0px',
	once: true
};

function prefersReducedMotion() {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

function transformOf({ x, y, scale, rotate }) {
	const parts = [];
	if (x || y) parts.push(`translate3d(${x}px, ${y}px, 0)`);
	if (scale !== 1) parts.push(`scale(${scale})`);
	if (rotate) parts.push(`rotate(${rotate}deg)`);
	return parts.length ? parts.join(' ') : 'none';
}

/**
 * Claim an element for JavaScript. app.css only applies its visibility failsafe
 * to unarmed elements, so arming is what stops a revealed element from being
 * force-shown and then animating in from zero again a moment later.
 */
function arm(node) {
	node.setAttribute('data-reveal-armed', '');
}

function show(node) {
	node.removeAttribute('data-reveal');
	node.style.opacity = '';
}

function play(node, o, extraDelay = 0) {
	node.removeAttribute('data-reveal');

	const from = {
		opacity: 0,
		transform: transformOf(o),
		filter: o.blur ? `blur(${o.blur}px)` : 'blur(0px)'
	};
	const to = { opacity: 1, transform: 'none', filter: 'blur(0px)' };

	const animation = node.animate([from, to], {
		duration: o.duration,
		delay: o.delay + extraDelay,
		easing: o.easing,
		fill: 'both'
	});

	/*
	 * `fill: both` is needed so the element stays hidden through its delay, but a
	 * finished filled animation keeps overriding CSS forever — the animation
	 * origin outranks author styles. Left alone it pins filter, transform and
	 * opacity, which silently kills every later hover effect on the element (the
	 * testimonial blur was stuck at `blur(0px)` because of exactly this).
	 *
	 * Cancelling once finished hands the element back to CSS. The end state and
	 * the element's natural state are identical here, so nothing moves.
	 */
	animation.finished.then(() => animation.cancel()).catch(() => {});

	return animation;
}

/**
 * Shared wiring for both reveal styles.
 * @param trigger the element whose position decides when to play
 * @param collect returns the elements that should animate, called fresh each time
 */
function setup(trigger, collect, o, stagger) {
	collect().forEach(arm);

	if (prefersReducedMotion()) {
		collect().forEach(show);
		return;
	}

	/** Is the trigger inside the band where a reveal should have fired? */
	const inRange = () => {
		const rect = trigger.getBoundingClientRect();
		return rect.top < window.innerHeight * 0.88 && rect.bottom > 0;
	};

	// `collect` only ever returns elements still carrying `data-reveal`, and play
	// removes it, so running this repeatedly can't replay anything.
	const playPending = () => collect().forEach((target, i) => play(target, o, i * stagger));

	let observer;

	/*
	 * Two frames of delay before observing. During a view transition the new DOM
	 * is built while the transition overlay is still up, and an observer created
	 * in that window can miss its first callback entirely.
	 */
	let frame = requestAnimationFrame(() => {
		frame = requestAnimationFrame(() => {
			// Already scrolled past (back navigation, restored position): just show it.
			if (trigger.getBoundingClientRect().bottom < 0) {
				collect().forEach(show);
				return;
			}

			observer = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) playPending();
					}
				},
				{ threshold: 0, rootMargin: o.margin }
			);

			observer.observe(trigger);
		});
	});

	/*
	 * Navigating between two case studies reuses this container element, so the
	 * attachment never re-runs, but the keyed {#each} inside swaps in entirely new
	 * children. Those arrive unarmed and unobserved, and used to sit invisible
	 * until the CSS failsafe fired seconds later. Catch them as they land.
	 */
	const mutations = new MutationObserver(() => {
		const fresh = collect().filter((el) => !el.hasAttribute('data-reveal-armed'));
		if (!fresh.length) return;
		fresh.forEach(arm);
		if (inRange()) fresh.forEach((target, i) => play(target, o, i * stagger));
	});

	mutations.observe(trigger, { childList: true, subtree: true });

	return () => {
		cancelAnimationFrame(frame);
		observer?.disconnect();
		mutations.disconnect();
	};
}

/**
 * Reveal a single element as it enters the viewport.
 * @example <div data-reveal {@attach reveal({ y: 20 })}>…</div>
 */
export function reveal(options = {}) {
	const o = { ...DEFAULTS, ...options };
	return (node) => setup(node, () => (node.hasAttribute('data-reveal') ? [node] : []), o, 0);
}

/**
 * Reveal a container's `[data-reveal]` descendants in sequence. Put this on the
 * parent and mark each child, so the stagger reads as one gesture rather than a
 * scatter of independent animations.
 * @example <ul {@attach revealGroup({ stagger: 70 })}><li data-reveal>…</li></ul>
 */
export function revealGroup(options = {}) {
	const { stagger = 80, ...rest } = options;
	const o = { ...DEFAULTS, ...rest };
	return (node) => setup(node, () => [...node.querySelectorAll('[data-reveal]')], o, stagger);
}

export { prefersReducedMotion };
