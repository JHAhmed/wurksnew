<script>
	/**
	 * The rotated sticker badge from the original site. The small playful mark
	 * that keeps the minimalism from tipping into sterility. Used sparingly:
	 * roughly one per screenful, never two competing for the same attention.
	 */
	let { tone = 'lime', rotate = -3, class: klass = '', children } = $props();

	/*
	 * Blush carries ink, not white. It is a fill colour — white on it measures
	 * 3.14:1, under the 4.5:1 this design holds itself to for label-sized text —
	 * so it behaves like lime here rather than like violet. This variant had never
	 * been used before, which is why the pairing went unnoticed.
	 */
	const tones = {
		lime: 'bg-lime text-ink border-ink',
		violet: 'bg-violet text-white border-ink',
		paper: 'bg-surface text-ink border-ink',
		blush: 'bg-blush text-ink border-ink'
	};
</script>

<span
	style:--sticker-rotate="{rotate}deg"
	class={[
		'inline-flex w-fit items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium whitespace-nowrap',
		'rotate-(--sticker-rotate) transition-transform duration-200 ease-spring hover:rotate-0',
		tones[tone],
		klass
	]}>
	{@render children?.()}
</span>
