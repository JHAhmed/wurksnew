<script>
	import { page } from '$app/state';
	import { slide, fade } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import { nav } from '#lib/content';
	import logo from '#lib/assets/logo.svg';
	import Button from '#lib/components/Button.svelte';
	import CaretDown from '~icons/ph/caret-down-bold';
	import List from '~icons/ph/list-bold';
	import X from '~icons/ph/x-bold';

	let scrollY = $state(0);
	let menuOpen = $state(false);

	/**
	 * Which desktop dropdown is open, by its parent's href. Only Studio has one
	 * today, but keying by href keeps a second from needing new state.
	 */
	let dropdown = $state(/** @type {string | null} */ (null));
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let closeTimer;

	function openDropdown(href) {
		clearTimeout(closeTimer);
		dropdown = href;
	}

	/**
	 * A short grace period on pointer exit, so a slightly diagonal move from the
	 * link down into the panel doesn't snap it shut on the way.
	 */
	function closeDropdownSoon() {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => (dropdown = null), 140);
	}

	function closeDropdown() {
		clearTimeout(closeTimer);
		dropdown = null;
	}

	/** Close only once focus has left the item and its panel entirely. */
	function onFocusOut(event) {
		if (!event.currentTarget.contains(event.relatedTarget)) closeDropdown();
	}

	/**
	 * Escape closes and returns focus to the parent link. Focus moves first:
	 * focusing the link fires `focusin`, which would reopen a panel closed before
	 * it. ArrowDown reopens it again from the link, since focus alone won't once
	 * it is already sitting there.
	 */
	function onDropdownKeydown(event, href) {
		const parent = event.currentTarget.querySelector('a');
		if (event.key === 'Escape' && dropdown) {
			parent?.focus();
			closeDropdown();
		} else if (event.key === 'ArrowDown' && event.target === parent) {
			event.preventDefault();
			openDropdown(href);
		}
	}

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

	// Re-settle when the route changes, because the active link has moved. The
	// hash counts too: picking a product from the dropdown while already on
	// /studio only changes the hash, and the panel should still close.
	$effect(() => {
		void pathname;
		void page.url.hash;
		settle();
		closeDropdown();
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
				{@const open = dropdown === link.href}
				<!--
					Items with children open on hover and on keyboard focus. The parent
					stays an ordinary link to its page, so a tap on a touch screen (no
					hover) just navigates, and everything in the panel is also on that page.
				-->
				<!--
					The listeners only catch events bubbling up from the link and the panel
					links inside, both of which are real, focusable anchors.
				-->
				<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
				<li
					class="relative"
					onpointerenter={link.children ? () => openDropdown(link.href) : undefined}
					onpointerleave={link.children ? closeDropdownSoon : undefined}
					onfocusin={link.children ? () => openDropdown(link.href) : undefined}
					onfocusout={link.children ? onFocusOut : undefined}
					onkeydown={link.children ? (e) => onDropdownKeydown(e, link.href) : undefined}>
					<a
						href={link.href}
						aria-current={active ? 'page' : undefined}
						aria-controls={link.children ? `nav-panel-${link.name}` : undefined}
						aria-expanded={link.children ? open : undefined}
						onpointerenter={(e) => moveTo(e.currentTarget)}
						onfocus={(e) => moveTo(e.currentTarget)}
						onblur={settle}
						class={[
							'flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ease-out-expo',
							active || open ? 'text-ink' : 'text-ink-muted hover:text-ink'
						]}>
						{link.name}
						{#if link.children}
							<CaretDown
								aria-hidden="true"
								class={[
									'size-3 transition-transform duration-250 ease-out-expo',
									open && 'rotate-180'
								]} />
						{/if}
					</a>

					{#if link.children}
						<!--
							The top padding, not a margin, makes the gap: it keeps the pointer
							inside the <li> while it crosses from the link to the panel. Kept in
							the DOM and hidden with `invisible`, which also takes the links out
							of the tab order until focus on the parent opens it.

							The panel is opaque on purpose. The nav pill's backdrop-filter makes
							it a backdrop root, so a blur on anything inside it can't see the
							page behind, and a translucent panel let headings show through.
						-->
						<div
							id="nav-panel-{link.name}"
							class={[
								'absolute top-full left-1/2 w-72 -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] duration-200 ease-out-expo',
								open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
							]}>
							<ul class="rounded-2xl border border-line bg-surface p-1.5 shadow-float">
								{#each link.children as child (child.href)}
									<li>
										<a
											href={child.href}
											onclick={closeDropdown}
											class="group/item block rounded-xl px-4 py-3 transition-colors duration-200 ease-out-expo hover:bg-sunken focus-visible:bg-sunken">
											<span class="block text-sm font-medium text-ink">{child.name}</span>
											<span
												class="mt-0.5 block text-sm text-ink-soft transition-colors duration-200 ease-out-expo group-hover/item:text-ink-muted">
												{child.note}
											</span>
										</a>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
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

						<!-- The parent row already links to the page, so only the deeper links nest. -->
						{#if link.children}
							<ul class="mb-1 ml-4 flex flex-col border-l border-line pl-2">
								{#each link.children.filter((c) => c.href !== link.href) as child (child.href)}
									<li>
										<a
											href={child.href}
											onclick={() => (menuOpen = false)}
											class="block rounded-xl px-4 py-2.5 transition-colors duration-200 ease-out-expo active:bg-sunken">
											<span class="block font-medium text-ink">{child.name}</span>
											<span class="block text-sm text-ink-soft">{child.note}</span>
										</a>
									</li>
								{/each}
							</ul>
						{/if}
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
