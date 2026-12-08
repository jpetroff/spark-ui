<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ViewportProps } from '../../common/zag/navigation-menu/index.ts'

  export interface NavigationMenuViewportPositionerBaseProps
    extends ViewportProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface NavigationMenuViewportPositionerProps extends Assign<
    HTMLProps<'div'>,
    NavigationMenuViewportPositionerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { setNavigationMenuViewportPropsContext } from "./use-navigation-menu-viewport-props-context.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  import type { Snippet } from 'svelte'

  let {
    ref = $bindable(null),
    children,
    ...props
  }: NavigationMenuViewportPositionerProps & { children?: Snippet } = $props()
  const splitViewportProps = createSplitProps<ViewportProps>()
  const [viewportProps, localProps] = $derived(splitViewportProps(props, ['align']))

  setNavigationMenuViewportPropsContext(() => viewportProps)

  const navigationMenu = useNavigationMenuContext()
  const mergedProps = $derived(mergeProps(navigationMenu().getViewportPositionerProps(viewportProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps}>
  {@render children?.()}
</Ark>
