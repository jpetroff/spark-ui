# FileUpload / parts

Customize individual parts.

```tsx
import { IconTrash, IconUpload } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { FileUpload } from '{{ui}}/file-upload'
import { Field } from '{{ui}}/field'

export default function FileUploadParts() {
  return (
    <Field.Root>
      <Field.Label>Product photos</Field.Label>
      <FileUpload.Root accept="image/*" maxFiles={3}>
        <FileUpload.Dropzone>
          <IconUpload aria-hidden="true" />
          <p>Drop up to 3 images</p>
          <FileUpload.Trigger asChild>
            <Button variant="outline">Choose images</Button>
          </FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.ItemGroup>
          <FileUpload.Context>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item data-combo="block" key={file.name} file={file}>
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
                    <FileUpload.ItemDeleteTrigger asChild>
                      <Button
                        variant="inline"
                        backdrop
                        icon={<IconTrash />}
                        aria-label={`Remove ${file.name}`}
                      />
                    </FileUpload.ItemDeleteTrigger>
                  </span>
                </FileUpload.Item>
              ))
            }
          </FileUpload.Context>
        </FileUpload.ItemGroup>
        <FileUpload.HiddenInput name="photos" />
      </FileUpload.Root>
    </Field.Root>
  )
}
```
