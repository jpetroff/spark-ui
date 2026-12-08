<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ContentProps } from '../../common/zag/navigation-menu/index.ts'

  export interface NavigationMenuContentBaseProps
    extends Partial<ContentProps>, PolymorphicProps<'div'>, RefAttribute {}
  export interface NavigationMenuContentProps extends Assign<HTMLProps<'div'>, NavigationMenuContentBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { useRenderStrategyPropsContext } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import type { RequiredBy } from '@spark/shared/common/zag/types/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { default as Portal } from "@spark/portal/svelte/ark/portal.svelte";
  import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

  let { ref = $bindable(null), ...props }: NavigationMenuContentProps = $props()

  const splitContentProps = createSplitProps<ContentProps>()

  const navigationMenu = useNavigationMenuContext()
  const itemContext = useNavigationMenuItemPropsContext()

  const value = $derived(props.value ?? itemContext()?.value)

  const combinedProps = $derived(mergeProps(props, { value }) as RequiredBy<NavigationMenuContentProps, 'value'>)
  const [contentProps, localProps] = $derived(splitContentProps(combinedProps, ['value']))

  const renderStrategyProps = useRenderStrategyPropsContext()

  const presence = usePresence(() => ({
    ...renderStrategyProps(),
    present: navigationMenu().value === value,
  }))

  const mergedProps = $derived(
    mergeProps(navigationMenu().getContentProps(contentProps), presence().getPresenceProps(), localProps),
  )

  const viewportNode = $derived(navigationMenu().isViewportRendered ? navigationMenu().getViewportNode() : null)

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if navigationMenu().isViewportRendered && viewportNode}
  <div {...navigationMenu().getViewportProxyProps(contentProps)}></div>
  <div {...navigationMenu().getTriggerProxyProps(contentProps)}></div>
  <Portal container={viewportNode}>
    {#if !presence().unmounted}
      <Ark as="div" bind:ref {...mergedProps} {@attach setNode} />
    {/if}
  </Portal>
{:else if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} />
{/if}
