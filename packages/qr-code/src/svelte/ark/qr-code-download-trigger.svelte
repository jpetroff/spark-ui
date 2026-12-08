<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { DownloadTriggerProps } from '../../common/zag/qr-code/index.ts'

  export interface QrCodeDownloadTriggerBaseProps
    extends DownloadTriggerProps, PolymorphicProps<'button'>, RefAttribute {}

  export interface QrCodeDownloadTriggerProps extends HTMLProps<'button'>, QrCodeDownloadTriggerBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useQrCodeContext } from "./use-qr-code-context.ts";

  let { ref = $bindable(null), ...props }: QrCodeDownloadTriggerProps = $props()
  const [downloadTriggerProps, localProps] = $derived(
    createSplitProps<DownloadTriggerProps>()(props, ['fileName', 'mimeType', 'quality']),
  )
  const qrCode = useQrCodeContext()
  const mergedProps = $derived(mergeProps(qrCode().getDownloadTriggerProps(downloadTriggerProps), localProps))
</script>

<Ark as="button" bind:ref {...mergedProps} />
