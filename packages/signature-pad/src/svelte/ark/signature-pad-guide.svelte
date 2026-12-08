<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SignaturePadGuideBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface SignaturePadGuideProps extends Assign<HTMLProps<'div'>, SignaturePadGuideBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSignaturePadContext } from "./use-signature-pad-context.ts";

  let { ref = $bindable(null), ...props }: SignaturePadGuideProps = $props()

  const signaturePad = useSignaturePadContext()
  const mergedProps = $derived(mergeProps(signaturePad().getGuideProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
