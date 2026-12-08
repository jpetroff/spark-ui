<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { TimerProps } from '../svelte.ts'
  import { Timer as ComponentParts } from './ark/index.ts'

  let { label, units = ['hours', 'minutes', 'seconds'], actions = [
    { action: 'start', label: 'Start' },
    { action: 'pause', label: 'Pause' },
    { action: 'resume', label: 'Resume' },
    { action: 'reset', label: 'Reset' },
  ], parts = {} }: TimerProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Area role="timer" aria-label={label} {...parts.area}>
    {#each units as unit, index (unit)}
      {#if index > 0}<ComponentParts.Separator {...parts.separator}>:</ComponentParts.Separator>{/if}
      <ComponentParts.Item {...parts.item} type={unit} />
    {/each}
  </ComponentParts.Area>
  <ComponentParts.Control {...parts.control}>
    {#each actions as item (item.action)}
      <ComponentParts.ActionTrigger {...parts.actionTrigger} action={item.action}>{item.label}</ComponentParts.ActionTrigger>
    {/each}
  </ComponentParts.Control>
</ComponentParts.Root>
