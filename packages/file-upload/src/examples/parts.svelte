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
      <FileUpload.Trigger>Choose images</FileUpload.Trigger>
    </FileUpload.Dropzone>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {#snippet render(upload)}
          {#each upload().acceptedFiles as file (file.name)}
            <FileUpload.Item {file}>
              <FileUpload.ItemPreview type="image/*">
                <FileUpload.ItemPreviewImage />
              </FileUpload.ItemPreview>
              <FileUpload.ItemName />
              <FileUpload.ItemSizeText />
              <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>🗑</FileUpload.ItemDeleteTrigger>
            </FileUpload.Item>
          {/each}
        {/snippet}
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.HiddenInput name="photos" />
  </FileUpload.Root>
</Field.Root>
