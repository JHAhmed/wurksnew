<script>
	import { page } from '$app/state';
	import { site } from '#lib/content';

	let {
		title,
		description = site.description,
		image = site.ogImage,
		type = 'website',
		noindex = false,
		jsonLd = null
	} = $props();

	let fullTitle = $derived(title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`);
	let canonical = $derived(new URL(page.url.pathname, site.url).href);
	let imageUrl = $derived(new URL(image, site.url).href);

	// Structured data has to be injected as raw markup, because Svelte cannot nest a real
	// script element inside a component. Both tags are assembled from fragments so
	// neither appears literally here, which would otherwise close this very block.
	// The payload is authored in this repo and never contains user input.
	const LD_OPEN = '<' + 'script type="application/ld+json">';
	const LD_CLOSE = '<' + '/script>';

	let jsonLdTag = $derived(jsonLd ? LD_OPEN + JSON.stringify(jsonLd) + LD_CLOSE : '');
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<meta name="robots" content="index, follow" />
	{/if}

	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={fullTitle} />
	<meta property="og:url" content={canonical} />
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_IN" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	{#if jsonLdTag}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- structured data authored in-repo, never user input -->
		{@html jsonLdTag}
	{/if}
</svelte:head>
