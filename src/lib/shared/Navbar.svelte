<script>
	import { page } from '$app/state';
	import { slide, fade } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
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
	class="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-4 md:py-6">
	<nav
		aria-label="Primary"
		class={[
			'pointer-events-auto flex w-full max-w-4xl items-center gap-2 rounded-full border p-1.5 transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo md:w-auto',
			condensed
				? 'border-line bg-surface/80 shadow-subtle backdrop-blur-xl'
				: 'border-transparent bg-surface/50 backdrop-blur-md'
		]}>
		<!--
			Sized to match the Start-a-project pill exactly. That button is a 2px
			border plus py-2 around a text-sm line box (44px total), so this one
			carries the same border and the padding that lands on the same height.
		-->
		<a
			href="/"
			aria-label="Wurks Studio, home"
			class="flex h-11 shrink-0 items-center justify-center rounded-full border-2 border-violet bg-violet px-5 transition-transform duration-200 ease-out-expo active:scale-[0.97]">
			<img src={logo} alt="" class="h-4 w-auto invert" />
		</a>

		<ul bind:this={listEl} onpointerleave={settle} class="relative hidden items-center md:flex">
			<li
				aria-hidden="true"
				style:transform="translateX({indicator.x}px)"
				style:width="{indicator.w}px"
				class={[
					'pointer-events-none absolute inset-y-0 rounded-full bg-sunken transition-[transform,width,opacity] duration-250 ease-out-expo',
					indicator.shown ? 'opacity-100' : 'opacity-0'
				]}>
			</li>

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
						]}>
						{link.name}
					</a>
				</li>
			{/each}
		</ul>

		<div class="ml-auto flex items-center gap-2 md:ml-1">
			<!--
				Wrapped rather than given `hidden sm:inline-flex` directly: the Button's
				base class already sets inline-flex, and Tailwind orders display
				utilities canonically, so `hidden` lost and the CTA showed at every
				width. Hiding the wrapper sidesteps the collision entirely.
			-->
			<span class="hidden sm:block">
				<Button href="/start" size="sm">Start a project</Button>
			</span>

			<button
				type="button"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				class="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-200 ease-out-expo hover:bg-sunken active:scale-[0.97] md:hidden">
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

<!--
	Mobile panel. Rendered outside the nav pill so it can own the full width, and
	genuinely removed from the DOM when closed rather than parked at opacity 0.
	`slide` animates the height, so the panel unrolls from under the bar instead
	of appearing over it, with a short fade to soften the edges.
-->
{#if menuOpen}
	<div
		id="mobile-menu"
		transition:slide={{ duration: 260, easing: expoOut }}
		class="fixed inset-x-4 top-24 z-40 overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-float backdrop-blur-xl md:hidden">
		<div in:fade={{ duration: 180, delay: 60 }} out:fade={{ duration: 100 }} class="p-3">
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
							]}>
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
	</div>
{/if}
