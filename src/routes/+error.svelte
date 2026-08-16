<script>
	import { page } from '$app/state';
	import { Button } from '#lib/components';

	let is404 = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} · Wurks Studio</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="shell flex min-h-[60vh] flex-col justify-center py-20">
	<p class="label">Error {page.status}</p>

	<h1 class="mt-7 max-w-3xl text-3xl font-medium md:text-5xl">
		{#if is404}
			This page doesn't exist.
		{:else}
			Something broke on our end.
		{/if}
	</h1>

	<p class="mt-7 max-w-xl text-lg text-ink-muted">
		{#if is404}
			The link may be old, or we may have moved something. The work and services pages are the best
			place to pick things back up.
		{:else}
			{page.error?.message ?? 'An unexpected error occurred.'} Try again in a moment, or just email us
			and we'll sort it out.
		{/if}
	</p>

	<div class="mt-10 flex flex-wrap gap-3">
		<Button href="/" size="lg" badge>Back to home</Button>
		<Button href="/work" variant="outline" size="lg" arrow>See the work</Button>
	</div>
</section>
