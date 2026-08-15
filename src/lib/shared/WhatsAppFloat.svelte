<script>
	import { page } from '$app/state';
	import { contact } from '#lib/content';
	import WhatsappLogo from '~icons/simple-icons/whatsapp';

	let scrollY = $state(0);

	// Held back until the visitor has actually engaged with the page. Showing it
	// immediately reads as a popup. Showing it after reading reads as an offer.
	// Suppressed on the enquiry page, which already puts WhatsApp in the rail.
	let shown = $derived(scrollY > 700 && page.url.pathname !== '/start');
</script>

<svelte:window bind:scrollY />

<!--
	A bordered circle carrying the brand glyph, rather than a solid green pill.
	The mark stays recognisably WhatsApp while the container stays recognisably
	ours: same black outline and paper fill as every other control on the site.
-->
<a
	href={contact.whatsapp}
	target="_blank"
	rel="noopener noreferrer"
	aria-label="Chat with us on WhatsApp"
	aria-hidden={!shown}
	tabindex={shown ? undefined : -1}
	class={[
		'fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full border-2 border-ink bg-surface text-whatsapp shadow-float',
		'transition-[opacity,transform,background-color,color] duration-300 ease-out-expo hover:bg-whatsapp hover:text-white active:scale-[0.95] md:right-6 md:bottom-6',
		shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
	]}
>
	<WhatsappLogo class="size-7" />
</a>
