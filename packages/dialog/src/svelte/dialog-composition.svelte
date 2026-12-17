<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { DialogProps } from '../svelte.ts'
  import { Dialog } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'
  import { cn } from '@spark/utils/spark-utils.ts'

  let { title, description, trigger, children, closeLabel, parts = {} }: DialogProps = $props()
</script>

<Dialog.Root {...parts.root}>
  <!-- A snippet renders its own element as the trigger; a string is plain text in a native button. -->
  {#if typeof trigger === 'string'}
    <Dialog.Trigger {...parts.trigger} class={cn('spark-text-trigger', parts.trigger?.class)}>
      {trigger}
    </Dialog.Trigger>
  {:else if trigger}
    <Dialog.Trigger {...parts.trigger} asChild={trigger} />
  {/if}
  <Dialog.Backdrop {...parts.backdrop} />
  <Dialog.Positioner {...parts.positioner}>
    <Dialog.Content {...parts.content}>
      <Dialog.Title {...parts.title}>{@render title()}</Dialog.Title>
      {#if description}
        <Dialog.Description {...parts.description}>{@render description()}</Dialog.Description>
      {/if}
      {@render children?.()}
      <Dialog.CloseTrigger {...parts.closeTrigger}>
        {#snippet asChild(props)}
          <Button variant="outline" {...props()}>
            {#if closeLabel}
              {@render closeLabel()}
            {:else}
              Close
            {/if}
          </Button>
        {/snippet}
      </Dialog.CloseTrigger>
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
