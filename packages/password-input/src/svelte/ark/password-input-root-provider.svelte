<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePasswordInputReturn } from "./use-password-input.svelte.ts";

  export interface PasswordInputRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UsePasswordInputReturn
  }
  export interface PasswordInputRootProviderProps extends Assign<HTMLProps<'div'>, PasswordInputRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PasswordInputProvider } from "./use-password-input-context.ts";

  let { ref = $bindable(null), value, ...props }: PasswordInputRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  PasswordInputProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
