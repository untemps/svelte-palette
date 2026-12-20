<script lang="ts">
	import { EYE_DROPPER } from '../enums/PaletteIcon.js'
	import PaletteIconButton from './PaletteIconButton.svelte'
	import { normalizeColor } from '../utils/utils.js'

	import { DEFAULT_LABELS } from '../labels.js'

	import type { HTMLButtonAttributes } from 'svelte/elements'

	import type { InputAddEventArgs, ErrorEventArgs } from '../types.js'

	interface Props {
		/** Accessible name of the eye-dropper button. */
		eyeDropperLabel?: string
		/** Called when a color is picked with the eye dropper. */
		onadd?: (args: InputAddEventArgs) => void
		/** Called when the eye dropper fails or is dismissed. */
		onerror?: (args: ErrorEventArgs) => void
	}

	let {
		eyeDropperLabel = DEFAULT_LABELS.eyeDropper,
		onadd = undefined,
		onerror = undefined,
		...restProps
	}: Props & Omit<HTMLButtonAttributes, keyof Props> = $props()

	const _onClick = async () => {
		try {
			const eyeDropper = new EyeDropper()
			const { sRGBHex } = await eyeDropper.open()
			onadd?.({ color: normalizeColor(sRGBHex) })
		} catch (error) {
			onerror?.({ error })
		}
	}
</script>

<PaletteIconButton
	data-testid="__palette-eyedropper-button__"
	aria-label={eyeDropperLabel}
	{...restProps}
	icon={EYE_DROPPER}
	onclick={_onClick}
/>
