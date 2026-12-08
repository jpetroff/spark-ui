<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { LinkProps } from '../../common/zag/navigation-menu/index.ts'

  export interface NavigationMenuLinkBaseProps extends Partial<LinkProps>, PolymorphicProps<'a'>, RefAttribute {}
  export interface NavigationMenuLinkProps extends Assign<HTMLProps<'a'>, NavigationMenuLinkBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
  import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import type { RequiredBy } from '@spark/shared/common/zag/types/index.ts'

  let { ref = $bindable(null), ...props }: NavigationMenuLinkProps = $props()

  const itemContext = useNavigationMenuItemPropsContext()
  const value = $derived(props.value ?? itemContext?.()?.value)
  const combinedProps = $derived(mergeProps(props, { value }) as RequiredBy<NavigationMenuLinkProps, 'value'>)

  const splitLinkProps = createSplitProps<LinkProps>()
  const [linkProps, localProps] = $derived(
    splitLinkProps(combinedProps, ['current', 'onSelect', 'value', 'closeOnClick']),
  )

  const navigationMenu = useNavigationMenuContext()
  const mergedProps = $derived(mergeProps(navigationMenu().getLinkProps(linkProps), localProps))
</script>

<Ark as="a" bind:ref {...mergedProps} />
