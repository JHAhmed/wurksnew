<script>
	import TechIcon from './TechIcon.svelte';
	import ArrowRight from '~icons/ph/arrow-right-bold';

	let { project, priority = false, size = 'md' } = $props();

	let ratio = $derived(size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3] sm:aspect-[16/10]');
</script>

<a href="/work/{project.slug}" class="group block focus-visible:outline-offset-8">
	<div class={['relative overflow-hidden rounded-xl border border-line bg-sunken', ratio]}>
		<img
			src={project.image}
			alt={project.imageAlt}
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : 'auto'}
			decoding="async"
			class="size-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
		/>

		<div
			class="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-full border border-line bg-surface/85 px-3.5 py-2 backdrop-blur-md"
		>
			{#each project.stack.slice(0, 4) as tech (tech.id)}
				<span class="text-ink-muted" title={tech.label}>
					<TechIcon id={tech.id} class="size-4" />
					<span class="sr-only">{tech.label}</span>
				</span>
			{/each}
		</div>

		{#if project.wip}
			<span
				class="absolute top-3 right-3 rounded-full border border-ink bg-lime px-3 py-1 text-micro font-medium tracking-[0.16em] text-ink uppercase"
			>
				In progress
			</span>
		{/if}
	</div>

	<div class="mt-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
		<div class="flex flex-col gap-1.5 md:basis-2/5">
			<h3 class="text-2xl font-medium">{project.title}</h3>
			<p class="label">{project.category} · {project.industry}</p>
		</div>

		<div class="flex flex-col items-start gap-4 md:basis-3/5">
			<p class="text-ink-muted">{project.summary}</p>
			<span
				class="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 ease-out-expo group-hover:text-violet"
			>
				Read the case study
				<ArrowRight
					class="size-3.5 transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
				/>
			</span>
		</div>
	</div>
</a>
