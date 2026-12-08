<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface PinInputControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface PinInputControlProps extends Assign<HTMLProps<'div'>, PinInputControlBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { usePinInputContext } from "./use-pin-input-context.ts";

  let { ref = $bindable(null), ...props }: PinInputControlProps = $props()
  const pinInput = usePinInputContext()
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps(pinInput().getControlProps(), props))
</script>

<Ark as="div" bind:ref aria-describedby={field?.()?.ariaDescribedby} {...mergedProps} />
