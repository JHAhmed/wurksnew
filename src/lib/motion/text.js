/**
 * Text animation helpers.
 *
 * Both of these mangle an element's text content, which is hostile to screen
 * readers. The markup that uses them pairs the animated span (aria-hidden) with
 * an `sr-only` copy of the real text, so assistive tech reads the sentence while
 * the eye gets the effect.
 */

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Wrap each character in its own inline-block span so they can be animated
 * individually. Returns the spans, plus a restore function.
 */
export function splitChars(el) {
	const source = el.textContent ?? '';
	const spans = [];
	const fragment = document.createDocumentFragment();

	for (const char of source) {
		const span = document.createElement('span');
		// A collapsed inline-block space has no width, so use a non-breaking space.
		span.textContent = char === ' ' ? ' ' : char;
		span.style.display = 'inline-block';
		span.style.willChange = 'transform';
		fragment.append(span);
		spans.push(span);
	}

	el.replaceChildren(fragment);

	return {
		chars: spans,
		restore() {
			el.textContent = source;
		}
	};
}

/**
 * The character-scramble effect from the original site, rewritten on rAF rather
 * than setInterval so it tracks the display's refresh rate.
 *
 * The word is replaced with noise synchronously, before the first paint after
 * mount, so the reader never sees the real word sitting there waiting to be
 * animated. `hold` keeps it churning as pure noise before letters start locking
 * in. Width is measured and pinned first, so the line doesn't shift as the
 * glyphs change under it.
 */
export function scramble(el, { duration = 1900, hold = 700, glyphs = GLYPHS } = {}) {
	const final = el.textContent ?? '';
	const { width } = el.getBoundingClientRect();
	el.style.display = 'inline-block';
	el.style.minWidth = `${Math.ceil(width)}px`;

	const noise = () => glyphs[(Math.random() * glyphs.length) | 0];

	// Churn slower than the refresh rate. Every frame reads as static hash.
	const CHURN_MS = 45;
	let lastChurn = 0;
	let rendered = '';

	const started = performance.now();
	let frame = 0;

	function paint(settled, force) {
		let out = '';
		for (let i = 0; i < final.length; i++) {
			if (final[i] === ' ') out += ' ';
			else if (i < settled) out += final[i];
			else out += force ? noise() : (rendered[i] ?? noise());
		}
		rendered = out;
		el.textContent = out;
	}

	function tick(now) {
		const elapsed = now - started;
		const t = Math.min(Math.max(elapsed - hold, 0) / duration, 1);
		const eased = 1 - Math.pow(1 - t, 3);
		const settled = Math.floor(eased * final.length);

		const churn = now - lastChurn >= CHURN_MS;
		if (churn) lastChurn = now;
		paint(settled, churn);

		if (t < 1) frame = requestAnimationFrame(tick);
		else el.textContent = final;
	}

	paint(0, true);
	frame = requestAnimationFrame(tick);

	return () => {
		cancelAnimationFrame(frame);
		el.textContent = final;
		el.style.minWidth = '';
	};
}
