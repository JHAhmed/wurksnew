<script>
	import { reveal } from '#lib/motion';

	let {
		label = '',
		title = '',
		lead = '',
		align = 'left',
		tone = 'light',
		class: klass = '',
		children
	} = $props();

	let alignment = $derived(align === 'center' ? 'items-center text-center' : 'items-start');
	let labelTone = $derived(tone === 'dark' ? 'text-void-muted' : 'text-ink-soft');
	let leadTone = $derived(tone === 'dark' ? 'text-void-muted' : 'text-ink-muted');
</script>

<div class={['flex flex-col gap-5', alignment, klass]}>
	{#if label}
		<p data-reveal {@attach reveal({ y: 8, blur: 4, duration: 520 })} class={['label', labelTone]}>
			{label}
		</p>
	{/if}

	{#if title}
		<h2 data-reveal {@attach reveal({ y: 16, delay: 60 })} class="max-w-4xl text-4xl font-medium">
			{title}
		</h2>
	{/if}

	{#if lead}
		<p data-reveal {@attach reveal({ y: 14, delay: 120 })} class={['max-w-2xl text-lg', leadTone]}>
			{lead}
		</p>
	{/if}

	{@render children?.()}
</div>
