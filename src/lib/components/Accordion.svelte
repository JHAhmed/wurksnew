<script>
	import Plus from '~icons/ph/plus-bold';

	let { items = [], idPrefix = 'faq' } = $props();

	let openIndex = $state(-1);
</script>

<div class="divide-y divide-line border-y border-line">
	{#each items as item, i (item.q)}
		{@const isOpen = openIndex === i}
		<div>
			<h3>
				<button
					type="button"
					id="{idPrefix}-trigger-{i}"
					aria-expanded={isOpen}
					aria-controls="{idPrefix}-panel-{i}"
					onclick={() => (openIndex = isOpen ? -1 : i)}
					class="group flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left transition-colors duration-200 ease-out-expo hover:text-violet"
				>
					<span class="text-lg font-medium md:text-xl">{item.q}</span>
					<span
						class="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[transform,background-color,border-color] duration-200 ease-out-expo group-hover:border-violet group-hover:bg-violet group-hover:text-white"
						class:rotate-45={isOpen}
					>
						<Plus class="size-3.5" />
					</span>
				</button>
			</h3>

			<!-- 0fr → 1fr animates cleanly to the content's natural height, and is
			     interruptible, unlike a keyframed max-height. -->
			<div
				id="{idPrefix}-panel-{i}"
				role="region"
				aria-labelledby="{idPrefix}-trigger-{i}"
				class="grid transition-[grid-template-rows] duration-300 ease-out-expo"
				style:grid-template-rows={isOpen ? '1fr' : '0fr'}
			>
				<div class="overflow-hidden">
					<p
						class="max-w-2xl pb-7 text-ink-muted transition-opacity duration-200 ease-out-expo"
						class:opacity-0={!isOpen}
						inert={!isOpen}
					>
						{item.a}
					</p>
				</div>
			</div>
		</div>
	{/each}
</div>
