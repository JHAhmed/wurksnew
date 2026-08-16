import { prefersReducedMotion } from './reveal.js';

/**
 * Count the numbers in an element up from zero when it scrolls into view.
 *
 * Operates on the whole string rather than a bare number, so `6–12` and `1 day`
 * animate as readily as `20+`: every integer in the text counts up together and
 * the characters around them are left exactly as written. That means the markup
 * keeps its real content and stays correct with JavaScript off.
 *
 * Give the element `tabular-nums` so the figures don't jitter as they climb.
 *
 * @example <p data-count {@attach countUp()} class="tabular-nums">20+</p>
 */
export function countUp({ duration = 1400, margin = '0px 0px -15% 0px' } = {}) {
	return (node) => {
		const source = node.textContent ?? '';

		// Odd indices are the digit runs, even indices everything between them.
		const parts = source.split(/(\d+)/);
		if (parts.length < 2 || prefersReducedMotion()) return;

		const render = (t) => {
			let out = '';
			for (let i = 0; i < parts.length; i++) {
				out += i % 2 ? String(Math.round(Number(parts[i]) * t)) : parts[i];
			}
			node.textContent = out;
		};

		let frame = 0;
		let started = 0;

		const tick = (now) => {
			if (!started) started = now;
			const t = Math.min((now - started) / duration, 1);

			if (t < 1) {
				// Expo-out, to match --ease-out-expo elsewhere: quick off the mark,
				// long settle, so the last few digits land rather than stop.
				render(1 - Math.pow(2, -10 * t));
				frame = requestAnimationFrame(tick);
			} else {
				// Restore the source text rather than the rendered result, so any
				// formatting the regex split couldn't see survives intact.
				node.textContent = source;
			}
		};

		render(0);

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					observer.disconnect();
					frame = requestAnimationFrame(tick);
				}
			},
			{ threshold: 0, rootMargin: margin }
		);

		observer.observe(node);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			node.textContent = source;
		};
	};
}
