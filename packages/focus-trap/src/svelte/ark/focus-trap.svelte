<script lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { type FocusTrapOptions, trapFocus } from '@spark/shared/common/zag/focus-trap/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";

  export interface TrapOptions extends Pick<
    FocusTrapOptions,
    | 'onActivate'
    | 'onDeactivate'
    | 'initialFocus'
    | 'fallbackFocus'
    | 'returnFocusOnDeactivate'
    | 'setReturnFocus'
    | 'persistentElements'
  > {
    /**
     * Whether the focus trap is disabled.
     */
    disabled?: boolean
  }

  export interface FocusTrapBaseProps extends PolymorphicProps<'div'>, RefAttribute, TrapOptions {}
  export interface FocusTrapProps extends Assign<HTMLProps<'div'>, FocusTrapBaseProps> {}

  let { ref = $bindable(null), ...props }: FocusTrapProps = $props()

  const [trapProps, localProps] = $derived(
    createSplitProps<TrapOptions>()(props, [
      'disabled',
      'onActivate',
      'onDeactivate',
      'initialFocus',
      'fallbackFocus',
      'returnFocusOnDeactivate',
      'setReturnFocus',
      'persistentElements',
    ]),
  )

  let localNode = $state<HTMLDivElement | null>(null)

  $effect(() => {
    if (!localNode || trapProps.disabled) return
    return trapFocus(localNode, trapProps)
  })

  function setNode(node: HTMLDivElement | null) {
    localNode = node
  }
</script>

<Ark as="div" bind:ref {@attach setNode} {...localProps} />
