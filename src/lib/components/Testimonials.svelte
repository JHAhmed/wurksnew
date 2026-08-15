<script>
	import { revealGroup } from '#lib/motion';
	import { testimonials } from '#lib/content';

	let { tone = 'light' } = $props();

	/*
	 * Cards carry no chrome at rest, exactly as on the original site: no border,
	 * no fill, just text on the page. The hovered one materialises a border and a
	 * surface behind it while its siblings blur away. Giving every card a
	 * permanent border and white fill was what made this read wrong before.
	 */
	let card = $derived(
		tone === 'dark'
			? 'border-transparent hover:border-void-line hover:bg-void-soft'
			: 'border-transparent hover:border-line hover:bg-surface hover:shadow-subtle'
	);
	let quoteTone = $derived(tone === 'dark' ? 'text-void-ink' : 'text-ink');
	let metaTone = $derived(tone === 'dark' ? 'text-void-muted' : 'text-ink-soft');
</script>

<!--
	The focus pattern from the original site: hovering one card recedes the others.
	`.focus-group` handles it in CSS, so it degrades cleanly on touch.
-->
<div
	{@attach revealGroup({ y: 18, stagger: 70 })}
	class="focus-group grid grid-cols-1 gap-4 md:grid-cols-3"
>
	{#each testimonials as { quote, name, company } (name)}
		<figure data-reveal class={['flex h-full flex-col rounded-xl border p-6 md:p-7', card]}>
			<blockquote class={['mb-6 text-balance', quoteTone]}>
				<p class="text-base italic leading-relaxed">{quote}</p>
			</blockquote>

			<figcaption class="mt-auto border-l-3 border-violet pl-3">
				<p class={['font-medium', quoteTone]}>{name}</p>
				{#if company}
					<p class={['mt-0.5 text-xs', metaTone]}>{company}</p>
				{/if}
			</figcaption>
		</figure>
	{/each}
</div>
