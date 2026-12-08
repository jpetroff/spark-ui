<script module lang="ts">
  import type { ItemGroupProps } from '../../common/zag/file-upload/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface FileUploadItemGroupBaseProps extends PolymorphicProps<'ul'>, RefAttribute, ItemGroupProps {}
  export interface FileUploadItemGroupProps extends Assign<HTMLProps<'ul'>, FileUploadItemGroupBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFileUploadContext } from "./use-file-upload-context.ts";
  import { FileUploadItemGroupPropsProvider } from "./use-file-upload-item-group-props-context.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  let { ref = $bindable(null), ...props }: FileUploadItemGroupProps = $props()
  const fileUpload = useFileUploadContext()

  const [itemGroupProps, localProps] = $derived(createSplitProps<ItemGroupProps>()(props, ['type']))
  const mergedProps = $derived(mergeProps(fileUpload().getItemGroupProps(itemGroupProps), localProps))

  FileUploadItemGroupPropsProvider(() => itemGroupProps)
</script>

<Ark as="ul" bind:ref {...mergedProps} />
