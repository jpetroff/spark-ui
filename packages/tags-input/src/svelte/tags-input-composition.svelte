<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { TagsInputProps } from '../svelte.ts'
  import { TagsInput as ComponentParts } from './ark/index.ts'
  import { Tag } from '@spark/tag/svelte.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { placeholder = 'Add tag', clearLabel = 'Clear all', deleteIcon, parts = {} }: TagsInputProps = $props()
</script>

{#snippet glyph()}<span data-slot="icon" aria-hidden="true">{#if deleteIcon}{@render deleteIcon()}{:else}<IconX />{/if}</span>{/snippet}
<ComponentParts.Root {...parts.root}>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Context>
      {#snippet render(tags)}
        {#each tags().value as value, index (index)}
          <ComponentParts.Item {...parts.item} {index} {value}>
            <ComponentParts.ItemPreview {...parts.itemPreview}>
              {#snippet asChild(preview)}
                <Tag.Root {...preview()}>
                  <ComponentParts.ItemText {...parts.itemText}>
                    {#snippet asChild(text)}
                      <Tag.Text {...text()}>{value}</Tag.Text>
                    {/snippet}
                  </ComponentParts.ItemText>
                  <ComponentParts.ItemDeleteTrigger {...parts.itemDeleteTrigger}>
                    {#snippet asChild(props)}
                      <Button.Root variant="inline" data-icon-only="" {...props()}>{@render glyph()}</Button.Root>
                    {/snippet}
                  </ComponentParts.ItemDeleteTrigger>
                </Tag.Root>
              {/snippet}
            </ComponentParts.ItemPreview>
            <ComponentParts.ItemInput {...parts.itemInput} />
          </ComponentParts.Item>
        {/each}
      {/snippet}
    </ComponentParts.Context>
    <ComponentParts.Input {...parts.input} {placeholder} />
    <ComponentParts.ClearTrigger aria-label={clearLabel} title={clearLabel} {...parts.clearTrigger}>
      {#snippet asChild(props)}
        <Button.Root variant="inline" backdrop data-icon-only="" {...props()}>{@render glyph()}</Button.Root>
      {/snippet}
    </ComponentParts.ClearTrigger>
  </ComponentParts.Control>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
