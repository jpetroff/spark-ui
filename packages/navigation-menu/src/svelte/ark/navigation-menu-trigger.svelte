<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/navigation-menu/index.ts'

  export interface NavigationMenuTriggerBaseProps
    extends Omit<ItemProps, 'value'>, PolymorphicProps<'button'>, RefAttribute {}
  export interface NavigationMenuTriggerProps extends Assign<HTMLProps<'button'>, NavigationMenuTriggerBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { ensure } from '@spark/shared/common/zag/utils/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuTriggerProps = $props()
  const splitItemProps = createSplitProps<ItemProps>()

  const itemContext = useNavigationMenuItemPropsContext()
  ensure(itemContext, () => 'NavigationMenu.Trigger must be used within NavigationMenu.Item')

  const value = $derived(itemContext().value)
  const disabled = $derived(props.disabled ?? itemContext().disabled)

  const combinedProps = $derived({ ...props, value, disabled })
  const [triggerProps, localProps] = $derived(splitItemProps(combinedProps, ['value', 'disabled']))

  const navigationMenu = useNavigationMenuContext()
  const mergedProps = $derived(mergeProps(navigationMenu().getTriggerProps(triggerProps), localProps))
</script>

<Ark as="button" bind:ref {...mergedProps} />
