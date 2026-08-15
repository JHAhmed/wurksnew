import { site } from '#lib/content';

/**
 * Turns a list of `{ q, a }` entries into FAQPage structured data.
 *
 * Google largely retired FAQ rich results for non-government, non-health sites,
 * so this is not here to win a SERP widget. It is here because answer engines
 * and Google's own entity extraction read it directly, and the studio's FAQs
 * carry the facts people actually search for: price, timeline, ownership.
 * Marking them up is the difference between that being prose we hope gets
 * parsed and a machine-readable answer.
 *
 * @param {{ q: string, a: string }[]} items
 */
export function faqSchema(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a }
		}))
	};
}

/**
 * Builds BreadcrumbList structured data for a nested page.
 *
 * Unlike FAQPage, breadcrumbs are still fully supported and render in place of
 * the raw URL in search results, so a case study shows
 * "Wurks Studio › Work › Audire" rather than a bare slug.
 *
 * @param {{ name: string, path: string }[]} trail ordered root-first, excluding home
 */
export function breadcrumbSchema(trail) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [{ name: site.name, path: '/' }, ...trail].map(({ name, path }, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name,
			item: `${site.url}${path}`
		}))
	};
}
