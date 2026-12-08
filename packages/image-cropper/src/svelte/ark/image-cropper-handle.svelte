<script module lang="ts">
  import type { HandleProps } from '../../common/zag/image-cropper/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ImageCropperHandleBaseProps extends PolymorphicProps<'div'>, RefAttribute, HandleProps {}
  export interface ImageCropperHandleProps extends Assign<HTMLProps<'div'>, ImageCropperHandleBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useImageCropperContext } from "./use-image-cropper-context.ts";

  let { ref = $bindable(null), ...props }: ImageCropperHandleProps = $props()
  const imageCropper = useImageCropperContext()

  const [handleProps, localProps] = $derived(createSplitProps<HandleProps>()(props, ['position']))

  const mergedProps = $derived(mergeProps(imageCropper().getHandleProps(handleProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
