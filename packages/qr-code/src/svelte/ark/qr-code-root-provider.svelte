<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseQrCodeReturn } from "./use-qr-code.svelte.ts";

  interface RootProviderProps {
    value: UseQrCodeReturn
  }

  export interface QrCodeRootProviderBaseProps extends RootProviderProps, RefAttribute {}
  export interface QrCodeRootProviderProps extends Assign<HTMLProps<'div'>, QrCodeRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { QrCodeProvider } from "./use-qr-code-context.ts";

  let { ref = $bindable(null), value, ...props }: QrCodeRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  QrCodeProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
