<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseImageCropperReturn } from "./use-image-cropper.svelte.ts";

  export interface ImageCropperRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseImageCropperReturn
  }
  export interface ImageCropperRootProviderProps extends Assign<HTMLProps<'div'>, ImageCropperRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { ImageCropperProvider } from "./use-image-cropper-context.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";

  let { ref = $bindable(null), value, ...props }: ImageCropperRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  ImageCropperProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
