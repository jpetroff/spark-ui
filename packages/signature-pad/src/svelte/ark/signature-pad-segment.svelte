<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SignaturePadSegmentBaseProps extends PolymorphicProps<'svg'>, RefAttribute {}
  export interface SignaturePadSegmentProps extends Assign<HTMLProps<'svg'>, SignaturePadSegmentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSignaturePadContext } from "./use-signature-pad-context.ts";

  let { ref = $bindable(null), ...props }: SignaturePadSegmentProps = $props()

  const signaturePad = useSignaturePadContext()
  const mergedProps = $derived(mergeProps(signaturePad().getSegmentProps(), props))

  const currentPath = $derived(signaturePad().currentPath)
</script>

<Ark as="svg" bind:ref {...mergedProps}>
  <title>Signature</title>
  {#each signaturePad().paths as path, i}
    <path {...signaturePad().getSegmentPathProps({ path })} />
  {/each}
  {#if currentPath}
    <path {...signaturePad().getSegmentPathProps({ path: currentPath })} />
  {/if}
</Ark>
