<script>
	import { enhance } from '$app/forms';
	import { Button, Select, Seo, Sticker } from '#lib/components';
	import { contact } from '#lib/content';
	import ArrowRight from '~icons/ph/arrow-right-bold';
	import Check from '~icons/ph/check-bold';
	import WhatsappLogo from '~icons/simple-icons/whatsapp';

	let { form } = $props();

	// Which step is showing is expressed through data attributes and resolved in
	// CSS, so the no-JavaScript rendering (all steps, one submit button) needs no
	// mount flag and never flashes on hydration.
	let step = $state(0);
	let submitting = $state(false);

	const steps = [
		{ title: 'What do you need?', hint: 'Pick the closest match. We can refine it later.' },
		{
			title: 'Scope and budget',
			hint: 'A rough range is genuinely fine. It just helps us answer well.'
		},
		{ title: 'About the project', hint: 'The more context, the more useful our reply.' },
		{ title: 'How do we reach you?', hint: 'We reply within one working day.' }
	];

	const projectTypes = [
		{ value: 'New website', hint: 'You don’t have one yet, or you’re starting over.' },
		{ value: 'Redesign', hint: 'You have a site and it’s letting you down.' },
		{ value: 'Web app or portal', hint: 'Dashboards, bookings, admin panels, products.' },
		{ value: 'Something else', hint: 'Care plan, SEO, a piece of a bigger project.' }
	];

	const budgets = [
		'Under ₹25,000',
		'₹25,000 – ₹75,000',
		'₹75,000 – ₹2,00,000',
		'₹2,00,000+',
		'Not sure yet'
	];

	const timelines = [
		{ value: 'As soon as possible', label: 'As soon as possible' },
		{ value: 'In the next month or two', label: 'In the next month or two' },
		{ value: 'Three months or more', label: 'Three months or more' },
		{ value: 'Just exploring', label: 'Just exploring' }
	];

	let timeline = $state('');

	let last = $derived(steps.length - 1);
	let progress = $derived(((step + 1) / steps.length) * 100);

	/** Fields that must be filled before the given step can be left. */
	const gates = { 0: ['projectType'], 2: ['details'], 3: ['name', 'email'] };

	/** @type {HTMLFormElement} */
	let formEl = $state(null);
	let stepError = $state('');

	function advance() {
		const required = gates[step] ?? [];
		for (const name of required) {
			const field = formEl?.elements.namedItem(name);
			const value = field instanceof RadioNodeList ? field.value : field?.value;
			if (!String(value ?? '').trim()) {
				stepError = 'Please complete this before continuing.';
				return;
			}
		}
		stepError = '';
		step = Math.min(step + 1, last);
	}

	function retreat() {
		stepError = '';
		step = Math.max(step - 1, 0);
	}
</script>

<Seo
	title="Start a project"
	description="Tell Wurks Studio about your project. Four short steps, and a straight answer on scope, cost and timeline within one working day."
	noindex />

<section class="shell pb-14 md:pb-20">
	<p class="label">Start a project</p>
	<h1 class="mt-7 max-w-3xl text-5xl font-medium">Tell us what you're building.</h1>
	<p class="mt-6 max-w-2xl text-lg text-ink-muted">
		Four short questions. Then a real reply from a person, with a view on scope, cost and timeline.
		Usually within a working day.
	</p>
</section>

<section class="shell pb-24 md:pb-32">
	<div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
		<div class="rounded-2xl border border-line bg-surface p-6 md:p-10">
			{#if form?.success}
				<div class="flex flex-col items-start gap-6 py-10 text-center md:py-16">
					<span
						class="mx-auto flex size-16 items-center justify-center rounded-full bg-lime text-ink">
						<Check class="size-7" />
					</span>
					<div class="mx-auto max-w-md">
						<h2 class="text-3xl font-medium">That's with us.</h2>
						<p class="mt-4 text-lg text-ink-muted">
							Thanks. We've got your enquiry and you'll hear back within one working day. If it's
							urgent, WhatsApp is faster.
						</p>
					</div>
					<div class="mx-auto flex flex-wrap justify-center gap-3">
						<Button href={contact.whatsapp} external variant="outline" arrow
							>Message on WhatsApp</Button>
						<Button href="/work" variant="ghost">Browse the work</Button>
					</div>
				</div>
			{:else}
				<!-- Progress -->
				<div class="js-only mb-9">
					<div class="flex items-baseline justify-between">
						<p class="label">Step {step + 1} of {steps.length}</p>
						<p class="text-sm text-ink-soft">{steps[step].title}</p>
					</div>
					<div class="mt-3 h-1 overflow-hidden rounded-full bg-sunken">
						<div
							class="h-full rounded-full bg-violet transition-[width] duration-300 ease-out-expo"
							style:width="{progress}%">
						</div>
					</div>
				</div>

				<form
					bind:this={formEl}
					method="POST"
					use:enhance={() => {
						submitting = true;
						return async ({ update }) => {
							await update();
							submitting = false;
						};
					}}
					class="flex flex-col gap-8">
					<!-- Honeypot: hidden from people, tempting to bots. -->
					<div class="absolute -left-[9999px]" aria-hidden="true">
						<label>
							Leave this empty
							<input type="text" name="company_website" tabindex="-1" autocomplete="off" />
						</label>
					</div>

					<!-- Step 1 -->
					<fieldset data-step="0" data-step-active={step === 0 ? '' : undefined}>
						<legend class="text-2xl font-medium">{steps[0].title}</legend>
						<p class="mt-2 text-ink-soft">{steps[0].hint}</p>

						<div class="mt-6 grid gap-3 sm:grid-cols-2">
							{#each projectTypes as type (type.value)}
								<label class="choice">
									<span class="flex items-center gap-3">
										<input
											type="radio"
											name="projectType"
											value={type.value}
											class="size-4 accent-[var(--color-violet)]"
											required />
										<span class="font-medium">{type.value}</span>
									</span>
									<span class="pl-7 text-sm text-ink-soft">{type.hint}</span>
								</label>
							{/each}
						</div>
					</fieldset>

					<!-- Step 2 -->
					<fieldset data-step="1" data-step-active={step === 1 ? '' : undefined}>
						<legend class="text-2xl font-medium">{steps[1].title}</legend>
						<p class="mt-2 text-ink-soft">{steps[1].hint}</p>

						<div class="mt-6 flex flex-col gap-6">
							<div>
								<p class="label mb-3">Budget range</p>
								<div class="grid gap-3 sm:grid-cols-2">
									{#each budgets as budget (budget)}
										<label class="choice flex-row items-center gap-3">
											<input
												type="radio"
												name="budget"
												value={budget}
												class="size-4 accent-[var(--color-violet)]" />
											<span>{budget}</span>
										</label>
									{/each}
								</div>
							</div>

							<div>
								<label id="timeline-label" for="timeline" class="label mb-3 block">
									When do you want to start?
								</label>
								<Select
									id="timeline"
									name="timeline"
									items={timelines}
									placeholder="Choose one"
									bind:value={timeline} />
							</div>
						</div>
					</fieldset>

					<!-- Step 3 -->
					<fieldset data-step="2" data-step-active={step === 2 ? '' : undefined}>
						<legend class="text-2xl font-medium">{steps[2].title}</legend>
						<p class="mt-2 text-ink-soft">{steps[2].hint}</p>

						<div class="mt-6 flex flex-col gap-5">
							<div>
								<label for="details" class="label mb-2 block">
									What are you trying to build, and why now? <span class="text-blush-deep">*</span>
								</label>
								<textarea
									id="details"
									name="details"
									rows="6"
									required
									class="input resize-y"
									placeholder="A few sentences is plenty. What the business does, what the site or product needs to achieve, anything you already know you want."
								></textarea>
							</div>

							<div>
								<label for="website" class="label mb-2 block"
									>Existing site or reference (optional)</label>
								<input
									id="website"
									name="website"
									type="text"
									class="input"
									placeholder="yourbusiness.com" />
							</div>
						</div>
					</fieldset>

					<!-- Step 4 -->
					<fieldset data-step="3" data-step-active={step === 3 ? '' : undefined}>
						<legend class="text-2xl font-medium">{steps[3].title}</legend>
						<p class="mt-2 text-ink-soft">{steps[3].hint}</p>

						<div class="mt-6 grid gap-5 sm:grid-cols-2">
							<div>
								<label for="name" class="label mb-2 block">
									Your name <span class="text-blush-deep">*</span>
								</label>
								<input
									id="name"
									name="name"
									type="text"
									required
									autocomplete="name"
									class="input"
									aria-invalid={form?.missing?.includes('name') ? 'true' : undefined} />
							</div>

							<div>
								<label for="email" class="label mb-2 block">
									Email <span class="text-blush-deep">*</span>
								</label>
								<input
									id="email"
									name="email"
									type="email"
									required
									autocomplete="email"
									class="input"
									aria-invalid={form?.missing?.includes('email') ? 'true' : undefined} />
							</div>

							<div>
								<label for="phone" class="label mb-2 block">Phone / WhatsApp (optional)</label>
								<input id="phone" name="phone" type="tel" autocomplete="tel" class="input" />
							</div>

							<div>
								<label for="company" class="label mb-2 block">Company (optional)</label>
								<input
									id="company"
									name="company"
									type="text"
									autocomplete="organization"
									class="input" />
							</div>
						</div>
					</fieldset>

					{#if stepError}
						<p role="alert" class="text-sm text-blush-deep">{stepError}</p>
					{/if}

					{#if form?.message}
						<p
							role="alert"
							class="rounded-lg border border-blush-deep/40 bg-blush-deep/5 p-4 text-sm text-blush-deep">
							{form.message}
						</p>
					{/if}

					<!--
						Step controls are JS-only: without it the whole form is one page and
						the submit button is the only control that makes sense.
					-->
					<div class="flex flex-wrap items-center gap-3 border-t border-line pt-7">
						{#if step > 0}
							<span class="js-only">
								<Button type="button" variant="ghost" onclick={retreat}>Back</Button>
							</span>
						{/if}

						{#if step < last}
							<button
								type="button"
								onclick={advance}
								class="js-only group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3 font-medium text-paper transition-[transform,background-color,border-color] duration-200 ease-out-expo hover:border-violet hover:bg-violet active:scale-[0.97]">
								Continue
								<ArrowRight
									class="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-1" />
							</button>
						{/if}

						<span data-submit data-submit-active={step === last ? '' : undefined}>
							<Button type="submit" size="lg" badge disabled={submitting}>
								{submitting ? 'Sending…' : 'Send enquiry'}
							</Button>
						</span>

						<p class="ml-auto text-sm text-ink-soft">{contact.responseTime}</p>
					</div>
				</form>
			{/if}
		</div>

		<!-- Reassurance rail: the questions people are quietly asking while filling this in. -->
		<aside class="flex flex-col gap-4">
			<div class="rounded-xl border border-line bg-sunken p-6">
				<Sticker tone="lime" rotate={-3}>Prefer to just talk?</Sticker>
				<p class="mt-5 text-ink-muted">
					Skip the form. Message us and we'll pick it up from there.
				</p>
				<div class="mt-5 flex flex-col gap-3">
					<a
						href={contact.whatsapp}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex w-fit items-center gap-2.5 rounded-full border-2 border-ink bg-whatsapp px-5 py-2.5 text-sm font-medium text-white transition-[background-color,color,transform] duration-200 ease-out-expo hover:bg-whatsapp-deep active:scale-[0.97]">
						<WhatsappLogo class="size-4" />
						WhatsApp
					</a>
					<a href="mailto:{contact.email}" class="text-sm font-medium underline underline-offset-4">
						{contact.email}
					</a>
					<a href="tel:{contact.phone}" class="text-sm text-ink-muted">{contact.phoneDisplay}</a>
				</div>
			</div>

			<div class="rounded-xl border border-line p-6">
				<p class="label">What happens next</p>
				<ol class="mt-5 flex flex-col gap-4">
					{#each ['We read it properly and reply within a working day.', 'A short call to fill in the gaps. About twenty minutes.', 'A written proposal with fixed scope and a fixed price.'] as item, i (item)}
						<li class="flex gap-3 text-sm text-ink-muted">
							<span class="label shrink-0 text-violet">0{i + 1}</span>
							{item}
						</li>
					{/each}
				</ol>
			</div>

			<p class="px-2 text-sm text-ink-soft">
				We only use your details to reply to this enquiry. No lists, no forwarding.
			</p>
		</aside>
	</div>
</section>
