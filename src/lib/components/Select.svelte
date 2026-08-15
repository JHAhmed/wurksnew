<script>
	import { Select } from 'bits-ui';
	import CaretDown from '~icons/ph/caret-down-bold';
	import Check from '~icons/ph/check-bold';

	/**
	 * A styled single-select.
	 *
	 * The native <select> stays in the document and keeps the `name`, so the form
	 * submits correctly with or without JavaScript. When JS is running it is
	 * visually hidden and the bits-ui listbox drives it; the bits-ui side
	 * deliberately carries no `name` of its own, or the field would be submitted
	 * twice.
	 */
	let { id, name, items = [], placeholder = 'Choose one', value = $bindable('') } = $props();

	let selectedLabel = $derived(items.find((item) => item.value === value)?.label ?? placeholder);
</script>

<!-- No JavaScript: this is the control. With it: this is the form value. -->
<select {id} {name} bind:value class="input native-select">
	<option value="">{placeholder}</option>
	{#each items as item (item.value)}
		<option value={item.value}>{item.label}</option>
	{/each}
</select>

<div class="js-only">
	<Select.Root type="single" bind:value>
		<Select.Trigger
			aria-labelledby="{id}-label"
			class="input group flex cursor-pointer items-center justify-between gap-3 text-left data-[state=open]:border-violet">
			<span class={value ? 'text-ink' : 'text-ink-faint'}>{selectedLabel}</span>
			<CaretDown
				class="size-4 shrink-0 text-ink-soft transition-transform duration-200 ease-out-expo group-data-[state=open]:rotate-180" />
		</Select.Trigger>

		<Select.Portal>
			<Select.Content
				sideOffset={8}
				class="z-50 max-h-72 w-[var(--bits-select-anchor-width)] overflow-hidden rounded-md border border-line-strong bg-surface p-1.5 shadow-float outline-none data-[state=closed]:animate-[select-out_120ms_ease-out] data-[state=open]:animate-[select-in_200ms_var(--ease-out-expo)]">
				<Select.Viewport>
					{#each items as item (item.value)}
						<Select.Item
							value={item.value}
							label={item.label}
							class="flex cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-sm outline-none select-none data-highlighted:bg-sunken data-selected:font-medium">
							{#snippet children({ selected })}
								{item.label}
								{#if selected}
									<Check class="size-3.5 shrink-0 text-violet" />
								{/if}
							{/snippet}
						</Select.Item>
					{/each}
				</Select.Viewport>
			</Select.Content>
		</Select.Portal>
	</Select.Root>
</div>

<style>
	/*
	 * Kept in the layout tree so it still submits, but taken out of sight and out
	 * of the tab order once the listbox above is doing the work.
	 */
	:global(html.js) .native-select {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}
</style>
