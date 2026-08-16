<script>
	/**
	 * Section wrapper that owns the ground colour and the vertical rhythm.
	 *
	 * Every page used to spell out `class="band border-y border-line bg-sunken"` by
	 * hand, which is most of why paper → sunken → paper became the only rhythm
	 * anyone reached for. Naming the ground instead makes a different one a
	 * one-word change, and makes a full-bleed colour section exactly as cheap as a
	 * neutral one.
	 */
	let {
		tone = 'paper',
		size = 'md',
		/**
		 * `true` draws a rule top and bottom, `'top'` / `'bottom'` just the one,
		 * `false` none. Defaults to a rule on every ground except paper, which is
		 * the body colour and so needs nothing to separate it from its neighbours.
		 */
		border = undefined,
		/** Set false when the content has to bleed past the shell, e.g. a marquee. */
		shell = true,
		class: klass = '',
		children,
		...rest
	} = $props();

	// Lime and blush are fill colours: they carry ink, not white. Only the two
	// dark grounds take light type.
	const grounds = {
		paper: 'bg-paper text-ink',
		sunken: 'bg-sunken text-ink',
		void: 'bg-void text-void-ink',
		violet: 'bg-violet text-white',
		lime: 'bg-lime text-ink',
		blush: 'bg-blush text-ink'
	};

	// Each ground gets an edge from its own family, so the rule reads as part of
	// the block rather than a neutral line laid over the top of it.
	const rules = {
		paper: 'border-line',
		sunken: 'border-line',
		void: 'border-void-line',
		violet: 'border-violet-deep',
		lime: 'border-ink',
		blush: 'border-ink'
	};

	const sizes = { md: 'band', sm: 'band-sm', flush: '' };

	let edge = $derived(border ?? tone !== 'paper');

	let edgeClass = $derived(
		edge === 'top'
			? `border-t ${rules[tone]}`
			: edge === 'bottom'
				? `border-b ${rules[tone]}`
				: edge
					? `border-y ${rules[tone]}`
					: ''
	);
</script>

<section class={[grounds[tone], edgeClass, !shell && sizes[size], klass]} {...rest}>
	{#if shell}
		<div class={['shell', sizes[size]]}>{@render children?.()}</div>
	{:else}
		{@render children?.()}
	{/if}
</section>
