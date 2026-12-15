<script lang="ts">
  import { FileUpload } from '@spark/file-upload/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>Product photos</Field.Label>
  <FileUpload.Root accept="image/*" maxFiles={3}>
    <FileUpload.Dropzone>
      <span aria-hidden="true">⇪</span>
      <p>Drop up to 3 images</p>
      <FileUpload.Trigger data-combo="block"><span data-combo="mid"><span>Choose images</span></span></FileUpload.Trigger>
    </FileUpload.Dropzone>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {#snippet render(upload)}
          {#each upload().acceptedFiles as file (file.name)}
            <FileUpload.Item data-combo="block" {file}>
              <span data-combo="leading">
                <FileUpload.ItemPreview type="image/*">
                  <FileUpload.ItemPreviewImage />
                </FileUpload.ItemPreview>
              </span>
              <span data-combo="mid multiline">
                <FileUpload.ItemName />
                <FileUpload.ItemSizeText />
              </span>
              <span data-combo="trailing">
                <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>🗑</FileUpload.ItemDeleteTrigger>
              </span>
            </FileUpload.Item>
          {/each}
        {/snippet}
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.HiddenInput name="photos" />
  </FileUpload.Root>
</Field.Root>
