<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { RadioGroupProps } from '../svelte.ts'
  import { RadioGroup as ComponentParts } from './ark/index.ts'

  let { items, parts = {} }: RadioGroupProps = $props()

</script>

<ComponentParts.Root {...parts.root}>
  {#each items as item (item.value)}
    <ComponentParts.Item {...parts.item} value={item.value} disabled={item.disabled}>
      <ComponentParts.ItemControl {...parts.itemControl} />
      <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
      <ComponentParts.ItemHiddenInput {...parts.itemHiddenInput} />
    </ComponentParts.Item>
  {/each}
</ComponentParts.Root>
