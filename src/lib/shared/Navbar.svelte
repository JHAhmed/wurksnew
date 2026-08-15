<script>
	import { page } from '$app/state';
	import { nav } from '#lib/content';
	import logo from '#lib/assets/logo.svg';
	import Button from '#lib/components/Button.svelte';
	import List from '~icons/ph/list-bold';
	import X from '~icons/ph/x-bold';

	let scrollY = $state(0);
	let menuOpen = $state(false);

	/** @type {HTMLElement | null} */
	let listEl = $state(null);
	let indicator = $state({ x: 0, w: 0, shown: false });

	let condensed = $derived(scrollY > 24);
	let pathname = $derived(page.url.pathname);

	function isActive(href) {
		return href === '/' ? pathname === '/' : pathname.startsWith(href);
	}

	/** Slide the pill to an element: one moving object instead of five fading ones. */
	function moveTo(el) {
		if (!el || !listEl) return;
		const target = el.getBoundingClientRect();
		const bounds = listEl.getBoundingClientRect();
		indicator = { x: target.left - bounds.left, w: target.width, shown: true };
	}

	/**
	 * Return the pill to the current route's link, or hide it when off-menu.
	 * Deliberately never *reads* `indicator`. The route effect calls this, and a
	 * read here would make the effect depend on state it also writes.
	 */
	function settle() {
		const active = listEl?.querySelector('a[aria-current="page"]');
		if (active) moveTo(active);
		else indicator = { x: 0, w: 0, shown: false };
	}

	// Re-settle when the route changes, because the active link has moved.
	$effect(() => {
		void pathname;
		settle();
	});
</script>

<svelte:window bind:scrollY onresize={settle} />

<header
	class="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-4 md:py-6"
>
	<nav
		aria-label="Primary"
		class={[
			'pointer-events-auto flex w-full max-w-4xl items-center gap-2 rounded-full border p-1.5 transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo md:w-auto',
			condensed
				? 'border-line bg-surface/80 shadow-subtle backdrop-blur-xl'
				: 'border-transparent bg-surface/50 backdrop-blur-md'
		]}
	>
		<a
			href="/"
			aria-label="Wurks Studio, home"
			class="flex shrink-0 items-center justify-center rounded-full bg-violet px-5 py-3 transition-transform duration-200 ease-out-expo active:scale-[0.97]"
		>
			<img src={logo} alt="" class="h-3.5 w-auto invert md:h-4" />
		</a>

		<ul bind:this={listEl} onpointerleave={settle} class="relative hidden items-center md:flex">
			<li
				aria-hidden="true"
				style:transform="translateX({indicator.x}px)"
				style:width="{indicator.w}px"
				class={[
					'pointer-events-none absolute inset-y-0 rounded-full bg-sunken transition-[transform,width,opacity] duration-250 ease-out-expo',
					indicator.shown ? 'opacity-100' : 'opacity-0'
				]}
			></li>

			{#each nav as link (link.href)}
				{@const active = isActive(link.href)}
				<li class="relative">
					<a
						href={link.href}
						aria-current={active ? 'page' : undefined}
						onpointerenter={(e) => moveTo(e.currentTarget)}
						onfocus={(e) => moveTo(e.currentTarget)}
						onblur={settle}
						class={[
							'block rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ease-out-expo',
							active ? 'text-ink' : 'text-ink-muted hover:text-ink'
						]}
					>
						{link.name}
					</a>
				</li>
			{/each}
		</ul>

		<div class="ml-auto flex items-center gap-2 md:ml-1">
			<Button href="/start" size="sm" class="hidden sm:inline-flex">Start a project</Button>

			<button
				type="button"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				class="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-200 ease-out-expo hover:bg-sunken active:scale-[0.97] md:hidden"
			>
				<span class="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
				{#if menuOpen}
					<X class="size-5" />
				{:else}
					<List class="size-5" />
				{/if}
			</button>
		</div>
	</nav>
</header>

<!-- Mobile panel. Rendered outside the nav pill so it can own the full width. -->
<div
	id="mobile-menu"
	inert={!menuOpen}
	class={[
		'fixed inset-x-4 top-24 z-40 origin-top rounded-2xl border border-line bg-surface/95 p-3 shadow-float backdrop-blur-xl transition-[opacity,transform] duration-250 ease-out-expo md:hidden',
		menuOpen
			? 'translate-y-0 scale-100 opacity-100'
			: 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0'
	]}
>
	<ul class="flex flex-col">
		{#each nav as link (link.href)}
			<li>
				<a
					href={link.href}
					onclick={() => (menuOpen = false)}
					aria-current={isActive(link.href) ? 'page' : undefined}
					class={[
						'block rounded-xl px-4 py-3.5 text-lg font-medium transition-colors duration-200 ease-out-expo',
						isActive(link.href) ? 'bg-sunken text-ink' : 'text-ink-muted'
					]}
				>
					{link.name}
				</a>
			</li>
		{/each}
	</ul>

	<div class="mt-2 border-t border-line pt-3">
		<Button href="/start" size="md" class="w-full" onclick={() => (menuOpen = false)}>
			Start a project
		</Button>
	</div>
</div>
