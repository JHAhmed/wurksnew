<script>
	import ArrowUpRight from '~icons/ph/arrow-up-right-bold';

	let {
		href = undefined,
		type = 'button',
		variant = 'primary',
		size = 'md',
		badge = false,
		arrow = false,
		external = false,
		class: klass = '',
		children,
		...rest
	} = $props();

	const base =
		'group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium ' +
		'transition-[transform,background-color,color,border-color] duration-200 ease-out-expo ' +
		'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50';

	const variants = {
		primary: 'border-2 border-ink bg-ink text-paper hover:border-violet hover:bg-violet',
		outline:
			'border-2 border-ink bg-white text-ink hover:border-violet hover:bg-violet hover:text-white',
		lime: 'border-2 border-ink bg-lime text-ink hover:bg-ink hover:text-lime',
		void: 'border-2 border-void-ink bg-void-ink text-void hover:border-lime hover:bg-lime hover:text-ink',
		ghost: 'border-2 border-transparent text-ink hover:border-line-strong'
	};

	const sizes = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-5 py-2.5 text-sm md:px-6 md:py-3 md:text-base',
		lg: 'px-6 py-3 text-base md:px-8 md:py-4 md:text-lg'
	};

	let classes = $derived([base, variants[variant], sizes[size], klass]);
	let externalAttrs = $derived(external ? { target: '_blank', rel: 'noopener noreferrer' } : {});
</script>

{#snippet inner()}
	{@render children?.()}
	{#if arrow}
		<ArrowUpRight
			class="size-[1em] transition-transform duration-200 ease-out-expo group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
		/>
	{/if}
	{#if badge}
		<span
			aria-hidden="true"
			class="badge pointer-events-none absolute -top-2.5 -right-2.5 flex size-7 items-center justify-center rounded-full border-2 border-ink bg-lime text-ink md:size-9"
		>
			<ArrowUpRight class="size-3.5 md:size-4" />
		</span>
	{/if}
{/snippet}

{#if href}
	<a {href} class={classes} {...externalAttrs} {...rest}>{@render inner()}</a>
{:else}
	<button {type} class={classes} {...rest}>{@render inner()}</button>
{/if}

<style>
	/*
	 * The badge needs asymmetric timing, which a single Tailwind transition can't
	 * express: it bounces in over 380ms but leaves flatly in 160ms. Opacity is
	 * deliberately kept off the bouncy curve. Overshooting opacity clamps at 1
	 * and reads as a flicker rather than a bounce.
	 */
	.badge {
		transform: translate(3px, 3px) scale(0.5);
		opacity: 0;
		transition:
			transform 160ms cubic-bezier(0.4, 0, 1, 1),
			opacity 130ms ease-out;
	}

	@media (hover: hover) and (pointer: fine) {
		:global(.group:hover) .badge,
		:global(.group:focus-visible) .badge {
			transform: translate(0, 0) scale(1);
			opacity: 1;
			transition:
				transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1),
				opacity 120ms ease-out;
		}
	}
</style>
