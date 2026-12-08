<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAvatarReturn } from "./use-avatar.svelte.ts";

  interface RootProviderProps {
    value: UseAvatarReturn
  }

  export interface AvatarRootProviderBaseProps extends RootProviderProps, RefAttribute {}
  export interface AvatarRootProviderProps extends Assign<HTMLProps<'div'>, AvatarRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AvatarProvider } from "./use-avatar-context.ts";

  let { ref = $bindable(null), value, ...props }: AvatarRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  AvatarProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
