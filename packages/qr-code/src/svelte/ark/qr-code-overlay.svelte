<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface QrCodeOverlayBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface QrCodeOverlayProps extends HTMLProps<'div'>, QrCodeOverlayBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useQrCodeContext } from "./use-qr-code-context.ts";

  let { ref = $bindable(null), ...props }: QrCodeOverlayProps = $props()
  const qrCode = useQrCodeContext()
  const mergedProps = $derived(mergeProps(qrCode().getOverlayProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
