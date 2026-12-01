/**
 * Products the studio built for itself.
 *
 * Kept apart from `work.js` on purpose: every entry there is client work with a
 * client, a brief and a delivery, and these have none of that. Mixing them into
 * the case-study grid would read as padding and weaken the real projects.
 *
 * `href` points at each product's own page rather than a store listing or a
 * download, so the visitor lands on context first. That matters most for Stucky
 * while its Windows installer is unsigned and SmartScreen still warns on it.
 *
 * `slug` doubles as the anchor on /studio, which the navbar's Studio dropdown
 * links to, so renaming one means checking the other.
 *
 * Images come from each product's own landing page (static/products/).
 * - `phones`: transparent phone renders, staged on the product's accent ground.
 * - `cover`: one opaque image, fitted (not cropped) inside its half; `ground`
 *   matches the image's own background, so the letterboxing is invisible and
 *   the panel reads as one surface at any aspect ratio.
 */
export const products = [
	{
		slug: 'unicarus',
		name: 'Unicarus',
		platform: 'Android',
		price: 'Free',
		navNote: 'Crash alerts for riders',
		tagline: 'Crash detection for motorcycle riders.',
		description:
			'Notices a hard fall, counts down out loud for thirty seconds, and if nobody cancels, texts your emergency contacts where you are.',
		href: 'https://unicarus.wurks.studio',
		imageSide: 'right',
		media: {
			kind: 'phones',
			ground: 'var(--color-lime)',
			// Back to front.
			images: [
				{
					src: '/products/unicarus-riding.webp',
					alt: 'The Unicarus ride screen, recording a ride with hold-to-stop and hold-for-SOS controls.',
					width: 560,
					height: 1060
				},
				{
					src: '/products/unicarus-home.webp',
					alt: 'The Unicarus home screen, ready to ride, with the last ride and total distance protected.',
					width: 560,
					height: 982
				}
			]
		}
	},
	{
		slug: 'stucky',
		name: 'Stucky Notes',
		platform: 'Windows 11',
		price: 'Free & open source',
		navNote: 'Sticky notes for Windows',
		tagline: 'Sticky notes that behave like proper windows.',
		description:
			'Every note is its own window, with keyboard shortcuts, a dashboard, trash and backups. Everything stays on your own machine.',
		href: 'https://stucky.wurks.studio',
		imageSide: 'left',
		media: {
			kind: 'cover',
			// Sampled from the image itself: its background is a flat #f0eeed.
			ground: '#f0eeed',
			images: [
				{
					src: '/products/stucky.webp',
					alt: 'Three Stucky notes overlapping: a to-do, a shopping list and a reminder.',
					width: 620,
					height: 360
				}
			]
		}
	}
];
