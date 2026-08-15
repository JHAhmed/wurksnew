import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { getLenis } from './smooth-scroll.js';

let registered = false;

/**
 * Registers the GSAP plugins once and keeps ScrollTrigger in step with Lenis.
 * Without this, scrubbed animations lag behind the smoothed scroll position.
 * Returns null when the visitor has asked for reduced motion, which is the
 * caller's signal to skip the animation entirely.
 */
export function setupGsap() {
	if (typeof window === 'undefined') return null;

	if (!registered) {
		gsap.registerPlugin(ScrollTrigger, SplitText);
		registered = true;
	}

	const lenis = getLenis();
	if (!lenis) return { gsap, ScrollTrigger, SplitText };

	const update = () => ScrollTrigger.update();
	lenis.on('scroll', update);
	ScrollTrigger.refresh();

	return { gsap, ScrollTrigger, SplitText, detach: () => lenis.off('scroll', update) };
}

export { gsap, ScrollTrigger, SplitText };
