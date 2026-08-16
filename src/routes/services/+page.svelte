<script>
	import { Accordion, Band, CtaBand, PageHeader, ServiceIndex, Seo } from '#lib/components';
	import { reveal } from '#lib/motion';
	import { faqs, services } from '#lib/content';
</script>

<Seo
	title="Services"
	description="Web design, web development, web apps and portals, and ongoing care. What Wurks Studio does, what's included, what it costs and how long it takes." />

<PageHeader
	label="Services"
	title="Four things we do, done properly."
	lead="No endless service menu. These are the four engagements we're genuinely good at. What's included, what it costs and how long it takes is stated up front on each one." />

<Band tone="paper" size="flush">
	<div class="pt-4 pb-20 md:pb-28">
		<ServiceIndex {services} />
	</div>
</Band>

<Band tone="sunken">
	<div class="grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
		<div>
			<p class="label">Common questions</p>
			<h2 data-reveal {@attach reveal({ y: 16 })} class="mt-6 text-3xl font-medium">
				The things people ask before getting in touch.
			</h2>
		</div>

		<div><Accordion items={faqs} idPrefix="services-faq" /></div>
	</div>
</Band>

<CtaBand />
