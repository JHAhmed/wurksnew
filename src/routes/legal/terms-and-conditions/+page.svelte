<script>
	import { Seo } from '#lib/components';
	import { contact } from '#lib/content';
	import { terms, termsUpdated } from '#lib/content/legal.js';
</script>

<Seo
	title="Terms and Conditions"
	description="The terms and conditions covering Wurks Studio's web design and development services: scope, payment, ownership, confidentiality and governing law."
/>

<section class="shell pb-14 md:pb-20">
	<p class="label">Legal</p>
	<h1 class="mt-7 max-w-3xl text-5xl font-medium">
		Terms <span class="font-normal italic">&amp;</span> Conditions
	</h1>
	<p class="mt-6 max-w-2xl text-lg text-ink-muted">
		The policies covering our client work. Please read these before engaging our services, and ask
		if anything here is unclear.
	</p>
	<p class="mt-6 text-sm text-ink-soft">Last updated: {termsUpdated}</p>
</section>

<section class="shell pb-24 md:pb-32">
	<div class="grid gap-12 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-20">
		<nav aria-label="Sections" class="lg:sticky lg:top-32 lg:self-start">
			<p class="label">Contents</p>
			<ol class="mt-5 flex flex-col gap-2.5">
				{#each terms as section, i (section.id)}
					<li>
						<a
							href="#{section.id}"
							class="flex gap-3 text-sm text-ink-muted transition-colors duration-200 ease-out-expo hover:text-violet"
						>
							<span class="text-ink-faint tabular-nums">{String(i + 1).padStart(2, '0')}</span>
							{section.title}
						</a>
					</li>
				{/each}
			</ol>
		</nav>

		<div class="flex max-w-3xl flex-col">
			{#each terms as section, i (section.id)}
				<section id={section.id} class="scroll-mt-32 border-b border-line py-8 first:pt-0">
					<p class="label text-violet">{String(i + 1).padStart(2, '0')}</p>
					<h2 class="mt-3 text-2xl font-medium">{section.title}</h2>
					<p class="mt-4 text-lg leading-relaxed text-ink-muted">{section.content}</p>
				</section>
			{/each}

			<p class="mt-10 text-ink-muted">
				Questions about any of this? Email
				<a
					href="mailto:{contact.email}"
					class="font-medium text-violet underline underline-offset-4"
				>
					{contact.email}
				</a>.
			</p>
		</div>
	</div>
</section>
