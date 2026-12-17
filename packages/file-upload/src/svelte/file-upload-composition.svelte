<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconFile from '@tabler/icons-svelte-runes/icons/file'
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { FileUploadProps } from '../svelte.ts'
  import { FileUpload as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'
  import { cn } from '@spark/utils/spark-utils.ts'

  let { dropzoneText, trigger = 'Browse files', deleteLabel = 'Remove file', deleteIcon, itemIcon, parts = {} }: FileUploadProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Dropzone {...parts.dropzone}>
    <span>{#if dropzoneText}{@render dropzoneText()}{:else}Drag files here or{/if}</span>
    <!-- A snippet renders its own element as the trigger; a string is plain text in a native button. -->
    {#if typeof trigger === 'string'}
      <ComponentParts.Trigger {...parts.trigger} class={cn('spark-text-trigger', parts.trigger?.class)}>
        {trigger}
      </ComponentParts.Trigger>
    {:else}
      <ComponentParts.Trigger {...parts.trigger} asChild={trigger} />
    {/if}
  </ComponentParts.Dropzone>
  <ComponentParts.ItemGroup {...parts.itemGroup}>
    <ComponentParts.Context>
      {#snippet render(upload)}
        {#each upload().acceptedFiles as file (file.name)}
          <ComponentParts.Item data-combo="block" {...parts.item} {file}>
            <span data-combo="leading"><span data-slot="icon" aria-hidden="true">{#if itemIcon}{@render itemIcon()}{:else}<IconFile />{/if}</span></span>
            <span data-combo="mid multiline">
              <ComponentParts.ItemName {...parts.itemName} />
              <ComponentParts.ItemSizeText {...parts.itemSizeText} />
            </span>
            <span data-combo="trailing">
              <ComponentParts.ItemDeleteTrigger aria-label={deleteLabel} title={deleteLabel} {...parts.itemDeleteTrigger}>
                {#snippet asChild(props)}
                  <Button.Root variant="inline" backdrop data-icon-only="" {...props()}><span data-slot="icon" aria-hidden="true">{#if deleteIcon}{@render deleteIcon()}{:else}<IconX />{/if}</span></Button.Root>
                {/snippet}
              </ComponentParts.ItemDeleteTrigger>
            </span>
          </ComponentParts.Item>
        {/each}
      {/snippet}
    </ComponentParts.Context>
  </ComponentParts.ItemGroup>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
