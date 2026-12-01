<script>
	import { CtaBand, Seo, WorkCard } from '#lib/components';
	import { reveal } from '#lib/motion';
	import { categories, projects } from '#lib/content';

	let active = $state('All');

	let shown = $derived(active === 'All' ? projects : projects.filter((p) => p.category === active));
</script>

<Seo
	title="Work"
	description="Selected websites, web apps and product work by Wurks Studio. Includes Audire, Metromale Clinic, Daystar Solar, Zinda Education and UR Design." />

<section class="shell pb-14 md:pb-20">
	<p class="label">Work</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
		Websites and products we've put our name on.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted">
		Every project below is live, or on its way there. Each case study covers what the problem
		actually was, what we did about it, and what shipped.
	</p>
</section>

<section class="shell">
	<div
		role="group"
		aria-label="Filter projects by type"
		class="flex flex-wrap gap-2 border-y border-line py-5">
		{#each categories as category (category)}
			{@const isActive = active === category}
			<button
				type="button"
				aria-pressed={isActive}
				onclick={() => (active = category)}
				class={[
					'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out-expo active:scale-[0.97]',
					isActive
						? 'border-ink bg-ink text-paper'
						: 'border-line-strong text-ink-muted hover:border-ink hover:text-ink'
				]}>
				{category}
			</button>
		{/each}
	</div>
</section>

<section class="shell pt-14 pb-20 md:pt-20 md:pb-28">
	{#if shown.length}
		<div class="flex flex-col gap-16 md:gap-24">
			{#each shown as project, i (project.slug)}
				<div data-reveal {@attach reveal({ y: 24, blur: 8 })}>
					<WorkCard {project} size="lg" priority={i === 0} />
				</div>
			{/each}
		</div>
	{:else}
		<p class="py-16 text-center text-lg text-ink-muted">Nothing in this category yet.</p>
	{/if}

	<!-- The studio's own products live on /studio, kept out of the client case studies. -->
	<p class="mt-20 border-t border-line pt-8 text-lg text-ink-muted md:mt-28">
		Everything above was built for a client. For the things we make for ourselves,
		<a
			href="/studio#products"
			class="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-200 ease-out-expo hover:decoration-ink"
			>see Unicarus and Stucky Notes</a
		>.
	</p>
</section>

<CtaBand
	title="Your project could be the next one here."
	lead="Tell us what you're trying to build. We'll tell you what it takes, what it costs, and whether we're the right studio for it." />
