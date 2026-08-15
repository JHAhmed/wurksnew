import Lenis from 'lenis';
import { prefersReducedMotion } from './reveal.js';

/** @type {import('lenis').default | null} */
let instance = null;

/** The live Lenis instance, or null when smooth scrolling is off. */
export function getLenis() {
	return instance;
}

/**
 * Starts smooth scrolling and returns a teardown function.
 *
 * Touch is deliberately left on native scrolling. Hijacking it costs more in
 * responsiveness on mid-range phones than the smoothing is worth, and that is a
 * large share of the audience here.
 */
export function initSmoothScroll() {
	if (prefersReducedMotion()) return () => {};

	const lenis = new Lenis({
		lerp: 0.115,
		wheelMultiplier: 1.05,
		smoothWheel: true,
		syncTouch: false,
		anchors: { offset: -96 }
	});

	instance = lenis;

	let frame = requestAnimationFrame(function loop(time) {
		lenis.raf(time);
		frame = requestAnimationFrame(loop);
	});

	return () => {
		cancelAnimationFrame(frame);
		lenis.destroy();
		instance = null;
	};
}
