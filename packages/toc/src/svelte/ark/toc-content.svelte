<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TocContentBaseProps extends PolymorphicProps<'article'>, RefAttribute {}
  export interface TocContentProps extends Assign<HTMLProps<'article'>, TocContentBaseProps> {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";

  let { ref = $bindable(null), ...props }: TocContentProps = $props()
</script>

<Ark as="article" bind:ref {...props} />
