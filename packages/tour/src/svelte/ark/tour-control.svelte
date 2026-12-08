<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TourControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TourControlProps extends HTMLProps<'div'>, TourControlBaseProps {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { tourAnatomy } from "./tour.anatomy.ts";

  let { ref = $bindable(null), ...props }: TourControlProps = $props()
</script>

<Ark as="div" bind:ref {...tourAnatomy.build().control.attrs} {...props} />
