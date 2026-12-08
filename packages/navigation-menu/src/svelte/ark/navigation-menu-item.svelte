<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/navigation-menu/index.ts'

  export interface NavigationMenuItemBaseProps extends ItemProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface NavigationMenuItemProps extends Assign<HTMLProps<'div'>, NavigationMenuItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { NavigationMenuItemPropsProvider } from "./use-navigation-menu-item-props-context.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuItemProps = $props()
  const splitItemProps = createSplitProps<ItemProps>()
  const [itemProps, localProps] = $derived(splitItemProps(props, ['disabled', 'value']))

  const navigationMenu = useNavigationMenuContext()
  const mergedProps = $derived(mergeProps(navigationMenu().getItemProps(itemProps), localProps))

  NavigationMenuItemPropsProvider(() => itemProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
