<script module lang="ts">
	import type { Action } from 'svelte/action'
	import { fromAction } from 'svelte/attachments'

	export const usePortal: Action<HTMLElement, { target?: string; visible?: boolean }> = (
		node,
		{ target = 'body', visible = false } = {}
	) => {
		const getTargetEl = (selector: string): Element | null => {
			if (!!selector) {
				return document.querySelector(selector)
			}
			return null
		}

		const show = () => {
			if (!!targetEl) {
				targetEl.appendChild(node)
			}
		}

		const hide = () => {
			node.parentNode?.removeChild(node)
		}

		let currentTarget = target
		let currentVisible = visible
		let targetEl = getTargetEl(currentTarget)
		currentVisible ? show() : hide()

		return {
			update: ({ target: newTarget = currentTarget, visible: newVisible = currentVisible } = {}) => {
				if (newTarget !== currentTarget) {
					currentTarget = newTarget
					targetEl = getTargetEl(currentTarget)
					if (currentVisible) {
						show()
					}
				}
				if (newVisible !== currentVisible) {
					currentVisible = newVisible
					currentVisible ? show() : hide()
				}
			},
			destroy: () => {
				hide()
			},
		}
	}
</script>

<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		/** Selector of the element the panel is portalled into. */
		target?: string
		/** Whether the panel is visible. */
		isVisible?: boolean
		/** Panel content. */
		children?: Snippet
	}

	let { target = 'body', isVisible = false, children }: Props = $props()
</script>

<section
	class={['palette__settings__panel', { 'palette__settings__panel--visible': isVisible }]}
	{@attach fromAction(usePortal, () => ({ target, visible: isVisible }))}
>
	{@render children?.()}
</section>

<style>
	.palette__settings__panel {
		visibility: hidden;
	}

	.palette__settings__panel--visible {
		visibility: visible;
	}
</style>
