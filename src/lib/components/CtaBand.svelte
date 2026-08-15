<script>
	import Button from './Button.svelte';
	import Sticker from './Sticker.svelte';
	import { reveal } from '#lib/motion';
	import { contact } from '#lib/content';

	let {
		title = "Let's build something worth showing.",
		lead = 'Tell us about the project. You’ll get a straight answer on scope, cost and timeline. Usually within a working day.',
		primary = { href: '/start', label: 'Start a project' },
		secondary = { href: '/work', label: 'See the work' }
	} = $props();
</script>

<section class="bg-void text-void-ink">
	<div class="shell band">
		<div class="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<Sticker tone="lime" rotate={-2}>{contact.responseTime}</Sticker>

				<h2 data-reveal {@attach reveal({ y: 20 })} class="mt-7 text-5xl font-medium text-balance">
					{title}
				</h2>

				<p data-reveal {@attach reveal({ y: 16, delay: 80 })} class="mt-6 text-lg text-void-muted">
					{lead}
				</p>
			</div>

			<div class="flex shrink-0 flex-wrap items-center gap-3">
				<Button href={primary.href} variant="void" size="lg" badge>{primary.label}</Button>
				<Button
					href={secondary.href}
					variant="ghost"
					size="lg"
					class="text-void-ink hover:border-void-line"
				>
					{secondary.label}
				</Button>
			</div>
		</div>
	</div>
</section>
