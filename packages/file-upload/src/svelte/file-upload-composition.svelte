<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { FileUploadProps } from '../svelte.ts'
  import { FileUpload as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label, dropzoneText, triggerLabel, deleteLabel = 'Remove file', deleteIcon, parts = {} }: FileUploadProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Dropzone {...parts.dropzone}>
    <span>{#if dropzoneText}{@render dropzoneText()}{:else}Drag files here or{/if}</span>
    <ComponentParts.Trigger {...parts.trigger}>{#if triggerLabel}{@render triggerLabel()}{:else}Browse files{/if}</ComponentParts.Trigger>
  </ComponentParts.Dropzone>
  <ComponentParts.ItemGroup {...parts.itemGroup}>
    <ComponentParts.Context>
      {#snippet render(upload)}
        {#each upload().acceptedFiles as file (file.name)}
          <ComponentParts.Item {...parts.item} {file}>
            <ComponentParts.ItemName {...parts.itemName} />
            <ComponentParts.ItemSizeText {...parts.itemSizeText} />
            <ComponentParts.ItemDeleteTrigger aria-label={deleteLabel} title={deleteLabel} {...parts.itemDeleteTrigger}>
              {#snippet asChild(props)}
                <Button.Root variant="inline" backdrop data-icon-only="" {...props()}><span data-slot="icon" aria-hidden="true">{#if deleteIcon}{@render deleteIcon()}{:else}<IconX />{/if}</span></Button.Root>
              {/snippet}
            </ComponentParts.ItemDeleteTrigger>
          </ComponentParts.Item>
        {/each}
      {/snippet}
    </ComponentParts.Context>
  </ComponentParts.ItemGroup>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
