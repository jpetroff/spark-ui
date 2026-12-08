<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface NavigationMenuItemIndicatorBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface NavigationMenuItemIndicatorProps extends Assign<
    HTMLProps<'div'>,
    NavigationMenuItemIndicatorBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuItemIndicatorProps = $props()

  const navigationMenu = useNavigationMenuContext()
  const itemProps = useNavigationMenuItemPropsContext()

  const mergedProps = $derived(mergeProps(navigationMenu().getItemIndicatorProps(itemProps()), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
