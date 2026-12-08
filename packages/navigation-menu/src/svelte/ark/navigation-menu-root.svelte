<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import type { UseNavigationMenuProps } from "./use-navigation-menu.svelte.ts";

  export interface NavigationMenuRootBaseProps
    extends UseNavigationMenuProps, UsePresenceProps, PolymorphicProps<'nav'>, RefAttribute {}
  export interface NavigationMenuRootProps extends Assign<HTMLProps<'nav'>, NavigationMenuRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { NavigationMenuProvider } from "./use-navigation-menu-context.ts";
  import { useNavigationMenu } from "./use-navigation-menu.svelte.ts";
  import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  let { ref = $bindable(null), value = $bindable(), ...props }: NavigationMenuRootProps = $props()

  const providedId = $props.id()
  const splitRootProps = createSplitProps<UseNavigationMenuProps>()

  const [renderStrategyProps, navigationMenuProps] = $derived(splitRenderStrategyProps(props))
  const [useNavigationMenuProps, localProps] = $derived(
    splitRootProps(navigationMenuProps, [
      'closeDelay',
      'defaultValue',
      'disableClickTrigger',
      'disableHoverTrigger',
      'disablePointerLeaveClose',
      'id',
      'ids',
      'onValueChange',
      'openDelay',
      'orientation',
      'translations',
      'value',
    ]),
  )

  const machineProps = $derived<UseNavigationMenuProps>({
    ...useNavigationMenuProps,
    id: useNavigationMenuProps.id ?? providedId,
    value,
    onValueChange(details) {
      useNavigationMenuProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const navigationMenu = useNavigationMenu(() => machineProps)
  const mergedProps = $derived(mergeProps(navigationMenu().getRootProps(), localProps))

  RenderStrategyPropsProvider(() => renderStrategyProps)
  NavigationMenuProvider(navigationMenu)
</script>

<Ark as="nav" bind:ref {...mergedProps} />
