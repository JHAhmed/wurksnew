import { error } from '@sveltejs/kit';
import { getService, getProject, services } from '#lib/content';

export function load({ params }) {
	const service = getService(params.slug);
	if (!service) error(404, `No service called “${params.slug}”`);

	const related = (service.relatedWork ?? []).map(getProject).filter(Boolean);

	return { service, related };
}

export function entries() {
	return services.map(({ slug }) => ({ slug }));
}
