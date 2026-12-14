import { IconCloudUpload, IconTrash } from '@tabler/icons-react'
import { FileUpload } from '@/components/ui/file-upload'
import { Field } from '@/components/ui/field'

export default function FileUploadSlots() {
  return (
    <Field label="Attachments">
      <FileUpload
        dropzoneText={
          <>
            <IconCloudUpload aria-hidden="true" /> Drop PDFs here <small>(max 10 MB)</small>
          </>
        }
        triggerLabel={<strong>Select files</strong>}
        deleteIcon={<IconTrash />}
      />
    </Field>
  )
}
