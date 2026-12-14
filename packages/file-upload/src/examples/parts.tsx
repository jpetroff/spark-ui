import { IconTrash, IconUpload } from '@tabler/icons-react'
import { FileUpload } from '@/components/ui/file-upload'
import { Field } from '@/components/ui/field'

export default function FileUploadParts() {
  return (
    <Field.Root>
      <Field.Label>Product photos</Field.Label>
      <FileUpload.Root accept="image/*" maxFiles={3}>
        <FileUpload.Dropzone>
          <IconUpload aria-hidden="true" />
          <p>Drop up to 3 images</p>
          <FileUpload.Trigger>Choose images</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.ItemGroup>
          <FileUpload.Context>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item key={file.name} file={file}>
                  <FileUpload.ItemPreview type="image/*">
                    <FileUpload.ItemPreviewImage />
                  </FileUpload.ItemPreview>
                  <FileUpload.ItemName />
                  <FileUpload.ItemSizeText />
                  <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                    <IconTrash />
                  </FileUpload.ItemDeleteTrigger>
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
