<script module>
	import Svelte from '~icons/simple-icons/svelte';
	import Tailwind from '~icons/simple-icons/tailwindcss';
	import Appwrite from '~icons/simple-icons/appwrite';
	import Capacitor from '~icons/simple-icons/capacitor';
	import Contentful from '~icons/simple-icons/contentful';
	import Vercel from '~icons/simple-icons/vercel';
	import Greensock from '~icons/simple-icons/greensock';
	import Supabase from '~icons/simple-icons/supabase';
	import Python from '~icons/simple-icons/python';
	import OpenAI from '~icons/simple-icons/openai';
	import Cloudflare from '~icons/simple-icons/cloudflare';
	import Stack from '~icons/ph/stack-bold';

	// unplugin-icons resolves at build time, so icons referenced by data need an
	// explicit registry rather than a dynamic import path.
	const registry = {
		svelte: Svelte,
		tailwindcss: Tailwind,
		appwrite: Appwrite,
		capacitor: Capacitor,
		contentful: Contentful,
		vercel: Vercel,
		gsap: Greensock,
		supabase: Supabase,
		python: Python,
		openai: OpenAI,
		cloudflare: Cloudflare
	};
</script>

<script>
	let { id, class: klass = 'size-4' } = $props();
	let Component = $derived(registry[id] ?? Stack);
</script>

<Component class={klass} />
