<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAvatarProps } from "./use-avatar.svelte.ts";

  export interface AvatarRootBaseProps extends Optional<UseAvatarProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface AvatarRootProps extends Assign<HTMLProps<'div'>, AvatarRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AvatarProvider } from "./use-avatar-context.ts";
  import { useAvatar } from "./use-avatar.svelte.ts";

  let { ref = $bindable(null), ...props }: AvatarRootProps = $props()
  const providedId = $props.id()

  const [useAvatarProps, localProps] = $derived(
    createSplitProps<Optional<UseAvatarProps, 'id'>>()(props, ['id', 'ids', 'onStatusChange']),
  )

  const resolvedProps = $derived({
    ...useAvatarProps,
    id: useAvatarProps.id ?? providedId,
  })

  const avatar = useAvatar(() => resolvedProps)
  const mergedProps = $derived(mergeProps(avatar().getRootProps(), localProps))

  AvatarProvider(avatar)
</script>

<Ark as="div" bind:ref {...mergedProps} />
