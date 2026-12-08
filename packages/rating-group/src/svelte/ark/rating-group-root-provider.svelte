<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseRatingGroupReturn } from "./use-rating-group.svelte.ts";

  interface RootProviderProps {
    value: UseRatingGroupReturn
  }

  export interface RatingGroupRootProviderBaseProps extends RootProviderProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface RatingGroupRootProviderProps extends Assign<HTMLProps<'div'>, RatingGroupRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { RatingGroupProvider } from "./use-rating-group-context.ts";

  let { ref = $bindable(null), value, ...props }: RatingGroupRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  RatingGroupProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
