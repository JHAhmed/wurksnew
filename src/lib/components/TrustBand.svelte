<script>
	import Band from './Band.svelte';
	import ClientMark from './ClientMark.svelte';
	import Marquee from './Marquee.svelte';
	import Sticker from './Sticker.svelte';
	import { reveal } from '#lib/motion';
	import { clients, site } from '#lib/content';

	/**
	 * The client roster, as a full-bleed anchor rather than a strip.
	 *
	 * It used to be an eight-pixel-padded band carrying a single row, which gave
	 * the strongest evidence on the page the least weight of anything on it.
	 */
	let {
		label = 'Trusted by',
		title = 'Businesses that handed us the first thing their customers see.',
		badge = `Building since ${site.founded}`
	} = $props();

	/*
	 * Parked with the second lane below, which is currently commented out. If it
	 * comes back, restore these two lines with it: a lane has to carry the whole
	 * roster rather than half of it, because a marquee lane narrower than the
	 * viewport opens a visible gap at the right edge on every loop — and the
	 * second lane is rotated so the two rows don't read as mirrored copies.
	 *
	 * const offset = Math.floor(clients.length / 2);
	 * const rotated = [...clients.slice(offset), ...clients.slice(0, offset)];
	 */
</script>

<Band tone="violet" size="flush" shell={false} class="overflow-hidden">
	<div class="shell pt-14 pb-11 md:pt-20 md:pb-16">
		<div class="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-16">
			<div class="max-w-2xl">
				<p class="label text-white/85">{label}</p>
				<p
					data-reveal
					{@attach reveal({ y: 18 })}
					class="mt-6 font-medium text-balance md:text-2xl">
					{title}
				</p>
			</div>

			<div data-reveal {@attach reveal({ y: 14, delay: 120 })} class="shrink-0">
				<Sticker tone="lime" rotate={-2}>{badge}</Sticker>
			</div>
		</div>
	</div>

	<!-- The roster, surging with the reader's scroll velocity. -->
	<div class="flex flex-col gap-7 pb-14 md:gap-9 md:pb-20">
		<Marquee items={clients} tone="violet" speed={54}>
			{#snippet entry(client)}
				<ClientMark {client} tone="violet" />
			{/snippet}
		</Marquee>

		<!-- <Marquee items={rotated} tone="violet" speed={64} direction="right">
			{#snippet entry(client)}
				<ClientMark {client} tone="violet" />
			{/snippet}
		</Marquee> -->
	</div>
</Band>
