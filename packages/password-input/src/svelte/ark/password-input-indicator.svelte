<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface PasswordInputIndicatorBaseProps extends PolymorphicProps<'span'>, RefAttribute {
    /**
     * The fallback content to display when the password is not visible.
     */
    fallback?: Snippet
  }
  export interface PasswordInputIndicatorProps extends Assign<HTMLProps<'span'>, PasswordInputIndicatorBaseProps> {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePasswordInputContext } from "./use-password-input-context.ts";

  let { ref = $bindable(null), fallback, children, ...props }: PasswordInputIndicatorProps = $props()
  const passwordInput = usePasswordInputContext()
  const mergedProps = $derived(mergeProps(passwordInput().getIndicatorProps(), props))
</script>

<Ark as="span" bind:ref {...mergedProps}>
  {#if passwordInput().visible}
    {@render children?.()}
  {:else}
    {@render fallback?.()}
  {/if}
</Ark>
