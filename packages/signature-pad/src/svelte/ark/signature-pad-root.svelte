<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseSignaturePadProps } from "./use-signature-pad.svelte.ts";

  export interface SignaturePadRootBaseProps extends UseSignaturePadProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface SignaturePadRootProps extends Assign<HTMLProps<'div'>, SignaturePadRootBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSignaturePad } from "./use-signature-pad.svelte.ts";
  import { SignaturePadProvider } from "./use-signature-pad-context.ts";

  let { ref = $bindable(null), paths = $bindable(), ...props }: SignaturePadRootProps = $props()
  const providedId = $props.id()

  const [useSignaturePadProps, localProps] = $derived(
    createSplitProps<UseSignaturePadProps>()(props, [
      'id',
      'ids',
      'defaultPaths',
      'drawing',
      'disabled',
      'readOnly',
      'name',
      'onDraw',
      'onDrawEnd',
      'paths',
      'required',
      'translations',
    ]),
  )

  const machineProps = $derived<UseSignaturePadProps>({
    ...useSignaturePadProps,
    id: useSignaturePadProps.id ?? providedId,
    paths,
    onDraw: (details) => {
      useSignaturePadProps.onDraw?.(details)
      if (paths !== undefined) paths = details.paths
    },
  })

  const signaturePad = useSignaturePad(() => machineProps)
  const mergedProps = $derived(mergeProps(signaturePad().getRootProps(), localProps))

  SignaturePadProvider(signaturePad)
</script>

<Ark as="div" bind:ref {...mergedProps} />
