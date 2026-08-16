<script>
	import { Band, CtaBand, PageHeader, ProcessTimeline, ScrollText, Seo } from '#lib/components';
	import { revealGroup } from '#lib/motion';
	import { principles, steps } from '#lib/content';
</script>

<Seo
	title="Process"
	description="How a Wurks Studio project runs, step by step: conversation, scope and proposal, design, build, launch and care. Fixed scope, weekly updates, no surprises." />

<PageHeader
	variant="oversize"
	label="Process"
	title="Five steps, and you always know which one you're on."
	lead="Most of what makes a web project stressful isn't the work. It's not knowing what's happening. So here is exactly how it goes, before you've spent a rupee.">
	{#snippet aside()}
		<p class="label tabular-nums">01 — 05</p>
	{/snippet}
</PageHeader>

<Band tone="sunken">
	<ProcessTimeline {steps} />
</Band>

<Band tone="paper">
	<p class="label">How we work</p>
	<ScrollText
		class="mt-8 max-w-5xl text-2xl leading-[1.28] font-medium tracking-tight text-balance md:text-4xl">
		We would rather lose a project at the proposal stage than deliver one that doesn't work. That
		single preference explains almost everything else about how we run things.
	</ScrollText>
</Band>

<!--
	The same `principles` array also renders on /studio. Deliberately drawn as a
	ruled list here and as tilted sticker cards there, so landing on one page never
	feels like landing on the other.
-->
<Band tone="sunken" border="top">
	<p class="label">What we hold to</p>

	<ol {@attach revealGroup({ y: 18, stagger: 70 })} class="mt-10 flex flex-col">
		{#each principles as principle, i (principle.title)}
			<li
				data-reveal
				class="grid gap-3 border-t border-line-strong py-8 md:grid-cols-[minmax(0,5rem)_minmax(0,1fr)] md:gap-12 md:py-11">
				<span class="label pt-1 text-violet tabular-nums">{String(i + 1).padStart(2, '0')}</span>

				<div class="grid gap-4 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12">
					<h2 class="text-2xl font-medium text-balance md:text-3xl">{principle.title}</h2>
					<p class="max-w-2xl text-lg text-ink-muted">{principle.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</Band>

<CtaBand
	title="Ready when you are."
	lead="Step one costs nothing and takes about twenty minutes." />
