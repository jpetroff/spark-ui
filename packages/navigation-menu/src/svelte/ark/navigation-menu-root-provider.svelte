<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import type { UseNavigationMenuReturn } from "./use-navigation-menu.svelte.ts";

  interface RootProviderProps {
    value: UseNavigationMenuReturn
  }

  export interface NavigationMenuRootProviderBaseProps
    extends RootProviderProps, PolymorphicProps<'nav'>, UsePresenceProps, RefAttribute {}

  export interface NavigationMenuRootProviderProps extends Assign<
    HTMLProps<'nav'>,
    NavigationMenuRootProviderBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { NavigationMenuProvider } from "./use-navigation-menu-context.ts";
  import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuRootProviderProps = $props()

  const [renderStrategyProps, localProps] = $derived(splitRenderStrategyProps(props))

  const mergedProps = $derived(mergeProps(props.value().getRootProps(), localProps))

  NavigationMenuProvider(() => props.value())
  RenderStrategyPropsProvider(() => renderStrategyProps)
</script>

<Ark as="nav" bind:ref {...mergedProps} />
