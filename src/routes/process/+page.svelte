<script>
	import { CtaBand, ScrollText, Seo } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { principles, steps } from '#lib/content';
	import Check from '~icons/ph/check-bold';
</script>

<Seo
	title="Process"
	description="How a Wurks Studio project runs, step by step: conversation, scope and proposal, design, build, launch and care. Fixed scope, weekly updates, no surprises." />

<section class="shell pb-14 md:pb-20">
	<p class="label">Process</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-4xl text-5xl font-medium">
		Five steps, and you always know which one you're on.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted">
		Most of what makes a web project stressful isn't the work. It's not knowing what's happening. So
		here is exactly how it goes, before you've spent a rupee.
	</p>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell">
		<ol {@attach revealGroup({ y: 22, stagger: 80 })} class="flex flex-col gap-4">
			{#each steps as step (step.number)}
				<li
					data-reveal
					class="grid gap-6 rounded-xl border border-line bg-surface p-7 md:grid-cols-[minmax(0,4rem)_minmax(0,22rem)_minmax(0,1fr)] md:gap-12 md:p-10">
					<span class="text-3xl font-medium text-violet">{step.number}</span>

					<div>
						<h2 class="text-2xl font-medium">{step.title}</h2>
						<p class="label mt-3">{step.duration}</p>
						<p class="mt-4 text-ink-muted">{step.body}</p>
					</div>

					<ul
						class="flex flex-col gap-3 border-t border-line pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-12">
						{#each step.detail as item (item)}
							<li class="flex items-start gap-3 text-sm">
								<span
									class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
									<Check class="size-2.5" />
								</span>
								<span class="text-ink-muted">{item}</span>
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="shell band">
	<p class="label">How we work</p>
	<ScrollText
		class="mt-8 max-w-5xl text-2xl leading-[1.28] font-medium tracking-tight text-balance md:text-4xl">
		We would rather lose a project at the proposal stage than deliver one that doesn't work. That
		single preference explains almost everything else about how we run things.
	</ScrollText>
</section>

<section class="band border-t border-line bg-sunken">
	<div class="shell">
		<div {@attach revealGroup({ y: 18, stagger: 70 })} class="grid grid-cols-2 gap-4">
			{#each principles as principle (principle.title)}
				<div data-reveal class="rounded-xl border border-line bg-surface p-7 md:p-9">
					<h3 class="text-xl font-medium md:text-2xl">{principle.title}</h3>
					<p class="mt-4 text-sm text-ink-muted md:text-lg">{principle.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<CtaBand
	title="Ready when you are."
	lead="Step one costs nothing and takes about twenty minutes." />
