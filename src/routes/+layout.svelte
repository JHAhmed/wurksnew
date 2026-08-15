<script>
	import '../app.css';
	import { onNavigate } from '$app/navigation';
	import { Navbar, Footer, WhatsAppFloat } from '#lib/shared';
	import { initSmoothScroll, prefersReducedMotion } from '#lib/motion';

	let { children } = $props();

	// Returns its own teardown, which the effect uses as cleanup.
	$effect(() => initSmoothScroll());

	// Cross-document-style transitions between routes, where the browser supports
	// it. Purely additive: unsupported browsers just navigate as normal.
	onNavigate((navigation) => {
		if (!document.startViewTransition || prefersReducedMotion()) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<a
	href="#main"
	class="sr-only rounded-full border-2 border-ink bg-lime px-5 py-3 font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
>
	Skip to content
</a>

<div class="grain relative flex min-h-screen flex-col">
	<Navbar />

	<!-- Clears the floating nav pill, which is fixed and would otherwise overlap. -->
	<main id="main" class="relative z-[2] flex-1 pt-28 md:pt-36">
		{@render children()}
	</main>

	<div class="relative z-[2]">
		<Footer />
	</div>
</div>

<WhatsAppFloat />
