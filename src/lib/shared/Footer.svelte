<script>
	import { site, contact, footerNav } from '#lib/content';
	import { reveal } from '#lib/motion';
	import ArrowUpRight from '~icons/ph/arrow-up-right-bold';
	import WhatsappLogo from '~icons/simple-icons/whatsapp';

	const year = new Date().getFullYear();
</script>

<!--
	Sits directly beneath the dark CTA band on most pages. A slightly lifted
	ground plus a hairline keeps the two from reading as one undivided black
	slab held apart only by whitespace.
-->
<footer class="border-t border-void-line bg-void-soft text-void-ink">
	<div class="shell band-sm md:pt-20 md:pb-16">
		<div class="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-0">
			<div class="max-w-xl lg:pr-16">
				<p class="label text-void-muted">Get in touch</p>

				<p data-reveal {@attach reveal({ y: 18 })} class="mt-6 text-4xl font-medium text-balance">
					Tell us what you're building. We'll tell you honestly whether we're the studio for it.
				</p>

				<div class="mt-9 flex flex-col gap-3">
					<a
						href="mailto:{contact.email}"
						class="group inline-flex w-fit items-center gap-2 text-xl font-medium transition-colors duration-200 ease-out-expo hover:text-lime md:text-2xl"
					>
						{contact.email}
						<ArrowUpRight
							class="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
						/>
					</a>

					<a
						href="tel:{contact.phone}"
						class="inline-flex w-fit text-lg text-void-muted transition-colors duration-200 ease-out-expo hover:text-void-ink"
					>
						{contact.phoneDisplay}
					</a>

					<a
						href={contact.whatsapp}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-3 inline-flex w-fit items-center gap-2.5 rounded-full border-2 border-whatsapp bg-whatsapp px-5 py-2.5 text-sm font-medium text-white transition-[background-color,color,transform] duration-200 ease-out-expo hover:bg-transparent hover:text-whatsapp active:scale-[0.97]"
					>
						<WhatsappLogo class="size-4" />
						Message on WhatsApp
					</a>
				</div>

				<p class="mt-6 text-sm text-void-muted">{contact.responseTime}.</p>
			</div>

			<nav
				aria-label="Footer"
				class="grid grid-cols-2 gap-10 border-t border-void-line pt-10 sm:grid-cols-3 lg:gap-14 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16"
			>
				{#each footerNav as column (column.title)}
					<div>
						<p class="label text-void-muted">{column.title}</p>
						<ul class="mt-5 flex flex-col gap-3">
							{#each column.links as link (link.href)}
								<li>
									<a
										href={link.href}
										class="text-void-ink/85 transition-colors duration-200 ease-out-expo hover:text-lime"
									>
										{link.name}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</nav>
		</div>

		<div
			class="mt-12 flex flex-col gap-5 border-t border-void-line pt-8 text-sm text-void-muted md:flex-row md:items-center md:justify-between"
		>
			<p>
				© {year}
				{site.name}. Design & development studio in {site.locality}, India.
			</p>

			<div class="flex items-center gap-6">
				<a
					href={contact.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors duration-200 ease-out-expo hover:text-void-ink"
				>
					LinkedIn
				</a>
				<a
					href="/legal/terms-and-conditions"
					class="transition-colors duration-200 ease-out-expo hover:text-void-ink"
				>
					Terms
				</a>
			</div>
		</div>
	</div>
</footer>
