import { error } from '@sveltejs/kit';
import { getProject, getNextProject, projects } from '#lib/content';

export function load({ params }) {
	const project = getProject(params.slug);
	if (!project) error(404, `No project called “${params.slug}”`);

	return { project, next: getNextProject(params.slug) };
}

/** Tells the prerenderer every case study to build, without relying on crawling. */
export function entries() {
	return projects.map(({ slug }) => ({ slug }));
}
