<script>
	import { Button, CtaBand, Seo, TechIcon } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { site } from '#lib/content';
	import { breadcrumbSchema } from '#lib/seo';
	import ArrowRight from '~icons/ph/arrow-right-bold';
	import Check from '~icons/ph/check-bold';

	let { data } = $props();
	let { project, next } = $derived(data);

	let meta = $derived(
		[
			{ label: 'Client', value: project.client },
			{ label: 'Industry', value: project.industry },
			{ label: 'Role', value: project.role },
			{ label: 'Scope', value: project.timeline },
			{ label: 'Location', value: project.location }
		].filter((row) => row.value)
	);

	let jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'CreativeWork',
			name: `${project.title}: ${project.category}`,
			about: project.industry,
			description: project.summary,
			image: `${site.url}${project.image}`,
			creator: { '@type': 'Organization', name: site.name, url: site.url }
		},
		breadcrumbSchema([
			{ name: 'Work', path: '/work' },
			{ name: project.title, path: `/work/${project.slug}` }
		])
	]);
</script>

<Seo
	title={project.title}
	description="{project.summary} A {project.category.toLowerCase()} project by Wurks Studio."
	image={project.image}
	type="article"
	{jsonLd} />

<article>
	<header class="shell pb-12 md:pb-16">
		<a
			href="/work"
			class="group inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 ease-out-expo hover:text-ink">
			<ArrowRight
				class="size-3 rotate-180 transition-transform duration-200 ease-out-expo group-hover:-translate-x-1" />
			All work
		</a>

		<p class="label mt-10">{project.category} · {project.industry}</p>

		<h1
			data-reveal
			{@attach reveal({ y: 18 })}
			class="mt-6 max-w-4xl text-3xl font-medium md:text-5xl">
			{project.title}
		</h1>

		<p
			data-reveal
			{@attach reveal({ y: 14, delay: 80 })}
			class="mt-8 max-w-2xl text-xl text-ink-muted">
			{project.excerpt}
		</p>
	</header>

	<div class="shell">
		<img
			src={project.image}
			alt={project.imageAlt}
			fetchpriority="high"
			decoding="async"
			class="aspect-[16/10] w-full rounded-xl border border-line object-cover" />
	</div>

	<!-- Facts bar: the details a prospective client scans for before reading. -->
	<div class="shell mt-14 md:mt-20">
		<dl
			{@attach revealGroup({ y: 14, stagger: 50 })}
			class="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
			{#each meta as row (row.label)}
				<div data-reveal class="flex flex-col gap-2 bg-surface p-5 md:p-6">
					<dt class="label">{row.label}</dt>
					<dd class="font-medium text-balance">{row.value}</dd>
				</div>
			{/each}
		</dl>

		<div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
			<div class="flex flex-wrap items-center gap-4">
				<span class="label">Built with</span>
				<ul class="flex flex-wrap items-center gap-4">
					{#each project.stack as tech (tech.id)}
						<li class="flex items-center gap-2 text-sm text-ink-muted">
							<TechIcon id={tech.id} class="size-4" />
							{tech.label}
						</li>
					{/each}
				</ul>
			</div>

			{#if project.link}
				<Button href={project.link} variant="outline" size="sm" external arrow>
					{project.linkLabel}
				</Button>
			{/if}
		</div>
	</div>

	<!-- The problem -->
	<section class="shell band">
		<div class="grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
			<h2 class="label md:pt-3">The problem</h2>
			<p
				data-reveal
				{@attach reveal({ y: 16 })}
				class="max-w-3xl text-2xl leading-relaxed font-medium text-balance">
				{project.challenge}
			</p>
		</div>
	</section>

	<!-- What we did -->
	<section class="band border-y border-line bg-sunken">
		<div class="shell grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
			<h2 class="label md:pt-3">What we did</h2>

			<!--
				Ghosted display numerals rather than a ruled list with a violet label:
				/process now draws its steps that way, and the two pages were already
				close enough to be mistaken for one another.
			-->
			<ol {@attach revealGroup({ y: 20, stagger: 80 })} class="flex max-w-3xl flex-col gap-12">
				{#each project.approach as item, i (item.title)}
					<li data-reveal class="grid gap-3 md:grid-cols-[minmax(0,5rem)_minmax(0,1fr)] md:gap-10">
						<span class="text-5xl leading-none font-medium text-line-strong tabular-nums">
							{String(i + 1).padStart(2, '0')}
						</span>
						<div>
							<h3 class="text-2xl font-medium">{item.title}</h3>
							<p class="mt-4 text-lg text-ink-muted">{item.body}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- What shipped -->
	<section class="shell band">
		<div class="grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-16">
			<h2 class="label md:pt-2">What shipped</h2>

			<!-- Ruled columns, not cards: the white card grid is doing enough work elsewhere. -->
			<ul
				{@attach revealGroup({ y: 14, stagger: 60 })}
				class="grid max-w-3xl gap-x-14 sm:grid-cols-2">
				{#each project.delivered as item (item)}
					<li data-reveal class="flex items-start gap-3 border-b border-line py-4">
						<span class="mt-1 flex size-4 shrink-0 items-center justify-center text-violet">
							<Check class="size-3" />
						</span>
						<span class="text-ink-muted">{item}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Next project -->
	<section class="border-t border-line">
		<a
			href="/work/{next.slug}"
			class="group block bg-sunken transition-colors duration-300 ease-out-expo hover:bg-line">
			<div
				class="shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
				<div>
					<p class="label">Next project</p>
					<p class="mt-4 text-4xl font-medium">{next.title}</p>
					<p class="mt-2 text-ink-muted">{next.category} · {next.industry}</p>
				</div>

				<span
					class="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-ink text-ink transition-[background-color,color,transform] duration-200 ease-out-expo group-hover:bg-ink group-hover:text-paper md:size-20">
					<ArrowRight class="size-5 transition-transform duration-200 ease-out-expo" />
				</span>
			</div>
		</a>
	</section>
</article>

<CtaBand
	title="Want something like this?"
	lead="Every project on this site started with a short conversation about what the business actually needed. Yours can too." />
