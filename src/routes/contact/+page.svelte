<script>
	import { Button, Seo, Sticker } from '#lib/components';
	import { reveal, revealGroup } from '#lib/motion';
	import { contact, site } from '#lib/content';
	import ArrowUpRight from '~icons/ph/arrow-up-right-bold';
	import WhatsappLogo from '~icons/simple-icons/whatsapp';
	import EnvelopeSimple from '~icons/ph/envelope-simple-bold';
	import Phone from '~icons/ph/phone-bold';

	const channels = [
		{
			id: 'whatsapp',
			label: 'WhatsApp',
			value: contact.phoneDisplay,
			note: 'Fastest. Good for quick questions.',
			href: contact.whatsapp,
			external: true,
			icon: WhatsappLogo,
			tone: 'bg-whatsapp text-white border-ink'
		},
		{
			id: 'email',
			label: 'Email',
			value: contact.email,
			note: 'Best for detail, files and briefs.',
			href: `mailto:${contact.email}`,
			external: false,
			icon: EnvelopeSimple,
			tone: 'bg-violet text-white border-ink'
		},
		{
			id: 'phone',
			label: 'Phone',
			value: contact.phoneDisplay,
			note: 'Mon–Sat, 9am to 6pm IST.',
			href: `tel:${contact.phone}`,
			external: false,
			icon: Phone,
			tone: 'bg-surface text-ink border-ink'
		}
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		name: `Contact ${site.name}`,
		url: `${site.url}/contact`,
		mainEntity: {
			'@type': 'Organization',
			name: site.name,
			url: site.url,
			email: contact.email,
			telephone: contact.phone
		}
	};
</script>

<Seo
	title="Contact"
	description="Talk to Wurks Studio on WhatsApp, email or phone. A web design and development studio in Chennai. Replies within one working day."
	{jsonLd}
/>

<section class="shell pb-14 md:pb-20">
	<p class="label">Contact</p>
	<h1 data-reveal {@attach reveal({ y: 18 })} class="mt-7 max-w-3xl text-5xl font-medium">
		Talk to us.
	</h1>
	<p
		data-reveal
		{@attach reveal({ y: 14, delay: 80 })}
		class="mt-6 max-w-2xl text-lg text-ink-muted"
	>
		No gatekeeping. No contact form you'll never hear back from. Pick whichever suits you.
		{contact.responseTime}.
	</p>
</section>

<section class="shell pb-16 md:pb-24">
	<div {@attach revealGroup({ y: 20, stagger: 70 })} class="grid gap-4 md:grid-cols-3">
		{#each channels as channel (channel.id)}
			{@const Icon = channel.icon}
			<a
				data-reveal
				href={channel.href}
				target={channel.external ? '_blank' : undefined}
				rel={channel.external ? 'noopener noreferrer' : undefined}
				class="group flex min-h-64 flex-col justify-between rounded-xl border-2 p-7 active:scale-[0.99] md:p-8 {channel.tone}"
			>
				<div class="flex items-start justify-between gap-4">
					<Icon class="size-7" />
					<ArrowUpRight
						class="size-5 opacity-40 transition-[transform,opacity] duration-200 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
					/>
				</div>

				<div>
					<p class="text-micro font-medium tracking-[0.16em] uppercase opacity-70">
						{channel.label}
					</p>
					<p class="mt-2 text-2xl font-medium wrap-break-word">{channel.value}</p>
					<p class="mt-3 text-sm opacity-70">{channel.note}</p>
				</div>
			</a>
		{/each}
	</div>
</section>

<section class="band border-y border-line bg-sunken">
	<div class="shell grid gap-10 md:grid-cols-2 md:gap-16">
		<div>
			<Sticker tone="paper" rotate={-2}>Got a brief already?</Sticker>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-7 text-4xl font-medium">
				Use the enquiry form instead.
			</h2>
			<p class="mt-6 max-w-lg text-lg text-ink-muted">
				Four short questions about scope, budget and timeline. It means our first reply can be
				genuinely useful rather than a request for more information.
			</p>
			<div class="mt-8">
				<Button href="/start" size="lg" badge>Start a project</Button>
			</div>
		</div>

		<div class="flex flex-col gap-8">
			<div>
				<p class="label">Studio</p>
				<address class="mt-4 text-lg text-ink-muted not-italic">
					{site.streetAddress}<br />
					{site.locality}
					{site.postalCode}<br />
					Tamil Nadu, India
				</address>
			</div>

			<div>
				<p class="label">Hours</p>
				<p class="mt-4 text-lg text-ink-muted">Monday to Saturday, 9am – 6pm IST</p>
			</div>

			<div>
				<p class="label">Elsewhere</p>
				<a
					href={contact.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					class="mt-4 inline-flex items-center gap-2 text-lg font-medium underline underline-offset-4 transition-colors duration-200 ease-out-expo hover:text-violet"
				>
					LinkedIn
					<ArrowUpRight class="size-4" />
				</a>
			</div>
		</div>
	</div>
</section>
