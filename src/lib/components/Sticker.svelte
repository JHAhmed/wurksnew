<script>
	/**
	 * The rotated sticker badge from the original site. The small playful mark
	 * that keeps the minimalism from tipping into sterility. Used sparingly:
	 * roughly one per screenful, never two competing for the same attention.
	 */
	let { tone = 'lime', rotate = -3, class: klass = '', children } = $props();

	const tones = {
		lime: 'bg-lime text-ink border-ink',
		violet: 'bg-violet text-white border-ink',
		paper: 'bg-surface text-ink border-ink',
		blush: 'bg-blush text-white border-ink'
	};
</script>

<span
	style:--sticker-rotate="{rotate}deg"
	class={[
		'inline-flex w-fit items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium whitespace-nowrap',
		'rotate-[var(--sticker-rotate)] transition-transform duration-200 ease-spring hover:rotate-0',
		tones[tone],
		klass
	]}
>
	{@render children?.()}
</span>
