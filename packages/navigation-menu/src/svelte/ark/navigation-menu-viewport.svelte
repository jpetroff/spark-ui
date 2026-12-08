<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface NavigationMenuViewportBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface NavigationMenuViewportProps extends Assign<HTMLProps<'div'>, NavigationMenuViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { getNavigationMenuViewportPropsContext } from "./use-navigation-menu-viewport-props-context.ts";
  import { useRenderStrategyPropsContext } from "@spark/shared/svelte/ark/utils/render-strategy.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuViewportProps = $props()

  const viewportPropsContext = getNavigationMenuViewportPropsContext()

  const navigationMenu = useNavigationMenuContext()
  const renderStrategyProps = useRenderStrategyPropsContext()
  const presence = usePresence(() => ({ ...renderStrategyProps(), present: navigationMenu().open }))
  const mergedProps = $derived(
    mergeProps(navigationMenu().getViewportProps(viewportPropsContext?.()), presence().getPresenceProps(), props),
  )

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} />
{/if}
