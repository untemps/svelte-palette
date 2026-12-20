<script lang="ts">
	import { COMPACT, ENLARGE, EYE_DROPPER, PLUS, SETTINGS, TRASH } from '../enums/PaletteIcon.js'

	import CompactIcon from './icons/CompactIcon.svelte'
	import EnlargeIcon from './icons/EnlargeIcon.svelte'
	import EyeDropperIcon from './icons/EyeDropperIcon.svelte'
	import PlusIcon from './icons/PlusIcon.svelte'
	import TrashIcon from './icons/TrashIcon.svelte'
	import SettingsIcon from './icons/SettingsIcon.svelte'

	import type { HTMLButtonAttributes } from 'svelte/elements'

	import type { PaletteIconName } from '../types.js'

	interface Props {
		/** Icon to render. */
		icon?: PaletteIconName | null
		/** Whether the button is in its active state. */
		isActive?: boolean
		/** Class name applied to the button. */
		class?: HTMLButtonAttributes['class']
		/** Called when the button is clicked. */
		onclick?: (event: MouseEvent) => void
	}

	let {
		icon = null,
		isActive = false,
		class: className = '',
		onclick,
		...restProps
	}: Props & Omit<HTMLButtonAttributes, keyof Props> = $props()

	const ICONS = {
		[COMPACT]: CompactIcon,
		[ENLARGE]: EnlargeIcon,
		[EYE_DROPPER]: EyeDropperIcon,
		[PLUS]: PlusIcon,
		[TRASH]: TrashIcon,
		[SETTINGS]: SettingsIcon,
	}
</script>

<button
	data-testid="__palette-icon-button__"
	type="button"
	{...restProps}
	class={['icon_button__button', className, { 'icon_button__button--active': isActive }]}
	{onclick}
>
	{#if icon && ICONS[icon]}
		{const IconComponent = $derived(ICONS[icon])}
		<IconComponent />
	{/if}
</button>

<style>
	.icon_button__button {
		position: relative;
		min-width: 2rem;
		height: 2rem;
		margin: 0;
		padding: 0;
		background-color: var(--palette-surface, #fafafa);
		border-width: 1px;
		border-color: var(--palette-border, #e5e5e5);
		border-style: solid;
		border-radius: var(--palette-radius, 0.3rem);
		cursor: pointer;
	}

	.icon_button__button:disabled {
		cursor: auto;
	}

	.icon_button__button:focus-visible {
		outline: 2px solid var(--palette-focus-ring, #1a1a1a);
		outline-offset: 2px;
	}

	.icon_button__button--active {
		background-color: var(--palette-border, #e5e5e5);
	}

	@media (forced-colors: active) {
		.icon_button__button:focus-visible {
			outline-color: Highlight;
		}
	}

	:global(.icon_button__button > svg) {
		position: absolute;
		top: calc(50% - 8px);
		left: calc(50% - 8px);
		width: 16px;
		height: 16px;
	}

	:global(
		.icon_button__button > svg path,
		.icon_button__button > svg circle,
		.icon_button__button > svg line,
		.icon_button__button > svg polyline
	) {
		stroke: var(--palette-icon, #646464);
	}

	:global(
		.icon_button__button:disabled > svg path,
		.icon_button__button:disabled > svg circle,
		.icon_button__button:disabled > svg line,
		.icon_button__button:disabled > svg polyline
	) {
		stroke: var(--palette-icon-disabled, #bdbdbd);
	}
</style>
